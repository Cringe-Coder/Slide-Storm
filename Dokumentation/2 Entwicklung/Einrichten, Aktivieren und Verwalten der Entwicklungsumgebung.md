# Installation der lokalen Entwicklungsumgebung

## Lokales Git-Repository aus dem GitHub-Repository erstellen

### Voraussetzungen:
* Git ist lokal installiert

### GitHub-Repository in die Lokale Ablage kopieren
Mit der Kommandozeile (Bash/PowerShell) in die Ablage navigieren, dann den folgenden Befehl ausführen

#### Bash
git clone https://github.com/CyberMammut/SlideStorm.git

#### Powershell
git clone https://github.com/CyberMammut/SlideStorm.git

## Frontend

### Voraussetzungen
* Node.js und npm sind lokal installiert
* Die aktuelle Ablage in der Kommandozeile ist 'Applikation/Frontend'

### Bash
npm install

### Powershell
npm install

## Backend

### Voraussetzungen
* Python3 und pip sind lokal installiert
* Die aktuelle Ablage in der Kommandozeile ist 'Applikation/Backend'

### Bash
python3 -m venv .venv  
source .venv/bin/activate  
pip install -r requirements.txt  

### Powershell
python3 -m venv .venv  
.\.venv\Scripts\Activate.ps1  
pip install -r requirements.txt  

# Aktivieren der lokalen Entwicklungsumgebung

## Frontend

### Voraussetzungen
* Die aktuelle lokale Entwicklungsumgebung wurde wie beschrieben installiert
* Die aktuelle Ablage in der Kommandozeile ist 'Applikation/Frontend'

### Bash
npm run dev

### PowerShell
npm run dev

## Backend

### Voraussetzungen
* Die aktuelle lokale Entwicklungsumgebung ist installiert
* Die aktuelle Ablage in der Kommandozeile ist 'Applikation/Backend'
* .venv ist aktiviert

### Bash
python3 manage.py runserver

### PowerShell
python3 manage.py runserver

# Verwaltung der Entwicklungsumgebung
Es ist wichtig, dass Änderungen in der Entwicklungsumgebung entsprechend in das Repository übetragen werden!

<!-- ## Frontend -->

## Backend

### Installieren weiterer Python Pakete

#### Voraussetzungen
* das .venv ist aktiviert und in Ordnung

#### Bash
pip install 'Paketname'

#### PowerShell
pip install 'Paketname'

### Aktualisieren der requirements.txt Datei

#### Voraussetzungen
* das .venv ist aktiviert und in Ordnung
* Die aktuelle Ablage in der Kommandozeile ist 'Applikation/Backend'

#### Bash
pip freeze > requirements.txt

#### PowerShell
pip freeze > requirements.txt