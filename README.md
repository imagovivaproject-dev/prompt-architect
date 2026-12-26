# 🏗️ Prompt Architect *(by Imagoviva)*

> 🇬🇧 **English** | 🇮🇹 [Italiano](README.it.md) | 🇪🇸 [Español](README.es.md) | 🇫🇷 [Français](README.fr.md) | 🇩🇪 [Deutsch](README.de.md)

**Design complete, ambiguity-free app prompts before writing a single line of code.**

![Prompt Architect Studio preview](docs/preview.svg)

**Prompt Architect** works across **Google Antigravity, Claude Desktop / Code, Cursor, OpenCode, VS Code, Windsurf, and Gemini CLI** with a **3-Axis Composable Architecture (34 modules)**, **5 Quick 1-Click Presets**, **Existing Workspace Analysis**, **Market & CEO Strategist**, **7-Level Pro Graphic Design**, and **Project Kit export (`PROMPT.md` + `SPEC.md` + `TASKS.md`)**.

---

## ✨ What Prompt Architect Does

- **🧩 3-Axis Composable Architecture (24 Modules)**: Automatically merges **8 Platforms** (`web-app`, `mobile-app`, `desktop-app`, `saas`, `cli`, `api-backend`, `browser-extension`, `ai-agent`), **13 Commercial Domains** (including `audio-app`, `midi-app`, `fintech-finance`, `healthtech-wellness`, `ecommerce-marketplace`, `social-messaging`, `edtech-learning`, `booking-services`, `game-interactive`, `enterprise-productivity`, `media-creative`, `data-automation`, `iot-hardware`), and **3 Cross-Cutting Add-ons** (`ui-design-addon`, `monetization-growth-addon`, `security-compliance-addon`).
- **🎛️ Interactive 4-Tab Side Pane**: Open **Prompt Architect** beside any project chat (`+` menu) to build prompts with 1-click buttons (`✨ Crea`), track live completeness (`📊 Audit`), reuse saved prompts (`📚 Storico`), or check quick commands (`ℹ️ Info`).
- **🎨 7-Level Pro Graphic Design Engine**: Proposes 3 concrete moodboards (HEX + fonts), covers every UI state and domain-specific control (e.g., Audio/MIDI knobs, faders, VU meters), and orchestrates `custom-ui-designer`, Figma MCP, and `image-generator`.
- **🛡️ Dedicated `prompt-auditor` Subagent**: Red-teams any existing draft prompt with a `0–100` score, contradiction detection, and 🔴/🟡/🟢 breakdown.
- **🔒 100% Local History & Zero Dependencies**: Pure Node.js + Python 3 stdlib; your prompts stay locally in `~/.gemini/prompt-architect/history/`.

---

## 🚀 Download & Activate in 3 Steps

### Prerequisites
- [Node.js](https://nodejs.org/) `>= 20` & Python `3.9+`

### Step 1 — Get your Free Beta Key
Visit **[postits.imagoviva.dev](https://postits.imagoviva.dev)**, enter your email, and copy your personal Beta Key (`IMV-...`).

### Step 2 — One-Line Install
**macOS / Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/imagovivaproject-dev/prompt-architect/main/install.sh | bash
```
**Windows (PowerShell):**
```powershell
irm https://raw.githubusercontent.com/imagovivaproject-dev/prompt-architect/main/install.ps1 | iex
```
The installer downloads Prompt Architect to `~/.gemini/config/plugins/prompt-architect/`, auto-configures detected AI clients, and prompts for your Beta Key (`IMV-...`).

> 🧪 **Beta Testers**: follow our 10-minute [BETA_TESTING.md](BETA_TESTING.md) guide!

### Step 3 — Open in your AI Client
- **Google Antigravity**: Restart (`Cmd + Q`), open any project, click **`+`** in the right side pane → **Prompt Architect**.
- **Claude Desktop / Claude Code**: Auto-configured by `install.sh` (or use [`integrations/claude/`](integrations/claude/)). Open `http://127.0.0.1:4174` for the interactive Studio UI.
- **Cursor**: Auto-configured by `install.sh` (or copy [`integrations/cursor/mcp.json`](integrations/cursor/mcp.json) & [`prompt-architect.mdc`](integrations/cursor/prompt-architect.mdc)).
- **OpenCode**: Auto-configured by `install.sh` (or use [`integrations/opencode/opencode.json`](integrations/opencode/opencode.json)).
- **VS Code / Windsurf / Gemini CLI**: Use [`integrations/vscode/mcp.json`](integrations/vscode/mcp.json) or [`integrations/generic/`](integrations/generic/).

---

## 💬 Community, Bug Reports & Feature Requests

- **[💬 Join our Discord Community](https://discord.gg/t5KUMQbF3)**
- **[🐛 Report a Bug (`beta@imagoviva.dev`)](mailto:beta@imagoviva.dev?subject=Prompt%20Architect%20Bug%20Report)**
- **[💡 Suggest a Feature (`beta@imagoviva.dev`)](mailto:beta@imagoviva.dev?subject=Prompt%20Architect%20Feature%20Idea)**
- Or open a [GitHub Issue](https://github.com/imagovivaproject-dev/prompt-architect/issues).

---

## 📄 License & Brand Notice

**Proprietary Use-Only License — All Rights Reserved.**
Copyright © 2026 **Franca Roscilli — Imagoviva**.

- Personal, non-commercial installation and use is permitted under the terms of [LICENSE](LICENSE).
- Modification, redistribution, resale, commercial use, or use of the **Imagoviva** / **Prompt Architect** name and logo requires prior written authorization.
- Free Beta Key: **[postits.imagoviva.dev](https://postits.imagoviva.dev)** · Commercial inquiries: `imagovivaproject@gmail.com`.
