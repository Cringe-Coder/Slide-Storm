# 🧩 Interaction Design – Guest: Join & Play Quiz

**Version:** 09.07.2025  
**Autor:** [Dein Name]  
**Skizze:** [PDF ansehen](./ixd_guest_joining_playing.pdf)

---

## 🎯 Ziel

Ein Gast kann über einen Quiz-Code beitreten, auf den Start des Quizzes warten und während des Spiels Fragen beantworten – synchron mit der Präsentation durch den Host.

---

## 📱 Views

### 1. JoinQuizView

Einstiegsseite für Gäste – hier beginnt der Flow.

**Elemente:**
- Quiz-Code Feld (Textfeld)
- „Beitreten“-Button
- (Optional) Feedback bei ungültigem Code

**Interaktion:**
- Bei Eingabe eines gültigen Codes → Verbindung zum Live-Quiz (über WebSocket o. Ä.)
- Weiterleitung zu `WaitForStartView`

---

### 2. WaitForStartView

Wartelobby – Spieler sehen sich, aber können noch nichts tun.

**Elemente:**
- Liste/Namen anderer Spieler (optional)
- Text: „Warte auf Start“
- (Optional) Quiz-Titel oder Hostname

**Interaktion:**
- Automatischer Übergang → `PlayQuizView`, sobald Host startet

---

### 3. PlayQuizView

Hier werden die Fragen beantwortet.

**Elemente:**
- Antwortmöglichkeiten (Buttons)
- Feedback: „Antwort abgegeben“ / „Bitte warten...“
- (Optional) kleine Timeranzeige oder Fortschrittsbalken

**Hinweis:** Die Frage selbst + Medien sind **nur auf dem Hostscreen sichtbar**. Gäste sehen nur Antworten.

**Interaktion:**
- Klick auf eine Antwort → Antwort wird „gelockt“ und ans Backend gesendet
- Danach: Kein Wechsel mehr möglich
- Übergang zur nächsten Frage kommt vom Host (kein Button o. Ä. beim Gast)

---

## 🔄 Ablauf

```plaintext
[JOINQUIZVIEW] 
  → Eingabe Code 
    → Beitritt → [WAITFORSTARTVIEW]
      → Host startet → [PLAYQUIZVIEW]
          → Antwort klicken
          → Warten auf nächste Frage
          → Wiederholen
