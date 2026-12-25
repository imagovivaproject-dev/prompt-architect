# Domain Template: Fintech, Pagamenti & Finance

## 🔴 Mancante / Critico (Must-Have)
- **Funzione Finanziaria**: tracking spese/budget, pagamenti/wallet, fatturazione, trading/portfolio o open banking?
- **Precisione Numerica**: uso rigoroso di interi in centesimi o tipi `Decimal` (mai floating-point per denaro) + gestione multi-valuta.
- **Ledger & Immutabilità**: registro transazioni append-only (storni/rettifiche invece di cancellare record).
- **Integrazioni Finanziarie**: Stripe, Plaid/Tink (Open Banking), banche, feed tassi di cambio.

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Idempotenza & Riconciliazione**: prevenzione doppi addebiti, riconciliazione con estratti conto/webhook esterni.
- **Sicurezza Rafforzata**: 2FA/SCA, session timeout breve, crittografia dati sensibili, mascheramento IBAN/carte.
- **Compliance**: PCI-DSS (mai toccare numeri di carta grezzi: usare elementi ospitati), KYC/AML se applicabile, audit trail completo.
- **Fusi Orari & Chiusure**: date valuta vs date contabili, arrotondamenti fiscali.

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Grafici cash-flow, categorizzazione automatica** e previsioni budget.
- **Export contabile** (CSV, Excel, PDF, formato commercialista).
- **Alert soglie di spesa** e pagamenti ricorrenti programmati.
