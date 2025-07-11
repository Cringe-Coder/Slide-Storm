# 🧩 Interaction Design – Presenter: Hosting Quiz

**Version:** 08.07.2025  
**Autor:** [mgsmsh/Maxim]  
**Skizze:** [PDF ansehen](./ixd_presenter_hosting_quiz.pdf)

---

## 🎯 Ziel

Der Presenter kann ein vorbereitetes Quiz live hosten: Spieler beitreten lassen, Fragen anzeigen, Ergebnisse zeigen und die nächste Frage starten – bis zur letzten Runde.

---

## 📱 Views

### 1. HostLobbyView

**Wartebereich vor Quizstart**

**Elemente:**
- Quiz-Code
- Liste der beigetretenen Spieler
- Button: „Start“

**Interaktion:**
- Host wartet, bis genug Spieler drin sind
- Klick auf „Start“ → startet Quiz für alle
- Übergang zu `HostLiveView`

---

### 2. HostLiveView

**Hauptspielansicht während des Quiz**

**Elemente:**
- Aktuelle Frage (Text, Medien)
- Antwortoptionen (visualisiert)
- Anzeige: Anzahl Spieler, die geantwortet haben
- Button: „Nächste Frage“

**Interaktion:**
- Host kann manuell zur nächsten Frage gehen
- Sonst auto-fortschritt falls alle fertig/timer runs out

---

### 3. HostResultsView

**Zeigt, wie viele Spieler was geantwortet haben**

**Elemente:**
- Prozent- oder Balkenanzeige pro Antwort
- Richtig/falsch farblich markiert
- Button: „Weiter“

---

### 4. HostFinalView (optional)

**Nach letzter Frage**

**Elemente:**
- Quiz-Endbildschirm (optional: Top-3 Spieler)
- Button: „Beenden“

---

## 🔄 Ablauf (Flow)

```plaintext
[HostLobbyView]
  → Spieler treten bei
    → [Start] 
      → [HostLiveView]
        → [Ergebnisse zeigen]
          → [HostResultsView]
        → [Nächste Frage]
        → …
      → Letzte Frage → [HostFinalView]

```


## 📦 API / Realtime Bezug
- Quiz starten: WebSocket Trigger → broadcast an alle Clients

- Frage anzeigen: GET /api/quizzes/{id}/questions/{index}

- Antwortstatistiken: über aggregierte Responses (live oder via API)

- Nächste Frage: WebSocket-Trigger oder API Flag

## 🧠 Hinweise
- Presenter hat volle Kontrolle – keine Autoplay-Funktion

- Antworten der Spieler kommen über WebSocket rein

- Optional: Anzeige, wie viele geantwortet haben

- Wichtig: Feedback & Synchronität mit PlayQuizView