# Cross-Cutting Add-on: Pro Graphic Design & Art Direction (7 Livelli)

Usa questo modulo per **qualsiasi app con interfaccia grafica** per ottenere un design **altamente professionale, unico e curato in ogni stato e grado**, evitando interfacce generiche.

---

## 🔴 Mancante / Critico (Must-Have — 7 Livelli)

1. **Livello 1 — Identità & Art Direction (Unicità)**:
   - Personalità visiva e riferimenti estetici (es. hardware analogico/tattile per Audio/MIDI, editoriale, neo-brutalist, ultra-minimal, spatial/glass, industriale).
   - Cosa evitare esplicitamente (es. gradienti generici, layout "template AI standard").
2. **Livello 2 — Temi, Colori & Materiali**:
   - Supporto temi: Dark, Light, High-Contrast o temi custom selezionabili.
   - Ruoli colore completi (con HEX concreti): `bg-canvas`, `surface-1`, `surface-2`, `border-subtle`, `border-strong`, `primary`, `accent`, `text-primary`, `text-muted`, `semantic (success / warning / error / info)`.
   - Materialità: flat, glassmorphism, metallic/brushed hardware, elevazioni, ombre, bordi e `border-radius`.
3. **Livello 3 — Tipografia & Gerarchia**:
   - Abbinamento font: `Display/Heading`, `Body`, `Mono` (per valori numerici, BPM, prezzi, codice).
   - Scala tipografica chiara e uso di `tabular-nums` per contatori, meter e tabelle.
4. **Livello 4 — Screen Map, Griglia & Controlli di Dominio**:
   - Elenco esatto di tutte le schermate/viste e navigazione tra di esse.
   - Controlli custom specifici del dominio:
     - *Audio/MIDI*: knob rotativi, fader, VU/LUFS meter, waveform, piano roll, step grid, LED, transport bar.
     - *Fintech/SaaS/Data*: KPI card, sparkline, tabelle dense con filtri, grafici interattivi.
     - *Mobile*: tab bar, bottom sheet, gesture, safe area (notch/Dynamic Island).
5. **Livello 5 — Matrice Completa di Ogni Stato UI**:
   - **Stati interattivi**: `default`, `hover`, `focus-visible`, `active/pressed`, `selected`, `disabled`, `dragging`.
   - **Stati di sistema**: `loading/skeleton`, `empty state` (con CTA chiara), `error` (messaggio + recovery), `success/toast`, `offline/disconnected`.

---

## 🟡 Potrebbe mancare (Gap & Edge Case Grafici)

6. **Livello 6 — Iconografia, Illustrazioni & Asset**:
   - Set icone SVG custom e coerente (**zero emoji sparse nell'UI professionale**).
   - App Icon, favicon, splash screen, illustrazioni/texture ottimizzate per schermi HiDPI/Retina.
7. **Livello 7 — Motion, Micro-interazioni & Accessibilità**:
   - Curve easing e durate coerenti, feedback visivo/tattile immediato.
   - Supporto `prefers-reduced-motion`, contrasto minimo **WCAG AA** (4.5:1 testo), focus ring visibile da tastiera, gestione testi lunghi/troncamento/overflow e resize responsive.

---

## 🟢 Non necessario ma arricchisce (Strumenti Grafici Reali & Nice-to-Have)

Prima di scrivere il codice, l'agente può orchestrare gli strumenti grafici reali di Antigravity:
- **Prototipo Interattivo Live (`custom-ui-designer` + `generative_ui`)**: genera un prototipo HTML/SVG d'autore con **3 palette artistiche cliccabili dal vivo** e stati reali.
- **Asset Visivi Custom (`image-generator` / Nano Banana)**: genera App Icon, texture hardware, illustrazioni hero o sfondi su misura.
- **Design System & Motion su Figma (`figma_figma` MCP)**: crea file Figma reali, variabili/Design Tokens, illustrazioni vettoriali, shader procedurali (`figma-shaders`), trasformazioni 3D (`figma-3d-transforms`) e animazioni (`figma-implement-motion`).
- **Design Tokens esportabili**: file `tokens.css` / `tokens.json` pronti per il codice.
