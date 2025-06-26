# Installation der lokalen Entwicklungsumgebung

## Lokales Git-Repository aus dem GitHub-Repository erstellen

### Voraussetzungen:
* Git ist lokal installiert

### GitHub-Repository in die Lokale Ablage kopieren
Mit der Kommandozeile (Bash/PowerShell) in die gewünschte Ablage navigieren, dann den folgenden Befehl ausführen:

#### Bash
``` bash
git clone https://github.com/CyberMammut/SlideStorm.git
```

#### Powershell
``` powershell
git clone https://github.com/CyberMammut/SlideStorm.git
```

## Frontend

### Voraussetzungen
* Node.js und npm sind lokal installiert
* Die aktuelle Ablage in der Kommandozeile ist './Applikation/Frontend'

### Bash
``` bash
npm install
```

### Powershell
``` powershell
npm install
```

## Backend

### Voraussetzungen
* Python3 und pip sind lokal installiert
* Die aktuelle Ablage in der Kommandozeile ist './Applikation/Backend'

### Bash
``` bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

### Powershell
``` powershell
python3 -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

# Aktivieren der lokalen Entwicklungsumgebung

## Frontend

### Voraussetzungen
* Die aktuelle lokale Entwicklungsumgebung wurde wie beschrieben installiert
* Die aktuelle Ablage in der Kommandozeile ist './Applikation/Frontend'

### Bash
``` bash
npm run dev
```

### PowerShell
``` powershell
npm run dev
```

## Backend

### Voraussetzungen
* Die aktuelle lokale Entwicklungsumgebung ist installiert
* Die aktuelle Ablage in der Kommandozeile ist './Applikation/Backend'
* .venv ist aktiviert

### Bash
``` bash
python3 manage.py runserver
```

### PowerShell
``` powershell
python3 manage.py runserver
```

### VSCode
VSCode verwendet .venv nicht automatisch als Pythoninterpreter. Dies führt dazu, dass auch die erweiterte Syntaxerkennung Fehler anzeigt. Dies kann durch die Definition von .venv als Pythoninterpreter behoben werden.

#### .venv als Pythoninterpreter definieren

##### Voraussetzungen
* Der Ordner des Repository ist in VSCode ausgewählt
* Die empfohlenen Pythonerweiterungen sind installiert

##### Konfiguration
```
Show and Run Commands (Ctrl+Shift+P)
```
```
Python: Select Interpreter
```
```
Enter Interpreter Path
```
```
./Applikation/Backend/.venv/bin/python3.12
```

# Verwaltung der Entwicklungsumgebung
Es ist wichtig, Änderungen in der Entwicklungsumgebung entsprechend in das Repository zu übetragen.

## Frontend

### Voraussetzungen
* Die aktuelle lokale Entwicklungsumgebung ist installiert
* Die aktuelle Ablage in der Kommandozeile ist './Applikation/Frontend'

### Installieren weiterer Node.js Pakete

#### Bash
``` bash
* npm install 'Paketname'
```

#### PowerShell
``` powershell
* npm install 'Paketname'
```

### Aktualisieren der packages.json und packages-lock.json Dateien
Sofern die Installation in der korrekten Ablage ausgeführt wurde wird das installierte Paket automatisch hinzugefügt.

## Backend

### Installieren weiterer Python Pakete

#### Voraussetzungen
* Die aktuelle lokale Entwicklungsumgebung ist installiert
* Die aktuelle Ablage in der Kommandozeile ist './Applikation/Backend'
* Das .venv ist aktiviert und in Ordnung

#### Bash
``` bash
pip install 'Paketname'
```

#### PowerShell
``` powershell
pip install 'Paketname'
```

### Aktualisieren der requirements.txt Datei

#### Voraussetzungen
* Die aktuelle lokale Entwicklungsumgebung ist installiert
* Die aktuelle Ablage in der Kommandozeile ist './Applikation/Backend'
* Das .venv ist aktiviert und in Ordnung

#### Bash
``` bash
pip freeze > requirements.txt
```

#### PowerShell
``` bash
pip freeze > requirements.txt
```

# Automatisierung
Da es relativ mühsam ist, diese Befehle immer manuell auszuführen, können diese Prozesse auch automatisiert werden. Hierzu empfielt sich das Erstellen von Scripts für die entsprechende Kommandozeile. Selbstverständlich können diese ganz auf den individuellen Workflow zugeschnitten werden;  

z.B. kann ein Script erstellt werden, welches mit einem ```git pull``` Befehl beginnt und danach automatisch noch die lokale Entwicklungsumgebung nach dem aktuellen Stand des Repositorys installiert ect.  

Dies wird im Verlauf des Projekts immer interessanter, da dann auch noch weitere Prozesse wie das Erstellen von Versionen für Testumgebungen sowie produktive Umgebungen hinzukommen werden und die Abläufe immer komplexer werden. Dabei sind Scripts nicht nur bequemer, sondern können auch Fehler bei der Eingabe der Befehle verhindern.