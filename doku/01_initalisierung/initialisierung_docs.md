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
| A01 | Quiz erstellen | Quiz erstellt mit Titel, Fragen, Antworten | Muss |
| A02 | Lobby erstellen | Lobby mit eindeutiger ID wird erstellt | Muss |
| A03 | Quiz beitreten | User tritt via Lobby-ID bei | Muss |
| A04 | Quiz speichern | Quiz wird gespeichert (z. B. Datei) | Muss |
| A05 | Quiz laden | Quiz wird geladen, Inhalte stimmen | Soll |
| A06 | Login | User-ID wird erkannt, Login funktioniert | Soll |
| A07 | Quiz starten | Host startet Quiz manuell | Muss |
| A08 | Auflösung richtige Antwort | Richtige Antwort wird angezeigt | Soll |
| A09 | Auflösung Abstimmung | Stimmenanzeige sichtbar | Soll |
| A10 | Gruppenauswertung | Ranking wird angezeigt | Muss |
| A11 | Weiter zur nächsten Frage | Manuell nächste Frage anzeigen | Muss |
| A12 | Frage beantworten | Anzeige von Frage + Antworten, Antwortmöglichkeit gegeben | Muss |
| A13 | Quiz teilen | Andere Benutzer können Quiz abrufen | Muss |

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
