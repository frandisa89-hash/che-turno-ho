# Che Turno Ho 📋

App PWA per gestione turni da file Excel con notifiche push.

---

## 📲 Installazione su Android

**Metodo 1 — File locale (consigliato, nessun server necessario):**
1. Copia la cartella `cheturnoho` sul telefono (via USB, email, Drive)
2. Apri il file `index.html` con **Chrome** (non Firefox)
3. Tocca i 3 puntini in alto → **"Aggiungi a schermata Home"**
4. Conferma → l'app appare come icona nella home

**Metodo 2 — Hotspot (se hai un PC vicino):**
1. Apri il terminale nella cartella del progetto
2. Avvia un server locale: `python3 -m http.server 8080`
3. Connetti il telefono alla stessa rete WiFi
4. Apri Chrome sul telefono → digita `http://[IP-del-PC]:8080`
5. Tocca i 3 puntini → "Aggiungi a schermata Home"

---

## 💻 Installazione su PC (Windows / Mac / Linux)

**Metodo 1 — Chrome/Edge (app desktop):**
1. Apri `index.html` con Chrome o Edge
2. Nella barra degli indirizzi, clicca l'icona 📲 a destra
3. Oppure: Menu (⋮) → "Installa Che Turno Ho"
4. L'app si installa come programma desktop autonomo

**Metodo 2 — Doppio clic (senza installazione):**
- Apri direttamente `index.html` con Chrome/Edge
- Funziona subito senza installare nulla

---

## 📊 Formato file Excel

Il file deve avere questa struttura:

| DATA       | Mario Rossi | Laura Bianchi | Giuseppe Verdi |
|------------|-------------|---------------|----------------|
| 01/06/2025 | Mattina     | Pomeriggio    | Riposo         |
| 02/06/2025 | Notte       | Mattina       | Pomeriggio     |

**Colonna A:** Date nel formato `gg/mm/aaaa`  
**Colonne B+:** Un dipendente per colonna, nome nell'intestazione  
**Valori turno:** Mattina · Pomeriggio · Notte · Riposo · oppure `06:00-14:00`

Formati accettati: `.xlsx` · `.xls` · `.csv`

---

## ✨ Funzionalità

- 📊 Carica più file Excel mensili, seleziona quale usare
- 👥 Gestione utenti (rilevati automaticamente dal file Excel)
- 🏠 Visualizzazione turno personale in home
- 📅 Calendario settimanale interattivo
- 🔍 Query "turno di domani di [nome]?"
- 🔔 Notifica push giornaliera all'ora configurata (es. 20:00)
- 📴 Funziona offline dopo la prima apertura

---

## 🔔 Notifiche push

Le notifiche funzionano nativamente quando l'app è installata.  
Al primo accesso alla sezione Config, attiva le notifiche e il browser chiederà il permesso.

---

Versione 1.0 · PWA · Dati salvati localmente sul dispositivo
