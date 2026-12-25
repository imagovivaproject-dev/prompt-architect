# Domain Template: MIDI App, Sequencer, Controller & Music Tech

## 🔴 Mancante / Critico (Must-Have)
- **Protocollo & Trasporto**: MIDI 1.0, MIDI 2.0, MPE, USB-MIDI, BLE-MIDI, WebMIDI, CoreMIDI, RTP-MIDI o OSC?
- **Direzione & Routing**: solo Input, solo Output, MIDI Thru/Router, creazione di porte MIDI virtuali?
- **Tipi di Messaggi**: Note On/Off, Control Change (CC), Pitch Bend, Program Change, Aftertouch, Clock, SysEx?
- **Timing & Sincronizzazione**: clock interno (BPM), MIDI Clock In/Out, MTC (MIDI Time Code) o Ableton Link?

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Panic / All Notes Off**: invio automatico di *All Notes Off* (CC 123) allo stop o disconnessione per evitare note bloccate.
- **Hot-Plug Dispositivi**: rilevamento dinamico di controller collegati/scollegati a caldo senza riavviare l'app.
- **Precisione & Jitter**: scheduling look-ahead (es. Web Audio clock / high-res timer) per evitare jitter ritmico causato dal thread UI.
- **Permessi Browser/OS**: gestione esplicita richiesta permessi WebMIDI (e flag `sysex: true` se necessario) con fallback se non supportato.
- **Conflitti Canali/Mapping**: gestione canali 1–16, Omni mode e prevenzione MIDI feedback loop.

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **MIDI Learn interattivo**: clicca un controllo UI, muovi un knob fisico e associalo al volo.
- **MIDI Monitor live**: log in tempo reale dei messaggi in ingresso/uscita con filtri per tipo e canale.
- **Quantizzazione, Swing & Humanize** configurabili.
- **Import / Export Standard MIDI File (`.mid`)** e salvataggio mapping/preset in JSON.
