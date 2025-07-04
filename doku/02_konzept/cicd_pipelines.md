# CI/CD Pipelines

CI/CD steht für Continuous Integration/Continuous Deployment.

## Continuous Integration

Continuous Integration steht für das automatische Mergen von Änderungen und das Starten von automatischen Tests/Builds des Projekts.

## Continuous Deployment

Bei Continuous Deployment wird das Projekt direkt auf eine Umgebung hochgeladen. Das kann eine Testumgebung oder direkt die produktive Umgebung sein.

## Was wird für das CI/CD benötigt

Da das Projekt auf GitHub ist, werden für die Pipelines **GitHub Actions** verwendet. 

Bevor wir die Pipeline angehen können, müssen jedoch noch einige Begrifflichkeiten erklärt werden:

### Linter/Formatter

Es gibt verschiedene Tools, um die Codebase so sauber wie möglich zu halten. Die wichtigsten sind Linter und Formatter.

- **Linter**: Analysiert den Code *statisch*. Das bedeutet, dass kein Code ausgeführt wird, sondern nur die Codebase als solche analysiert wird und nach Bugs und fehlerhaften Konstrukten sucht. Ein Linter kann frühzeitig die wichtigsten Probleme aufdecken, deckt jedoch keine Runtime Errors auf (Probleme, welche auftreten, während die Applikation läuft).

- **Formatter**: Ein Formatter ist sehr wichtig für das Sauberhalten von Commits und vor allem Pull Requests. Falls andere ein anderes Formatting bei ihrem Code verwenden, sind die sichtbaren Änderungen überflutet mit sinnlosen Informationen und die Codebase ist nicht konsistent. Um dies zu beheben, kann ein Formatter verwendet werden, welcher bei einem `git push` den Code immer gleich formatiert.

### Testing

Testing ist ein sehr wichtiger Punkt bei der Softwareentwicklung. In diesem Abschnitt halte ich mich extrem kurz, da das Thema riesig ist.

Es gibt viele verschiedene Arten von Testing. Grundsätzlich kann dies in manuelle und automatisierte Tests kategorisiert werden und für die CI/CD-Pipelines sind die automatischen Tests jene, welche wir etwas genauer anschauen wollen.

- **Unit Testing**:

    Testet einzelne Funktionen/Methoden in einer Applikation. Diese Tests sind auf der kleinsten Stufe der Applikation und sind verantwortlich dafür, dass die einzelnen Methoden keine unerwarteten Ergebnisse liefern.

- **Integration Testing**:

    Bei Integration Tests wird die Kompatibilität von verschiedenen Teilen einer Applikation getestet. Dies ist wichtig, da es nicht reicht, wenn die Funktionen in einem Vakuum funktionieren; sie müssen auch zusammen funktionieren.

- **End to End Testing**

    Das Testen der Applikation vom Frontend bis zur Datenbank. Dies soll möglichst die ganze Applikation testen, wie sie auch von einem Benutzer gebraucht wird. Diese Tests sind sehr zeit- und ressourcenintensiv und daher sparsam zu verwenden.

- **Smoke Testing**

    Sehr schnelle Tests, um katastrophale Fehler beim Build ausfindig zu machen. Diese Tests sind zur Überprüfung der Start- und Lauffähigkeit des Projekts und sind nicht sehr zeit- und ressourcenintensiv.

### SSH

Eine SSH-Verbindung ist ein verschlüsselter Fernzugriff auf den Raspberry Pi über das Netzwerk. Sie ermöglicht es, Befehle sicher aus der Ferne auszuführen, z. B. zum Deployen von Code. In CI/CD wird SSH verwendet, um automatisiert Dateien auf den Pi zu übertragen und Deployment-Skripte auszuführen.

### deploy.yaml Konfiguration

Der wichtigste Teil für eine erfolgreiche Pipeline ist das deploy.yaml File.

Die deploy.yaml Konfiguration sagt, wann welche Schritte ausgeführt werden sollen. Das ist meist dann der Fall, wenn nach einer erfolgreichen **Pull Request** die Applikation ein Build machen soll und dieses auf einen Server (in unserem Fall das Raspi) deployt werden soll.

Eine kurze Übersicht über die verschiedenen Teile eines deploy.yaml – diese Liste ist nicht abschliessend, enthält jedoch die wichtigsten Punkte:

- `name:` Beschreibt, was das File macht.
- `on:` Wann sollen die weiteren Schritte ausgeführt werden? (Trigger)
- `jobs:` Ein oder mehrere Teile des gesamten Workflows. Kann für das Aufteilen verschiedener Teile der Pipeline verwendet werden.
    - `deploy:` Name des Jobs.
        - `runs-on:` Konfiguriert, auf was für einer Maschine der Job läuft.
        - `steps:` Einzelne Schritte in einem Job, welche definiert werden und in der spezifizierten Reihenfolge ablaufen.
            - `uses:` Definiert eine Action, welche verwendet wird. Dies kann eine offizielle GitHub Action sein oder auch eine von einem Drittanbieter.
            - `run:` Führt Shell-Commands aus. Dies ist meist das Herzstück eines Steps.
            - `working-directory:` Wechselt den Ordner, in dem der Step ausgeführt wird.
            - `env:` Macht bestimmte Environment-Variablen brauchbar für den Step.

## Beispiel

Hier ist eine Beispiel deploy.yaml für unser Projekt (generiert von ChatGPT):


```
name: Deploy Full Stack App to Raspberry Pi

on:
  push:
    branches: [develop]
  pull_request:
    branches: [develop]

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout Code
        uses: actions/checkout@v3

      - name: Set up SSH
        run: |
          mkdir -p ~/.ssh
          echo "${{ secrets.RASPI_SSH_KEY }}" > ~/.ssh/id_rsa
          chmod 600 ~/.ssh/id_rsa
          ssh-keyscan -H ${{ secrets.RASPI_HOST }} >> ~/.ssh/known_hosts

      - name: Build React App
        working-directory: frontend
        run: |
          npm ci
          npm run build

      - name: Copy Frontend Build to Pi
        run: |
          rsync -avz -e "ssh -i ~/.ssh/id_rsa" frontend/build/ \
            ${{ secrets.RASPI_USER }}@${{ secrets.RASPI_HOST }}:/var/www/frontend/

      - name: Deploy Backend to Pi
        run: |
          rsync -avz -e "ssh -i ~/.ssh/id_rsa" backend/ \
            ${{ secrets.RASPI_USER }}@${{ secrets.RASPI_HOST }}:/home/pi/app/backend/
          
          ssh ${{ secrets.RASPI_USER }}@${{ secrets.RASPI_HOST }} << 'EOF'
            cd /home/pi/app/backend
            source /home/pi/app/env/bin/activate
            pip install -r requirements.txt
            python manage.py migrate
            sudo systemctl restart django.service
          EOF

```

## Konkrete Schritte zur Umsetzung einer erfolgreichen CI/CD

1. Vorbereiten des Raspi
    1. OS flashen
    2. Netzwerkeinstellungen vornehmen
    3. Packages installieren
    4. Docker-Umgebung aufsetzen
    5. SSH aufsetzen
2. Projekte vorbereiten
    1. Django Backend
        1. flake8 Linter konfigurieren
        2. black Formatter konfigurieren
        3. Testkonzept erstellen (evtl. pytest)
    2. React Frontend
        1. ESLint konfigurieren
        2. Prettier (Formatter) konfigurieren
        3. Testkonzept erstellen
    3. Alle Linter und Formatter in der Pipeline einbinden
3. GitHub Actions Setup
    1. deploy.yml erstellen