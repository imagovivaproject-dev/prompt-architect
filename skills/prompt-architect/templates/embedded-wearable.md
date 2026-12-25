# Platform Template: Wearable, TV, Auto & Embedded

## 🔴 Mancante / Critico (Must-Have)
- **Dispositivo Target**: Apple Watch (watchOS), Wear OS, Apple TV / Android TV, CarPlay / Android Auto, Raspberry Pi / ESP32?
- **Interazione & Schermo**: input limitati (corona digitale, telecomando D-pad, comandi vocali, touch ridotto) e leggibilità a colpo d'occhio.
- **Connettività**: standalone o dipendente da Companion App smartphone (Bluetooth / WatchConnectivity / Wi-Fi)?
- **Vincoli Risorse**: budget batteria, CPU/RAM ridotti, esecuzione in background.

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Offline & Sincronizzazione**: coda locale quando il telefono non è raggiungibile e sync incrementale al ripristino.
- **Sicurezza alla Guida / Contesto** (CarPlay/Wearable): zero distrazioni, testi grandi, massimo 1–2 tap per azione.
- **Sensori & Permessi**: battito, accelerometro, GPS — gestione consenso e frequenza di campionamento per non scaricare la batteria.

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Complications / Widget / Tile** sempre visibili sul quadrante.
- **Feedback Aptico differenziato** per conferme e avvisi.
- **Modalità Always-On Display** ottimizzata per OLED.
