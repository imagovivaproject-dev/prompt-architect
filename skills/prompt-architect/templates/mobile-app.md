# Template Checklist: Mobile App (iOS / Android / Cross-Platform)

## 🔴 Mancante / Critico (Must-Have)
- **Piattaforme target**: iOS, Android o entrambi?
- **Framework**: Flutter, React Native / Expo, SwiftUI nativo o Kotlin/Jetpack Compose?
- **Navigazione & Schermate principali**: tab bar, drawer, stack di navigazione e flusso di avvio.
- **Dati & Sincronizzazione**: solo locale (SQLite/Hive), cloud sync (Firebase/Supabase) o API custom?
- **Autenticazione**: guest mode, Sign in with Apple/Google, email/password, biometria (FaceID/TouchID)?

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Modalità Offline**: comportamento senza connessione, coda di sincronizzazione e gestione conflitti.
- **Permessi di sistema**: fotocamera, posizione, notifiche, storage — spiegazione prima del prompt di sistema e gestione del rifiuto.
- **Ciclo di vita app**: stato in background, ripristino sessione, rotazione schermo e safe area (notch/Dynamic Island).
- **Notifiche Push / Locali**: permessi, deep link dalla notifica alla schermata corretta.
- **Store Guidelines**: requisiti privacy/cancellazione account (obbligatorio su App Store/Play Store se c'è registrazione).

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Haptic feedback** e gesture naturali (swipe-to-delete, pull-to-refresh).
- **Widget Home Screen** o Live Activities.
- **Tema adattivo** (Material You su Android, stile Cupertino su iOS) + Dark Mode.
- **Localizzazione (i18n)** pronta per più lingue.
- **Animazioni Hero / Lottie** per transizioni e stati vuoti.
