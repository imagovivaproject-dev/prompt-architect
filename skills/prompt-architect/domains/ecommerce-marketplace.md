# Domain Template: E-commerce & Marketplace

## 🔴 Mancante / Critico (Must-Have)
- **Modello**: negozio singolo (D2C/B2C) o marketplace multi-venditore (con commissioni/payout)?
- **Catalogo & Varianti**: prodotti fisici, digitali o servizi? Varianti (taglia/colore), SKU, prezzi e valute.
- **Carrello & Checkout**: checkout ospite vs registrato, gateway pagamenti (Stripe, PayPal, Apple/Google Pay).
- **Ordini & Spedizioni**: stati ordine, calcolo spese spedizione/tasse, notifiche di conferma.

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Webhook Pagamenti Asincroni**: conferma ordine solo su webhook verificato (non fidarsi solo del redirect client).
- **Stock Concorrente**: prevenzione overselling (riserva inventario temporanea o transazione atomica al checkout).
- **Resi, Rimborsi & Cancellazioni**: flusso di rimborso totale/parziale e aggiornamento stock.
- **Conformità & Fatturazione**: dati fatturazione, IVA, ricevute email e link di tracking.

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Ricerca full-text con filtri/facette** (prezzo, categoria, disponibilità).
- **Codici sconto / Coupon**, Wishlist e recensioni verificate.
- **Recupero carrello abbandonato** e raccomandazioni prodotti correlati.
