# Cross-Cutting Add-on: Sicurezza, Privacy & Compliance

Usa questo modulo per **app in produzione, multi-utente o che gestiscono dati personali/sensibili**.

## 🔴 Mancante / Critico (Must-Have)
- **Classificazione Dati**: l'app tratta PII (email, nomi), dati di pagamento, dati sanitari o segreti aziendali?
- **Controllo Accessi**: isolamento dati per utente/tenant (RLS / Security Rules), principio del minimo privilegio.
- **Gestione Segreti**: tutte le API key/credenziali rigorosamente in variabili d'ambiente / secret manager (mai hardcoded nel client).

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **GDPR & Diritti Utente**: informativa privacy, consenso cookie/tracking, esportazione dati ed **eliminazione completa account**.
- **Protezione OWASP**: validazione input lato server, protezione XSS/CSRF/SQLi, header di sicurezza (CSP, HSTS).
- **Backup & Ripristino**: strategia backup database e gestione incidenti/revoca token.

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Autenticazione a 2 Fattori (2FA / Passkey)**.
- **Audit Log** degli accessi e delle azioni sensibili.
- **Scan automatico dipendenze** e segreti in CI/CD.
