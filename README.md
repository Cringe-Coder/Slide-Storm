# SlideStorm – Projektdokumentation

Ein webbasiertes Tool zur Durchführung interaktiver Quizzes – als Alternative zu Kahoot/Mentimeter.  
Entwickelt im Rahmen eines Ausbildungsprojekts (2025).

---

## 🌟 Projektziel

🗓️ Unser Ziel: **Funktionierender Prototyp bis zum 31. Juli 2025**  
Der Prototyp soll:
- Gäste ohne Login teilnehmen lassen
- Präsentierende können Quizzes erstellen, hosten und verwalten
- Erste Live-Kommunikation (WebSockets)

---

## 📊 Projektstatus

| Woche | Phase         | Kommentar                          |
|--------|----------------|-------------------------------------|
| KW27   | Konzept (UX: Interaction Design)   | Aufgaben verteilt, Check-In geplant, Arbeit an IxD und ERD |
| KW28   | Realisierung   | RasPI vorbereiten   |

---

## 🧰 Projektübersicht

| Bereich        | Status                |
|----------------|------------------------|
| Konzeptphase   | 🟡 läuft (bis Mitte Juli) |
| Umsetzung      | 🕰 geplant (ab ca. 15. Juli) |
| Abschluss/Tests| ⏳ geplant für Ende Juli |

---

## 🧱 Techstack (aktuell)

| Komponente | Technologie             |
|------------|--------------------------|
| Frontend   | React                   |
| Backend    | Django (Python)         |
| Datenbank  | MongoDB (ggf. via Djongo)|
| Live-System| Django Channels (WebSockets) |

---

## 📁 Struktur

- `app/` – Hauptprojekt
- `frontend/`, `backend/` – Code-Struktur
- `doku/`
  - `00_controlling/`
    - `meetings/` → wöchentliche Protokolle
    - `gantt_slidestorm.xlsx` → aktueller Projektplan
  - `01_initialisierung/` → Projektstart-Analysen
  - `02_konzept/` → UX, DB, technische Grundlagen
  - `03_realisierung/` → Setup, Umsetzung
  - `04_einführung/`, `05_abschluss/` → später
  - 🧠 [Teams Channel(Kanban, Decisions, Chat)](https://teams.microsoft.com/l/channel/19%3Ad87a4bfda1a548ef9557b7a99daa2f7d%40thread.tacv2/Slidestorm%202.0?groupId=804bfeda-8be7-4a37-b2d2-b700d94fd495&tenantId=d8d26fa7-47f4-4dd4-b833-962641d44b63)

---

## 👥 Team

Wir sind ein Team von Lernenden im 1./2. Lehrjahr.  

| Name (Alias) | Rolle                     |
|--------------|---------------------------|
| AT | SCRUM Master |
| ED | DEV (DB, TBD) |
| FE| DEV (TBD) |
| JB| DEV (TBD) |
| LV| DEV (TBD) |
| MS| DEV (Backend, TBD) |
| SZ| DEV (Backend, TBD) |
| TL| Stakeholder / PO |
| RG | DEV (TBD) |


---

## 📨 Kontakt & Übergabe

Dieses Projekt soll **auch von anderen Lernenden fortgesetzt** werden können.  
→ Bei Fragen bei [@Tim-Leibacher](https://github.com/Tim-Leibacher) melden.
