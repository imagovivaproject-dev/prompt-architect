# Domain Template: Audio App, DSP, Synth & Plugin Audio

## 🔴 Mancante / Critico (Must-Have)
- **Formato & Engine**: Standalone, Plugin Audio (VST3 / AU / AAX / CLAP / AUv3), Web Audio API (AudioWorklet), CoreAudio o JUCE?
- **Funzione Audio**: playback, registrazione multi-traccia, sintesi sonora, DSP/effetti in tempo reale, analisi/editing?
- **Specifiche Audio**: sample rate supportati (44.1 / 48 / 96 kHz), target di latenza (buffer size), mono/stereo/multicanale.
- **Formati File**: import/export WAV, AIFF, FLAC, MP3, OGG?

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Thread Audio Real-Time**: nessuna allocazione di memoria, lock o I/O nel callback audio (comunicazione lock-free tra UI e DSP).
- **Permessi & Dispositivi I/O**: permessi microfono/audio OS, cambio dispositivo a caldo (hot-plug cuffie/interfaccia audio) senza crash.
- **Stabilità DSP**: protezione da NaN/Inf, denormals, clipping/limiter di sicurezza e gestione buffer underrun (xrun).
- **Stato & Preset**: salvataggio/ripristino parametri (DAW state recall), automazione parametri e compatibilità versioni preset.

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Visualizzatori real-time**: Waveform, Spettrogramma/FFT, Oscilloscopio, VU / Peak / LUFS meter.
- **Offline Bounce / Render** più veloce del tempo reale.
- **A/B Compare**, Undo/Redo dei parametri e Preset Browser con tag/ricerca.
- **Scorciatoie Transport** (Play/Stop/Loop/Metronomo).
