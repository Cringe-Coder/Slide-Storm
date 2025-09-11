# Projekt starten für die Entwicklung

## Vorraussetzungen

Folgende Programme müssen installiert sein.
- **Python** (3.11+)
- **pip**
- **Node js** (18+)
- lokale **MongoDB** Installation
- Repository lokal geklont

## Backend
### pip dependencies

- Zum Backend wechseln `cd backend`
- Virtual environment erstellen: `python -m venv venv`
- Virtual environment aktivieren für Windows: `venv\Scripts\activate`
    - (Virtual environment aktivieren für Linux: `source venv/bin/activate`)
- Dependencies installieren: `pip install -r requirements.txt`

## Frontend

- Zum Frontend wechseln `cd frontend`
- Node packages mit npm installieren `npm i`


### .env File erstellen

Das .env File ist für Variabeln, welche beim Entwickeln und in der Produktion anders sind.

Das .env File muss im Pfad `/frontend` erstellt werden.

```
VITE_API_URL=http://localhost:8000/api
```

## Projekt starten

- `cd backend`
- `python manage.py runserver`
- `cd frontend`
- `npm run dev`

Nun läuft das Frontend auf Port 5173 und das Backend auf Port 8000.
Im Browser kann auf das Frontend via http://localhost:5173 zugegriffen werden.

# Projekt starten für Produktion

## Vorraussetzungen

- Docker

## Starten

Im Verzeichnis `Slidestorm/app` folgende Befehle ausführen.

- Container builden: `docker compose build --no-cache`
- Container starten: `docker compose up -d`

## Container managen

- Container stoppen: `docker compose down`
- Container auflisten: `docker ps -a`
- Container logs einsehen: `docker logs <container_name>` (z.B. `docker logs slidestorm_backend`)