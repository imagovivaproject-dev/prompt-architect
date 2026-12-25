# Cross-Cutting Add-on: DevOps, Deploy, Osservabilità & Performance

## 🔴 Mancante / Critico (Must-Have)
- **Hosting & Infrastruttura**: Vercel, Netlify, Cloudflare, Firebase, Fly.io, AWS/GCP o VPS Docker?
- **Dominio, SSL & DNS**: dominio custom, HTTPS forzato, CDN per asset statici.
- **Budget Performance**: target LCP (<2.5s), latenza API (<200ms), dimensione bundle iniziale.

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Error Tracking & Monitoring**: Sentry / OpenTelemetry / log strutturati per intercettare errori in produzione prima che li segnalino gli utenti.
- **Backup & Disaster Recovery**: backup automatici giornalieri del DB con procedura di ripristino testata.
- **Variabili d'Ambiente & Secrets**: gestione sicura per ambiente, zero segreti nel repository o nel bundle client.
- **Health Check & Uptime**: endpoint `/healthz` e alert automatici in caso di downtime.

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Preview Deployments** automatici per ogni branch/PR.
- **Caching strategico** (HTTP Cache-Control, Edge Cache, Redis).
- **Dashboard stato servizio (Status Page)** pubblica.
