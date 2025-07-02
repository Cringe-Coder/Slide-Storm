## 🧭 Projektüberblick & Ausgangslage (Initialisierung)

### Ziel
Entwicklung einer datenschutzkonformen, webbasierten Quiz-Plattform als Alternative zu externen Tools wie **Kahoot** oder **Mentimeter** für interne Schulungen bei der Band.

### Hintergrund
Aktuell nutzt die Band externe Tools für interaktive Elemente wie Umfragen oder Quizzes. Diese bringen Probleme mit sich:

- **Datenschutz:** Speicherung auf ausländischen Servern (nicht DSG-konform)
- **Kosten:** Jahreslizenzen (z. B. Kahoot ~12'000 CHF/Jahr)
- **Fehlende Individualisierung:** Keine anpassbaren Funktionen

Das neue System soll langfristig eingesetzt werden, intern betreibbar sein, keinen externen Anbieter brauchen und anpassbar sein.

---

## 📊 Ziele (Phase I)

| # | Kategorie | Beschreibung | Messgrösse | Priorität |
|---|-----------|--------------|-------------|------------|
| 01 | Abhängigkeit von Drittanbietern | Interne Webanwendung soll Quiz- & Umfragefunktionen datenschutzkonform bereitstellen | Muss grundlegende Anforderungen abdecken | Hoch |

---

## 📊 Anforderungen (Phase I)

| ID | Anforderung | Abnahmekriterium | Relevanz |
|----|-------------|------------------|----------|
| A01 | Als User kann ich ein Quiz erstellen, um es später hosten zu können. | Quiz erstellt mit Titel, Fragen, Antworten, Bilder | Muss |
| A02 | Als User kann ich eine Lobby erstellen, um ein Quiz zu hosten. | Lobby mit eindeutiger ID wird erstellt und verbunden | Muss |
| A03 | Als User kann ich einer Lobby beitreten, um am Quiz teilzunehmen. | User tritt via Lobby-ID der richtigen bei | Muss |
| A04 | Als User kann ich ein Quiz speichern, um es wiederzuverwenden. | Quiz wird in der DB gespeichert | Muss |
| A05 | Als User kann ich ein Quiz laden, um es hosten zu können. | Quiz wird geladen, Inhalte stimmen | Soll |
| A06 | Als User kann ich mich einloggen, um Quiz zu speichern/laden. | Logindaten Korrekt, asoziierung richtige ID | Soll |
| A07 | Als User (Host) kann ich das Quiz starten, um zu bestimmen wann es starten. | Quiz startet auf knopfdruck vom Host | Muss |
| A08 | Als User erhalte ich die Auflösung der Frage, um die richtige Antwort einzusehen. | Richtige Antwort wird angezeigt | Soll |
| A09 | Als User erhalte ich die Auflösung der Frage, um die abgegebenen Antworten einzusehen. | Wie viele wofür gestimmt haben wird angezeigt | Soll |
| A10 | Als User erhalte ich die Auflösung der Frage, um das Gruppenranking einzusehen. | Ranking wird angezeigt und angepasst | Muss |
| A11 | Als User (Host) kann ich das Quiz weiterführen, um die nächste Frage zu startet. | Host kann durch knopfdruch nächste Frage starten | Muss |
| A12 | Als User werden mir Frage und Antwortmöglichkeiten angezeigt, um Fragen zu beantworten. | Wenn Frage, Antworten, Bild richtig angezeigt wird | Muss |
| A13 | Als User möchte ich meine Quiz teilen können, um es anderen Usern zur Verfügung zu stellen. | TBD ob sharing oder export/import | Muss |

---

## 🚫 Abgrenzung

- Keine Slides oder komplexe Visualisierung wie bei Mentimeter in Phase 1
- Fokus auf Quizfunktionalität (Phase 2 = Erweiterung möglich)

---

## 🌐 Rahmenbedingungen

| ID | Thema | Beschreibung |
|----|-------|--------------|
| R01 | Ressourcen | Umsetzung durch 4–7 Lernende in begrenzter Zeit |
| R02 | Technik | Hosting in Azure Cloud (intern) |
| R03 | Datenschutz | Schweizer DSG & betriebliche Richtlinien |
| R04 | Projektmethode | HERMES One |

---

## 📈 Risiken

| ID | Risiko | Beschreibung | Risiko-Wert (1-9) |
|----|--------|--------------|-------------------|
| R01 | Zeit | Wenig Entwicklungszeit | 4 (gelb) |
| R02 | Technik | Hosting-/Bibliotheksprobleme | 2 (grün) |
| R03 | Kommunikation | Unklare Anforderungen / Änderungen | 6 (rot) |
| R04 | Overengineering | Zu komplexe technische Umsetzung | 2 (grün) |

---

## 👨‍💼 Rollen (gemäss Initialisierung)

| Rolle | Name | Bemerkung |
|-------|------|-----------|
| Projektleiter | Andreas Töpfer | TÖA |
| Stellvertretung | Eduard Ilgen | ILE |
| Teammitglieder | Schürch, Engel, Zihlmann, Rosser | TBD |
| Berufsbildner | Tim Leibacher | LET |

---
