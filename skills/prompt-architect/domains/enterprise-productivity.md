# Domain Template: Enterprise, CRM, ERP & Produttività

## 🔴 Mancante / Critico (Must-Have)
- **Entità & Workflow**: lead/clienti (CRM), task/progetti, documenti/wiki, inventario/ordini (ERP), approvazioni?
- **Permessi Granulari (RBAC/ABAC)**: ruoli per reparto, visibilità record, permessi lettura/scrittura/approvazione.
- **Viste Principali**: tabella filtrabile, Kanban, calendario, Gantt, dashboard KPI?
- **Integrazioni Aziendali**: email/calendario, Slack/Teams, CSV/Excel, ERP/API esterne.

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Import / Export Massivo**: caricamento CSV/Excel con mappatura colonne, validazione righe ed errori parziali.
- **Collaborazione & Conflitti**: modifica concorrente (avviso conflitti o real-time CRDT/OT), commenti e cronologia versioni.
- **Ricerca & Filtri Salvati**: ricerca veloce su migliaia di record, filtri combinati, paginazione server-side.
- **Audit Log & Compliance**: chi ha modificato cosa e quando, soft-delete con cestino ripristinabile.

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **SSO (SAML / OIDC)** e provisioning utenti (SCIM).
- **Automazioni interne** ("se stato diventa X → invia notifica / assegna a Y").
- **Command Palette (`Cmd+K`)** e viste personalizzabili salvate per utente.
