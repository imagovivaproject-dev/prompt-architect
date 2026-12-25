# Domain Template: Booking, Travel, Food & Local Services

## 🔴 Mancante / Critico (Must-Have)
- **Oggetto Prenotazione**: appuntamenti/slot orari, stanze/alloggi (check-in/out), tavoli, studi/sale o consegne?
- **Calendario & Disponibilità**: regole orari di apertura, durata slot, buffer tra appuntamenti, risorse multiple.
- **Flusso Prenotazione**: conferma immediata o su approvazione? Pagamento anticipato, acconto o in loco?
- **Geolocalizzazione / Mappe**: ricerca per zona, distanza, indirizzi?

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Prevenzione Double-Booking**: lock atomico o transazione DB sullo slot durante il checkout.
- **Fusi Orari (Timezones)**: salvataggio sempre in UTC, visualizzazione nel fuso orario locale della sede/utente, ora legale (DST).
- **Cancellazioni, Ripianificazione & Penali**: finestre di cancellazione gratuita, rimborsi automatici, no-show.
- **Promemoria Automatici**: email/SMS/push 24h e 1h prima + file `.ics` (Add to Calendar).

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Sync bidirezionale** con Google Calendar / Apple Calendar.
- **Lista d'attesa (Waitlist)** automatica se si libera uno slot.
- **Recensioni verificate** post-servizio e mappa interattiva con cluster.
