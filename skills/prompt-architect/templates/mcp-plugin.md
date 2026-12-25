# Platform Template: Plugin, MCP Server & Estensioni IDE

## 🔴 Mancante / Critico (Must-Have)
- **Host Target**: Antigravity, VS Code, Cursor, Claude Desktop/Code, Figma o multi-host?
- **Componenti**: MCP Server (stdio/HTTP), Skills/Rules, Subagent, UI Sidecar / Pannello Laterale (`ui://`)?
- **Contratti Tool & Risorse**: elenco esatto dei tool, input schema (JSON Schema), output (`content` + `structuredContent`).
- **Persistenza & Dati**: directory dati locale (`${PLUGIN_DATA}`), formato file, zero dipendenze esterne o build step.

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Sicurezza & Sandboxing**: validazione rigorosa input (no path traversal, no CSS/XSS injection, scritture atomiche), permessi minimi.
- **Lifecycle & Caching**: gestione reload/disconnessione senza perdere stato, entrypoint unici (evitare voci duplicate nella UI).
- **Distribuzione & Licensing**: installer 1-riga, licenza/Beta Key (`IMV-...`), separazione repo core privato vs release pubblica.

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Pannello UI interattivo** con tasti 1-click che inviano comandi diretti in chat (`ui/message`).
- **Tab Guida / Info integrata** e supporto multilingua (EN/IT/ES/FR/DE).
- **Test automatici stdio JSON-RPC** in CI/CD.
