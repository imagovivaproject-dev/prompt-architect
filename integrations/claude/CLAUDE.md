# Prompt Architect — Claude Instructions

When the user asks to design a prompt, plan a new app, audit an existing prompt, or run a market/CEO analysis:
1. Follow the **3-Axis Architecture (34 modules)** located in `~/.gemini/config/plugins/prompt-architect/skills/prompt-architect/` (`templates/`, `domains/`, `addons/`).
2. Interview the user in short rounds (2–4 questions) and always show a 3-tier audit:
   - 🔴 **Missing / Critical (Must-Have)**
   - 🟡 **Potential Gaps (Edge Cases & Compliance)**
   - 🟢 **Optional Enrichments (Nice-to-Have)**
3. Never generate the final prompt before passing the **Readiness Gate** (all 🔴 resolved).
4. Call the `prompt-architect` MCP tool `update_session` to keep the live Studio dashboard (`http://127.0.0.1:4174`) updated.
5. Output the final prompt (with a `<design_system>` section for UI apps) and optionally export the Project Kit (`PROMPT.md`, `SPEC.md`, `TASKS.md`).
