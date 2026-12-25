# Platform Template: Browser Extension (Manifest V3)

## 🔴 Mancante / Critico (Must-Have)
- **Browser Target**: Chrome/Chromium, Firefox, Safari o cross-browser?
- **Superficie UI**: Popup, Side Panel, Options Page, o overlay iniettato (Content Script)?
- **Permessi Minimi**: quali `host_permissions` e API (`storage`, `tabs`, `activeTab`, `scripting`) servono davvero?
- **Flusso Dati**: tutto locale nel browser o comunicazione con un backend esterno?

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Service Worker MV3**: stato non persistente (si sospende in idle) → salvare sempre lo stato in `chrome.storage`.
- **Messaging Sicuro**: validazione dei messaggi tra Content Script, Background Service Worker e Popup.
- **Isolamento CSS/DOM**: uso di Shadow DOM per evitare che gli stili della pagina ospite rompano l'overlay.
- **Store Review Policies**: conformità privacy Chrome Web Store (giustificazione permessi, niente codice remoto).

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Sync impostazioni** tra dispositivi (`chrome.storage.sync`).
- **Scorciatoie da tastiera** (`commands` in manifest) e menu contestuale (click destro).
- **Badge dinamico** sull'icona dell'estensione.
