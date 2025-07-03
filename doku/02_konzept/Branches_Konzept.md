# SlideStorm – Branches Konzept

## Ziel / Zweck

- Strukturierte und nachvollziehbare Entwicklung  
- Fehler vermeiden durch getrennte Entwicklungsbereiche  
- Sicherstellen, dass nur getestete und freigegebene Versionen weitergegeben werden  
- Klare Verantwortlichkeiten und Zuständigkeiten pro Branch  

---

## Branches

| **Branch**   | **Zweck**                                                |
|--------------|----------------------------------------------------------|
| `main`       | Enthält nur den Stand, der den Stakeholdern vorgestellt wurde (stabil, produktiv) |
| `pre-release`    | Enthält die aktuellste, getestete und freigegebene Version (pre-release) |
| `development`| Branch für die aktive Testphase einer User Story         |
| `feature/<feature-name (US)>` | Branches zur Entwicklung einzelner User Stories (Funktionen) |
| `bugfix/<bug>` | Branches zur Fehlerbehebung aus `main`, `pre-release` oder `development` |

---

### `main`

- **Inhalt:** Nur stabile und vorgestellte Versionen  
- **Zielgruppe:** Stakeholder  
- **Merge-Bedingung:** Nur von `pre-release`, wenn **Abnahmebedingungen** erfüllt sind  
- **Abnahmebedingungen:**
  - Version wurde Stakeholdern gezeigt und von ihnen freigegeben  
  - Dokumentation ist vollständig (z. B. Changelog, Release Notes)  
  - Keine bekannten kritischen Bugs

---

### `pre-release`

- **Inhalt:** Zusammengesetzte Version aus getesteten User Stories  
- **Ziel:** Vorzeigbarer Stand für Reviews oder Präsentationen  
- **Merge-Bedingung:** Nur von `development`, wenn **Abnahmebedingungen** erfüllt sind  
- **Abnahmebedingungen:**
  - Alle Funktionen aus `development` wurden getestet und bestanden  
  - Code-Review durch mindestens eine weitere Person  
  - Akzeptanzkriterien der User Stories erfüllt  
  - Funktionalität ist integriert, stabil und dokumentiert  
  - Keine gravierenden Fehler

---

### `development`

- **Inhalt:** Einzelne User Story aus `feature/<feature-name (US)>` zur Testung  
- **Regel:** Immer nur **eine** User Story gleichzeitig im Testing, um Konflikte zu vermeiden  
- **Merge-Bedingung:** Von `feature/<feature-name>`, wenn **Abnahmebedingungen** erfüllt sind  
- **Abnahmebedingungen:**
  - Alle Anforderungen der User Story sind technisch umgesetzt  
  - Code ist verständlich kommentiert

---

### `feature/<feature-name (US)>`

- **Inhalt:** Entwicklung einzelner Funktionen oder User Stories  
- **Namensschema:**  
  - `feature/Als User kann ich mich einloggen`  
  - `feature/Als User kann ich ein Quiz speichern`  
- **Merge-Bedingung:** In `development`, sobald bereit zur Testung  
- **Löschung:** Nach erfolgreichem Merge in `pre-release`

---

### `bugfix/<bug>`

- **Inhalt:** Behebung von Fehlern, die in `main`, `pre-release` oder `development` gefunden wurden  
- **Namensschema:**  
  - `bugfix/LoginFehler`  
  - `bugfix/QuizSpeicherungFehlgeschlagen`  
- **Merge-Bedingung:**  
  - In `main`, wenn Bug in produktionsnahem Zustand auftritt  
  - In `pre-release` oder `development`, wenn Bug in aktiver Entwicklung auftritt  
- **Abnahmebedingungen:**
  - Fehler reproduzierbar behoben  
  - Relevante Tests durchgeführt (z. B. Regressionstests)  
  - Keine neuen Fehler eingeführt  
- **Löschung:** Nach erfolgreichem Merge in Ziel-Branch  

---

## Weitere Regeln

### Pull Requests (PR)

- Jeder Merge erfolgt über PR mit kurzer Beschreibung der Änderung  
- Reviewer prüft Codequalität, Verständlichkeit und Umsetzung der Anforderungen  

### Kommunikation

- Jedes Teammitglied hält den Stand seines Branches aktuell  
- Änderungen in `development` oder `pre-release` werden im Team abgestimmt  

### Konflikte

- Bei Merge-Konflikten ist das jeweilige Teammitglied verantwortlich für die Behebung  
- Konflikte dürfen **nicht** durch automatisches Überschreiben gelöst werden  

---

## Vorteile des Konzepts

- Klarer Ablauf von Entwicklung bis Release  
- Fehlerquellen durch parallele Arbeit werden minimiert  
- Qualitätssicherung durch definierte Abnahmeschritte  
- Transparenz für alle Beteiligten  
- Rückverfolgbarkeit von Features und Fixes durch saubere Branch-Namen  
