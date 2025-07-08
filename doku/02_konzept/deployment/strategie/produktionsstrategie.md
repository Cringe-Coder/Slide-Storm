# Produktionsstrategie

## Bereitstellung für die produktive Umgebung

Für die Bereitstellung der Applikation in einer produktiven Umgebung kann auf der Entwicklungsstrategie aufgebaut werden.

### Dockerfile

Jede Kompenente für einen Dienst benötigt ein Dockerfile. Dieses wird mehrstufig konfiguriert.

Für die produktive Umgebung wird die zweite Stufe genutzt. In dieser wird das Image so erstellt, dass der Quellcode, den wir schreiben, direkt in den Container eingebunden wird. Dafür kann das bereits erzeugte Image der ersten Stufe als Ausgangslage verwendet werden, um die Erzeugungszeit zu minimieren.

### Docker Compose

Die compose.yaml Datei wird für die produktive Umgebung so konfiguriert, dass die Applikation nicht darin die geforderten Anforderungen unter Last erfüllt.

## Automatisierung

Die Abläufe können mit GitHub Actions automatisiert werden.