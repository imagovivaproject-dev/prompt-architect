#!/usr/bin/env bash
set -euo pipefail

DEST_DIR="${HOME}/.gemini/config/plugins/prompt-architect"
LICENSE_FILE="${HOME}/.gemini/prompt-architect/license.json"
REPO_URL="https://github.com/imagovivaproject-dev/prompt-architect.git"

if [ -f "$(dirname "$0")/plugin.json" ]; then
  SRC_DIR="$(cd "$(dirname "$0")" && pwd)"
else
  TMP_CLONE="$(mktemp -d)"
  trap 'rm -rf "${TMP_CLONE}"' EXIT
  echo "Downloading Prompt Architect..."
  git clone --depth 1 "${REPO_URL}" "${TMP_CLONE}"
  SRC_DIR="${TMP_CLONE}"
fi

mkdir -p "${DEST_DIR}"
rsync -av --delete \
  --exclude '.git' \
  --exclude '.DS_Store' \
  --exclude 'install.sh' \
  --exclude 'landing' \
  "${SRC_DIR}/" "${DEST_DIR}/"

chmod +x "${DEST_DIR}/skills/prompt-architect/scripts/prompt_store.py"
chmod +x "${DEST_DIR}/mcp-server/server.mjs"

# Safe auto-configuration for detected external AI clients (with .bak backup)
SERVER_JS="${DEST_DIR}/mcp-server/server.mjs"
python3 - "$SERVER_JS" <<'PY'
import json, pathlib, shutil, sys

server_js = sys.argv[1]
home = pathlib.Path.home()

def patch_mcp_json(cfg_path: pathlib.Path, root_key: str, entry: dict, label: str):
    if not cfg_path.parent.exists():
        return
    data = {}
    if cfg_path.exists():
        try:
            data = json.loads(cfg_path.read_text(encoding="utf-8"))
        except Exception:
            return
        shutil.copy2(cfg_path, cfg_path.with_suffix(cfg_path.suffix + ".bak"))
    data.setdefault(root_key, {})
    if "prompt-architect" not in data[root_key]:
        data[root_key]["prompt-architect"] = entry
        cfg_path.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
        print(f"✅ Configured {label}: {cfg_path}")

std_entry = {"command": "node", "args": [server_js, "--web-port=4174"]}
patch_mcp_json(home / "Library/Application Support/Claude/claude_desktop_config.json", "mcpServers", std_entry, "Claude Desktop")
patch_mcp_json(home / ".cursor/mcp.json", "mcpServers", std_entry, "Cursor")
patch_mcp_json(home / ".config/opencode/opencode.json", "mcp", {"type": "local", "command": ["node", server_js, "--web-port=4174"], "enabled": True}, "OpenCode")
PY

if [ ! -f "${LICENSE_FILE}" ] && [ -t 0 ]; then
  echo ""
  echo "Get your Free Beta Key at: https://postits.imagoviva.dev"
  read -r -p "Enter your Imagoviva Beta Key (IMV-..., or press Enter to activate later in UI): " BETA_KEY || true
  if [ -n "${BETA_KEY:-}" ]; then
    mkdir -p "$(dirname "${LICENSE_FILE}")"
    printf '{"key":"%s","activatedAt":"%s"}\n' "${BETA_KEY}" "$(date -u +%Y-%m-%dT%H:%M:%SZ)" > "${LICENSE_FILE}"
    chmod 600 "${LICENSE_FILE}"
    echo "✅ Beta Key saved to ${LICENSE_FILE}"
  fi
fi

echo "✅ Installed Prompt Architect v3.1 to: ${DEST_DIR}"
