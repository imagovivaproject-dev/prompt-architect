# Domain Template: Data Pipeline, Analytics & Automation

## 🔴 Mancante / Critico (Must-Have)
- **Sorgenti Dati**: API esterne, database, file CSV/JSON/Excel, webhook o web scraping?
- **Trasformazioni & Regole**: pulizia, normalizzazione, aggregazioni, arricchimento AI/ML?
- **Destinazione**: database/warehouse, dashboard KPI, Google Sheets/Notion, notifiche (email/Slack/Telegram)?
- **Trigger & Frequenza**: manuale, schedulato (cron), event-driven (webhook/file upload)?

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Idempotenza & Deduplicazione**: rieseguire una pipeline non deve creare duplicati o corrompere i dati.
- **Retry, Rate Limit & Dead-Letter**: backoff esponenziale su errori API, rispetto rate limit, salvataggio record falliti per riesame.
- **Validazione Schema**: gestione campi mancanti, cambi di formato dalla sorgente, alert immediato in caso di rottura.
- **Osservabilità**: log per singola esecuzione (righe lette, scritte, errori, durata).

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Modalità Dry-Run** per testare trasformazioni senza scrivere in produzione.
- **Dashboard KPI interattiva** con filtri temporali ed export CSV/PDF.
- **Diff / Storico esecuzioni** per confrontare i risultati tra un run e il precedente.
