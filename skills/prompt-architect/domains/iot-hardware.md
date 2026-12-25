# Domain Template: IoT, Hardware & Smart Home

## 🔴 Mancante / Critico (Must-Have)
- **Connettività & Protocollo**: Bluetooth Low Energy (BLE), Wi-Fi, MQTT, WebSerial/WebUSB, Matter o Zigbee?
- **Funzioni Core**: pairing/provisioning dispositivo, lettura sensori (telemetria), invio comandi/attuatori, automazioni?
- **Architettura**: comunicazione diretta locale (app ↔ device) o tramite cloud broker (MQTT/HTTPS)?
- **Stato Dispositivo**: online/offline, batteria, segnale, configurazione parametri.

## 🟡 Potrebbe mancare (Gap & Edge Case)
- **Connessioni Instabili**: riconnessione automatica, timeout comandi, coda comandi offline e stato "ultimo aggiornamento".
- **Permessi OS**: Bluetooth, posizione (richiesta da Android/iOS per scan BLE), rete locale.
- **Sicurezza Hardware**: autenticazione device, crittografia comunicazione, revoca accesso se dispositivo venduto/resettato.
- **Aggiornamenti Firmware (OTA)**: verifica integrità, batteria minima richiesta, recovery in caso di interruzione.

## 🟢 Non necessario ma arricchisce (Nice-to-Have)
- **Scene & Routine programmate** (orari, soglie sensori, geofencing).
- **Grafici storici telemetria** e alert anomalie (es. batteria scarica, disconnessione).
- **Condivisione accesso dispositivo** con familiari o membri del team.
