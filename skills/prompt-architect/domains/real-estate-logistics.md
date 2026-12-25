# Domain Template: Immobiliare, Logistica, Fleet & Delivery

## 🔴 Mancante / Critico (Must-Have)
- **Ambito**: portale immobiliare/annunci, gestione flotta/consegne, tracking spedizioni o magazzino (WMS)?
- **Geolocalizzazione & Mappe**: provider (Mapbox, Google Maps, OpenStreetMap), geocoding indirizzi, geofencing, calcolo rotte/ETA.
- **Entità Core**: immobili/unità o ordini/colli/veicoli, stati consegna, assegnazione driver/agenti.
- **Documenti & Media**: foto/planimetrie HD, prove di consegna (POD: firma/foto), contratti.

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Tracking GPS in Tempo Reale**: consumo batteria driver, gestione zone senza segnale (buffer coordinate offline), privacy fuori turno.
- **Ricerca Geografica Performante**: clustering pin su mappa, bounding-box query, filtri combinati (prezzo, m², zona).
- **Eccezioni Logistiche**: destinatario assente, indirizzo errato, ripianificazione consegna, reso.

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Ottimizzazione automatica rotte multi-stop**.
- **Link tracking live** condivisibile con il cliente finale.
- **Virtual Tour 360° / Planimetrie interattive** (per immobiliare).
