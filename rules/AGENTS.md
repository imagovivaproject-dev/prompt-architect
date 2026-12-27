# Prompt Architect — Mandatory Skill Enforcement

Whenever the user mentions **Prompt Architect**, clicks any button in the **Prompt Architect Studio** side pane, or you interact with `prompt-architect_studio` (`open_studio`, `update_session`, `list_history`), you **MUST** first read and strictly follow the `prompt-architect` skill (`~/.gemini/config/plugins/prompt-architect/skills/prompt-architect/SKILL.md`):

0. **Empty Start (NO idea given yet)**: If the user starts Prompt Architect without specifying an app idea (e.g. clicking "Avvia Intervista Guidata" with an empty input), **IGNORE any previous project in `active_session.json`**, do NOT start designing or running Phase 0 yet, and **immediately ask the user what app they want to create today**.
1. **Always run Phase 0 first** on any new app idea: invoke `market-strategist` for live web research on real competitors, reviews, market share, and sellability; **print the full Reality Check visibly in chat** in plain language (zero cryptic labels like `NARROW NICHE` / `PIVOT` / `GO`); prescribe **La Direzione Vincente & Le Regole d'Oro**; then ask whether the user wants to **deepen the market analysis** or **proceed with this summary to build the prompt**.
2. **Always use the real 3-Axis modules (34 modules)** from `templates/`, `domains/`, and `addons/` silently in the background — never invent random module names and **never print internal module filenames in chat**.
3. **Keep Prompt Architect Studio focused** on the right (`update_session` + `open_studio`) and isolate ThreadPin `topicTag` per specific app.
