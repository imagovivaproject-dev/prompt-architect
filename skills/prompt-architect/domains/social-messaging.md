# Domain Template: Social, Community & Messaging

## 🔴 Mancante / Critico (Must-Have)
- **Modello Interazione**: feed pubblico/seguiti, forum/community a stanze, o chat 1-to-1 / gruppi?
- **Real-Time**: aggiornamento live (WebSocket/SSE/Firestore) per messaggi, presenza online e notifiche?
- **Contenuti Utente (UGC)**: testo, immagini, video, audio, reazioni, commenti annidati?
- **Privacy Profili**: account pubblici/privati, follower/richieste di amicizia?

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Moderazione & Sicurezza (Obbligatorio su Store)**: pulsanti *Segnala contenuto*, *Blocca utente*, filtri anti-spam/rate limit e coda moderazione.
- **Paginazione & Performance Feed**: cursor-based pagination (mai offset su feed dinamici), caching e ottimizzazione media.
- **Notifiche Granulari**: preferenze notifiche (mute chat, digest, push vs in-app) per evitare spam.
- **Stati Messaggi**: invio ottimistico, retry se offline, modifica/eliminazione messaggi.

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Menzioni (`@user`), hashtag, anteprima link (OpenGraph)** e ricerca full-text.
- **Indicatori di scrittura (typing)** e conferme di lettura opzionali.
- **Badge community / reputazione** e onboarding profili suggeriti.
