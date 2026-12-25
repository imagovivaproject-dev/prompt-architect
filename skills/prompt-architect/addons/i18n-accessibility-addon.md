# Cross-Cutting Add-on: Internazionalizzazione (i18n) & Accessibilità (a11y)

## 🔴 Mancante / Critico (Must-Have)
- **Lingue Target**: monolingua o multilingua (es. EN/IT/ES/FR/DE)? Rilevamento automatico lingua browser/OS + selettore manuale.
- **Localizzazione (l10n)**: formati data/ora, separatori decimali, valute e gestione fusi orari (`Intl` API).
- **Livello Accessibilità**: conformità **WCAG 2.1 AA** (contrasto testo ≥ 4.5:1, navigazione completa da tastiera, label ARIA).

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Espansione Testi & RTL**: testi tradotti (es. tedesco) possono essere +35% più lunghi → evitare larghezze fisse che troncano bottoni; supporto RTL se arabo/ebraico.
- **Screen Reader & Focus Management**: gestione focus su modali/drawer (focus trap), `aria-live` per toast/errori, skip-to-content.
- **Preferenze Utente**: rispetto `prefers-reduced-motion`, `prefers-contrast` e zoom font fino al 200% senza sovrapposizioni.

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **File traduzioni strutturati** (JSON/ARB/PO) con fallback automatico alla lingua base.
- **Modalità High-Contrast** dedicata e supporto daltonismo (mai affidarsi solo al colore per comunicare uno stato).
