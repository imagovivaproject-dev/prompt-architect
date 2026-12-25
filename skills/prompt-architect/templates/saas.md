# Template Checklist: SaaS (Multi-User / B2B / Subscription)

## 🔴 Mancante / Critico (Must-Have)
- **Modello di tenancy**: singolo utente, team/workspace multi-tenant, o organizzazioni gerarchiche?
- **Ruoli e Permessi (RBAC)**: es. Owner, Admin, Member, Viewer — chi può fare cosa?
- **Core Workflow**: qual è il valore principale che giustifica l'abbonamento?
- **Billing & Piani**: gratuito, freemium, abbonamenti (Stripe/Paddle), trial, limiti per piano (quote)?
- **Stack & Database**: DB relazionale (Postgres/Supabase) o NoSQL (Firestore), backend/API e hosting.

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Onboarding & Inviti**: invito membri via email, link di invito con scadenza, accettazione e cambio workspace.
- **Email transazionali**: verifica email, reset password, ricevute, notifiche importanti.
- **Sicurezza & Isolamento dati**: Row-Level Security (RLS) o regole rigorose per evitare data leak tra tenant.
- **Limiti e Rate Limiting**: gestione superamento quote del piano, downgrade/cancellazione abbonamento.
- **Compliance & Privacy**: export dati utente, eliminazione account/workspace, cookie banner / GDPR.

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Audit Log** delle azioni critiche del team.
- **Dashboard Analytics / KPI** interna per il cliente.
- **Webhook / API pubblica** con API key per integrazioni esterne.
- **SSO (SAML / OIDC)** per clienti Enterprise.
- **In-app Changelog / Feedback widget** per raccogliere suggerimenti dagli utenti.
