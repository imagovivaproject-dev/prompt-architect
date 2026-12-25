# Cross-Cutting Add-on: Testing, QA & CI/CD

## 🔴 Mancante / Critico (Must-Have)
- **Strategia Test**: Unit test (logica core), Integration test (API/DB) ed E2E (flussi critici utente con Playwright/Cypress/Flutter Driver)?
- **Criteri di Accettazione**: 3–5 scenari "golden path" verificabili automaticamente prima di ogni rilascio.
- **Ambienti**: separazione Local / Staging / Production con database e credenziali isolati.

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **CI/CD Pipeline**: lint, typecheck, test automatici e security/secrets scan su ogni PR (GitHub Actions).
- **Dati di Test & Seed**: script di popolamento dati realistici e fixture per test deterministici (zero dipendenza da API esterne nei test unitari).
- **Rollback & Feature Flags**: possibilità di disattivare una feature rischiosa o tornare alla versione precedente in <5 minuti.

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Visual Regression Testing** per evitare rotture grafiche involontarie.
- **Load / Stress Testing** sugli endpoint critici.
- **Coverage Report** e badge di stato build nel README.
