# Template Checklist: AI Agent / Plugin / Workflow

## 🔴 Mancante / Critico (Must-Have)
- **Obiettivo e Trigger**: quando si attiva l'agente e qual è il risultato misurabile di "fatto"?
- **Piattaforma & Provider**: Plugin Antigravity, MCP Server, Gemini API, multi-provider (Gemini/Claude/OpenAI)?
- **Tool & Permessi**: quali strumenti esterni, file, API o database può leggere o modificare?
- **Human-in-the-Loop**: quali azioni richiedono conferma esplicita dell'utente prima di essere eseguite?
- **Formato Output**: testo conversazionale, JSON strutturato, file generati, chiamate a tool/webhook?

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Guardrail & Sicurezza**: cosa l'agente NON deve mai fare (es. azioni distruttive, leak di segreti, prompt injection).
- **Gestione fallimenti & Fallback**: cosa succede se un tool fallisce, va in timeout o manca un dato?
- **Memoria & Contesto**: stateless per sessione o persistente su file/DB? Limiti di contesto.
- **Costi & Latenza**: limiti di iterazioni/loop, scelta del modello (veloce vs reasoning) per fase.
- **Valutazione (Evals)**: 2–3 casi di test concreti (input atteso → comportamento atteso).

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Modalità Dry-Run / Preview** prima di applicare modifiche reali.
- **Telemetria / Log strutturato** delle decisioni e dei tool invocati.
- **Template o preset riutilizzabili** per casi d'uso ricorrenti.
- **Subagent specializzati** per separare ricerca, pianificazione ed esecuzione.
- **Esportazione report** (Markdown/JSON) al termine del run.
