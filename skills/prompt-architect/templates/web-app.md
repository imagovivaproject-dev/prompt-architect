# Template Checklist: Web App (SPA / Full-Stack)

## 🔴 Mancante / Critico (Must-Have)
- **Utenti e flussi principali (MVP)**: quali sono le 1–3 azioni chiave che l'utente deve completare?
- **Stack & Rendering**: SPA (React/Vite, Vue, Svelte) o SSR/Full-stack (Next.js, Nuxt, Astro)?
- **Persistenza dati**: solo stato locale (`localStorage`/IndexedDB), backend REST/GraphQL, o BaaS (Firebase/Supabase)?
- **Autenticazione**: pubblica, login email/password, OAuth (Google/GitHub), o nessuna auth?
- **Stile & Design System**: tema chiaro/scuro, libreria UI (Tailwind, shadcn/ui, CSS custom) o estetica specifica?

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Stati dell'interfaccia**: loading skeleton, empty state (nessun dato), error boundary e messaggi di errore chiari.
- **Responsive design**: breakpoints mobile/tablet/desktop e navigazione su schermi piccoli.
- **Validazione form & feedback**: validazione client/server, toast di conferma, prevenzione doppio submit.
- **Sicurezza & Privacy**: gestione variabili d'ambiente/API key, sanitizzazione input, CORS/CSP.
- **SEO & Routing**: URL puliti, meta tag, pagina 404, gestione refresh su rotte dinamiche.

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Dark / Light mode toggle** con persistenza della preferenza di sistema.
- **Scorciatoie da tastiera** (es. `Cmd/Ctrl + K` command palette) per power user.
- **Export / Import dati** (CSV, JSON, PDF) o condivisione via link.
- **Micro-interazioni & animazioni** curate (transizioni fluide, feedback visivo).
- **Accessibilità (a11y)** avanzata (navigazione completa da tastiera, contrasto WCAG AA, ARIA labels).
- **Onboarding rapido** (tour interattivo o dati demo precaricati al primo avvio).
