# Platform Template: Desktop App (macOS / Windows / Linux)

## 🔴 Mancante / Critico (Must-Have)
- **OS Target**: macOS, Windows, Linux o cross-platform?
- **Framework**: SwiftUI/AppKit nativo, Electron, Tauri, Qt o Flutter Desktop?
- **Superficie UI**: finestra standard, multi-finestra, menu bar / system tray app?
- **Accesso File System**: apertura/salvataggio file locali, sandbox macOS, cartelle di lavoro?

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Distribuzione & Firma**: Code Signing, macOS Notarization (Gatekeeper), installer (`.dmg`, `.msi`, AppImage) e auto-update.
- **Drag & Drop e Clipboard**: trascinamento file, copia/incolla nativo e scorciatoie OS (`Cmd` vs `Ctrl`).
- **Gestione Crash & Log**: salvataggio automatico del lavoro, log locali diagnostici, ripristino sessione.
- **Risorse & Batteria**: uso CPU/RAM in background, gestione finestre su monitor HiDPI/Retina e multi-schermo.

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Tema nativo adattivo** (segue automaticamente light/dark di sistema).
- **Integrazione OS**: QuickLook, Spotlight, notifiche native, menu contestuali.
- **Backup & Sync impostazioni** (esportazione profilo/configurazione).
