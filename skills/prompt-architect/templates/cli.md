# Template Checklist: CLI Tool (Command-Line Interface)

## 🔴 Mancante / Critico (Must-Have)
- **Linguaggio & Runtime**: Python, Node.js/TypeScript, Go, Rust, Dart o Bash?
- **Comandi e Sottocomandi**: sintassi esatta (`mycli init`, `mycli run --flag`), argomenti posizionali vs flag.
- **Input / Output**: legge da file, stdin/pipe, variabili d'ambiente? Output testuale, tabella, JSON?
- **Configurazione**: file locale (`.myclirc`, `config.toml/json`), env vars, precedenza tra flag e config.
- **Exit Code**: convenzioni chiare (`0` successo, `1` errore generico, `2` uso errato, ecc.).

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Modalità non-interattiva (CI/CD)**: flag `--yes` / `--non-interactive` e `--json` per uso in script.
- **Gestione errori & messaggi**: errori su `stderr` (mai su `stdout` se pipeable), suggerimenti azionabili.
- **Dry-run & Sicurezza**: flag `--dry-run` per operazioni distruttive, conferma prima di sovrascrivere file.
- **Cross-platform**: gestione percorsi (`path.join` / `pathlib`), encoding UTF-8, Windows vs macOS/Linux.
- **Dipendenze esterne**: check iniziale se tool richiesti (es. `git`, `docker`) sono installati.

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Autocompletamento shell** (`bash`, `zsh`, `fish`).
- **Output colorato & spinner** (rispettando `NO_COLOR` e `isatty()`).
- **Modalità `--verbose` / `--debug`** per diagnostica rapida.
- **Comando `doctor`** che verifica ambiente, credenziali e configurazione.
- **Distribuzione semplificata**: Homebrew formula, `npx`, `pipx`/`uvx` o binario singolo.
