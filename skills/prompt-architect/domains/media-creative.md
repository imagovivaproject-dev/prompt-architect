# Domain Template: Media, Video & Creatività (Editor / Streaming / Canvas)

## 🔴 Mancante / Critico (Must-Have)
- **Tipo di Media**: immagini/foto, video, grafica vettoriale/canvas, o streaming audio/video?
- **Elaborazione**: client-side (Canvas/WebGL/WebCodecs/FFmpeg.wasm) o server-side (FFmpeg/transcoding cloud)?
- **Formati & Risoluzione**: formati input/output (PNG, SVG, MP4/H.264, WebM), limiti dimensione file e risoluzione (HD/4K).
- **Storage & Delivery**: upload diretto (presigned URL/S3/R2), CDN, streaming adattivo (HLS/DASH)?

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Upload Resiliente**: upload a chunk/riprendibile per file pesanti, barra di progresso reale, cancellazione upload.
- **Memoria & Performance**: gestione file grandi senza saturare la RAM del browser/dispositivo, proxy a bassa risoluzione in anteprima.
- **Undo / Redo & Auto-Save**: cronologia azioni non distruttiva e salvataggio bozze.
- **Diritti & Sicurezza**: limiti dimensione/MIME type lato server, watermark o URL firmati con scadenza.

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Preset di export rapidi** (Instagram, YouTube, TikTok, stampa).
- **Scorciatoie da tastiera pro** e modalità schermo intero / anteprima prima-dopo.
- **Collaborazione o condivisione link** con commenti a timestamp/posizione.
