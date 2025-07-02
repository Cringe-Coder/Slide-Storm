# 🧩 Interaction Design – Presenter: Create/Edit Quiz

**Version:** 02.07.2025  
**Autor:** [Maxim/mgsmsh]  
**Skizze:** [PDF ansehen](./ixd_presenter_Create_EditQuizz.pdf)

---

## 🎯 Ziel

Dem Presenter (angemeldeter Benutzer) wird ermöglicht, neue Quizzes zu erstellen, bestehende zu bearbeiten, zu löschen oder zu hosten. Das gesamte Quiz-Handling ist in zwei Views unterteilt: eine Übersicht und eine Bearbeitungsmaske.

---

## 📱 Views

### 1. ChooseQuizView

Ein Dashboard-artiger Screen, wo man vorhandene Quizzes sieht und neue erstellen kann.

**Elemente & Interaktionen:**

| UI-Element           | Aktion                             | Ziel/Resultat                     |
|----------------------|------------------------------------|-----------------------------------|
| 👤 Benutzer-Icon     | Klick                              | Geht zu Login/Admin (separater Flow) |
| ➕ Create-Button      | Klick                              | Öffnet `CreateQuizView`           |
| Quizliste (Kacheln)  | Klick auf Quiz                     | Öffnet Popup mit Optionen         |

**Popup Aktionen:**

- 🖊️ **Edit** → Öffnet `CreateQuizView` mit Quiz-Daten
- 🗑️ **Delete** → Löscht Quiz (mit Bestätigung)
- 🚀 **Host** → Öffnet Hosting Flow (separater Flow)

---

### 2. CreateQuizView

Die zentrale Bearbeitungsfläche zum Erstellen oder Anpassen eines Quizzes.

**Elemente & Interaktionen:**

| UI-Element              | Beschreibung                                 |
|-------------------------|----------------------------------------------|
| ❌ Close-Button (oben rechts) | Zurück zur Übersicht                        |
| 💾 Save-Button          | Speichert Quiz, Rückkehr zur Übersicht       |
| 📝 Titel-Feld           | Eingabe des Titels (z. B. „Mathe Quiz“)      |
| ➕ Slide-Liste (links)  | Liste aller Fragen/Slides mit Add-Button     |
| 🔤 Frage-Eingabe (zentral) | Textfeld für die aktuelle Frage              |
| 🎞️ Media hinzufügen     | Button für Medien-Upload (Bild/Video)        |
| ✅ Antworten (4 Felder) | Eingabe möglicher Antworten                  |
| 🔘 Radio-Button         | Auswahl der richtigen Antwort                |
| 🗑️ Slide löschen        | Löscht nur die aktuelle Frage                |

---

## 🔄 Ablauf

```plaintext
ChooseQuizView
  → Klick auf vorhandenes Quiz
      → Popup → [Edit 🖊️]
          → CreateQuizView (gefüllt mit Daten)
              → Bearbeiten
              → [Speichern]
```


## 🧩 API / Datenmodell Bezug
Diese Views beeinflussen direkt:

Das Quiz Model: Titel, Fragen, Ersteller

Das Question Model: Text, Antworten, richtige Antwort, Medien

Die API-Routen: POST, PUT, DELETE, GET für Quiz & Fragen

## 🧠 Hinweise
Die Umsetzung kann reaktiv (z. B. mit Zustandsspeicherung im Frontend) erfolgen.

Eingabefelder können validiert werden (z. B. 1 richtige Antwort, min. 1 Frage)