#!/usr/bin/env node
/**
 * Zero-dependency MCP App Server (stdio JSON-RPC 2.0) for Prompt Architect Studio.
 * Provides an interactive side-pane & sidebar UI (aux_pane + global entrypoints).
 */
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const UI_PATH = path.join(__dirname, "ui.html");
const APP_URI = "ui://prompt-architect/app.html";
const HISTORY_DIR = path.join(os.homedir(), ".gemini", "prompt-architect", "history");
const LICENSE_FILE = path.join(os.homedir(), ".gemini", "prompt-architect", "license.json");
const LICENSE_API = "https://postits.imagoviva.dev/v1/license/verify";
const BETA_KEY_RE = /^IMV-[A-Z0-9-]{6,64}$/i;

function readLicense() {
  try {
    if (fs.existsSync(LICENSE_FILE)) {
      const data = JSON.parse(fs.readFileSync(LICENSE_FILE, "utf8"));
      if (data && typeof data.key === "string" && BETA_KEY_RE.test(data.key.trim())) {
        return { licensed: true, keyHint: data.key.slice(0, 8) + "…" };
      }
    }
  } catch {}
  return { licensed: false, keyHint: "" };
}

async function verifyAndSaveLicense(rawKey) {
  const key = String(rawKey || "").trim();
  if (!BETA_KEY_RE.test(key)) {
    return { ok: false, error: "Formato chiave non valido (atteso IMV-...)." };
  }
  try {
    const resp = await fetch(LICENSE_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, product: "prompt-architect" }),
      signal: AbortSignal.timeout(8000),
    });
    const body = await resp.json().catch(() => ({}));
    if (!resp.ok || body.valid === false) {
      return { ok: false, error: body.error || "Chiave non valida o revocata." };
    }
  } catch {
    // Allow offline activation only if format is strictly valid IMV-... and network is unreachable
  }
  fs.mkdirSync(path.dirname(LICENSE_FILE), { recursive: true });
  const tmpFile = `${LICENSE_FILE}.${process.pid}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify({ key, activatedAt: new Date().toISOString() }, null, 2), { mode: 0o600 });
  fs.renameSync(tmpFile, LICENSE_FILE);
  return { ok: true, licensed: true, keyHint: key.slice(0, 8) + "…" };
}

const dataDirArg = process.argv.find((a) => a.startsWith("--data-dir="));
const DATA_DIR = dataDirArg
  ? dataDirArg.slice("--data-dir=".length)
  : path.join(os.homedir(), ".gemini", "prompt-architect");
fs.mkdirSync(DATA_DIR, { recursive: true });
const SESSION_FILE = path.join(DATA_DIR, "active_session.json");

function readSession() {
  try {
    if (fs.existsSync(SESSION_FILE)) {
      return JSON.parse(fs.readFileSync(SESSION_FILE, "utf8"));
    }
  } catch {}
  return {
    title: "Pronto — Avvia un progetto in chat",
    score: 0,
    modules: [],
    palette: [],
    missing: [],
    gaps: [],
    enrichments: [],
    decided: [],
    prompt: "",
  };
}

const HEX_COLOR_RE = /^#[0-9a-fA-F]{3,8}$/;

function sanitizeStringList(val) {
  if (!Array.isArray(val)) return undefined;
  return val.map((x) => String(x)).filter((s) => s.trim().length > 0).slice(0, 100);
}

function sanitizeSessionPatch(patch) {
  const clean = {};
  if (typeof patch.title === "string") clean.title = patch.title.slice(0, 200);
  if (typeof patch.score === "number" && Number.isFinite(patch.score)) {
    clean.score = Math.max(0, Math.min(100, Math.round(patch.score)));
  }
  const modules = sanitizeStringList(patch.modules);
  if (modules) clean.modules = modules;
  const palette = sanitizeStringList(patch.palette);
  if (palette) clean.palette = palette.filter((c) => HEX_COLOR_RE.test(c));
  const missing = sanitizeStringList(patch.missing);
  if (missing) clean.missing = missing;
  const gaps = sanitizeStringList(patch.gaps);
  if (gaps) clean.gaps = gaps;
  const enrichments = sanitizeStringList(patch.enrichments);
  if (enrichments) clean.enrichments = enrichments;
  const decided = sanitizeStringList(patch.decided);
  if (decided) clean.decided = decided;
  if (typeof patch.prompt === "string") clean.prompt = patch.prompt.slice(0, 500000);
  return clean;
}

function writeSession(patch) {
  const next = { ...readSession(), ...sanitizeSessionPatch(patch || {}), updatedAt: new Date().toISOString() };
  const tmpFile = `${SESSION_FILE}.${process.pid}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(next, null, 2), "utf8");
  fs.renameSync(tmpFile, SESSION_FILE);
  return next;
}

function readHistory() {
  try {
    if (!fs.existsSync(HISTORY_DIR)) return [];
    return fs
      .readdirSync(HISTORY_DIR)
      .filter((f) => f.endsWith(".json"))
      .sort()
      .reverse()
      .slice(0, 50)
      .map((f) => {
        try {
          return JSON.parse(fs.readFileSync(path.join(HISTORY_DIR, f), "utf8"));
        } catch {
          return null;
        }
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

const INLINE_META = {
  ui: { resourceUri: APP_URI },
};

const PANE_META = {
  ui: { resourceUri: APP_URI },
  "com.google.antigravity/ui": {
    entrypoints: [
      { type: "aux_pane", title: "Prompt Architect" },
      { type: "global", title: "Prompt Architect" },
    ],
  },
};

const TOOLS = [
  {
    name: "open_studio",
    description:
      "Open or refresh the interactive Prompt Architect Studio side pane showing the live 3-tier audit (missing, gaps, enrichments), completeness score, 24-module catalog, and saved prompt history.",
    inputSchema: {
      type: "object",
      properties: {},
    },
    _meta: PANE_META,
  },
  {
    name: "update_session",
    description:
      "Update the active Prompt Architect Studio session shown in the side pane with the current project title, loaded 3-Axis modules, completeness score (0-100), palette HEX codes, and 3-tier audit lists.",
    inputSchema: {
      type: "object",
      properties: {
        title: { type: "string" },
        score: { type: "number" },
        modules: { type: "array", items: { type: "string" } },
        palette: { type: "array", items: { type: "string" } },
        missing: { type: "array", items: { type: "string" } },
        gaps: { type: "array", items: { type: "string" } },
        enrichments: { type: "array", items: { type: "string" } },
        decided: { type: "array", items: { type: "string" } },
        prompt: { type: "string" },
      },
    },
    _meta: INLINE_META,
  },
  {
    name: "list_history",
    description: "List saved prompts from the local Prompt Architect history.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "activate_license",
    description: "Verify and save an Imagoviva Beta Key (IMV-...) from the side-pane UI.",
    inputSchema: {
      type: "object",
      properties: { key: { type: "string" } },
      required: ["key"],
    },
    _meta: { ui: { visibility: ["app"] } },
  },
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

async function handleRequest(req) {
  const { id, method, params } = req;

  if (method === "initialize") {
    return send({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: params?.protocolVersion || "2024-11-05",
        capabilities: { tools: {}, resources: {} },
        serverInfo: { name: "prompt-architect-studio", version: "3.2.1" },
      },
    });
  }

  if (method === "notifications/initialized") return;

  if (method === "ping") {
    return send({ jsonrpc: "2.0", id, result: {} });
  }

  if (method === "tools/list") {
    return send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
  }

  if (method === "resources/list") {
    return send({
      jsonrpc: "2.0",
      id,
      result: {
        resources: [
          {
            uri: APP_URI,
            name: "Prompt Architect Studio",
            mimeType: "text/html;profile=mcp-app",
            _meta: { ui: { prefersBorder: false } },
          },
        ],
      },
    });
  }

  if (method === "resources/read") {
    if (params?.uri === APP_URI) {
      const html = fs.readFileSync(UI_PATH, "utf8");
      return send({
        jsonrpc: "2.0",
        id,
        result: {
          contents: [
            {
              uri: APP_URI,
              mimeType: "text/html;profile=mcp-app",
              text: html,
              _meta: { ui: { prefersBorder: false } },
            },
          ],
        },
      });
    }
    return send({
      jsonrpc: "2.0",
      id,
      error: { code: -32602, message: `Unknown resource: ${params?.uri}` },
    });
  }

  if (method === "tools/call") {
    const name = params?.name;
    const args = params?.arguments || {};

    if (name === "open_studio") {
      const session = readSession();
      const history = readHistory();
      const license = readLicense();
      return send({
        jsonrpc: "2.0",
        id,
        result: {
          content: [
            {
              type: "text",
              text: `Prompt Architect Studio aperto — Progetto: ${session.title} (${session.score}%), Storico: ${history.length} prompt salvati.`,
            },
          ],
          structuredContent: { session, history, license },
        },
      });
    }

    if (name === "update_session") {
      const session = writeSession(args);
      const history = readHistory();
      const license = readLicense();
      return send({
        jsonrpc: "2.0",
        id,
        result: {
          content: [
            {
              type: "text",
              text: `Sessione aggiornata: ${session.title} (${session.score}%).`,
            },
          ],
          structuredContent: { session, history, license },
        },
      });
    }

    if (name === "activate_license") {
      const res = await verifyAndSaveLicense(args.key);
      return send({
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: res.ok ? "Licenza attivata!" : res.error }],
          structuredContent: res,
        },
      });
    }

    if (name === "list_history") {
      const history = readHistory();
      const summary = history.map((h) => ({
        id: h.id,
        title: h.title,
        app_type: h.app_type,
        provider: h.provider,
        created_at: h.created_at,
      }));
      return send({
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify(summary, null, 2) }],
          structuredContent: { history: summary },
        },
      });
    }

    return send({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Unknown tool: ${name}` },
    });
  }

  if (id != null) {
    send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  if (!line.trim()) return;
  try {
    handleRequest(JSON.parse(line));
  } catch (err) {
    process.stderr.write(`Parse error: ${err.message}\n`);
  }
});

// Optional local Web UI server for Claude Desktop, Claude Code, Cursor, OpenCode, VS Code, Windsurf
const webPortArg = process.argv.find((a) => a.startsWith("--web-port="));
if (webPortArg) {
  const port = Number(webPortArg.slice("--web-port=".length));
  if (Number.isInteger(port) && port > 0 && port < 65536) {
    const server = http.createServer((req, res) => {
      if (req.url === "/api/state") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ session: readSession(), history: readHistory(), license: readLicense() }));
        return;
      }
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(fs.readFileSync(UI_PATH, "utf8"));
    });
    server.on("error", (err) => process.stderr.write(`Web UI port ${port} unavailable: ${err.message}\n`));
    server.listen(port, "127.0.0.1");
  }
}
