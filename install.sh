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

echo "✅ Installed Prompt Architect plugin to: ${DEST_DIR}"
