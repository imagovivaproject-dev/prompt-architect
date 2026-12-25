# Platform Template: API / Backend / Microservizi

## 🔴 Mancante / Critico (Must-Have)
- **Stile & Protocollo**: REST, GraphQL, gRPC o WebSocket/SSE?
- **Contratti & Schema**: endpoint principali, modelli dati, validazione input/output (OpenAPI/JSON Schema).
- **Database & Persistenza**: relazionale (Postgres), NoSQL, cache (Redis), strategia migrazioni.
- **Autenticazione & Autorizzazione**: JWT, OAuth2, API Key, RBAC/scope.
- **Runtime & Hosting**: Node/TS, Python (FastAPI), Go, Rust; container (Docker), serverless o PaaS.

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Rate Limiting & Quota**: protezione da abusi, throttling per utente/IP.
- **Idempotenza & Concorrenza**: chiavi di idempotenza su POST/pagamenti, transazioni DB, lock ottimistici.
- **Error Handling Standard**: formato errori uniforme (es. RFC 7807), HTTP status corretti, niente stack trace in produzione.
- **Background Jobs & Code**: task asincroni, retry con exponential backoff, timeout e circuit breaker.
- **Osservabilità**: structured logging, request ID / tracing, health check (`/healthz`, `/readyz`).

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Documentazione interattiva** (Swagger UI / Scalar / GraphiQL).
- **Webhook in uscita** con firma HMAC e log delle consegne.
- **Metriche & Alerting** (Prometheus / OpenTelemetry).
