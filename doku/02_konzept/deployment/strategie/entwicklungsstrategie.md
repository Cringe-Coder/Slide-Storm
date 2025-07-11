# Entwicklungsstrategie

## Lokale Entwicklung

Für die lokale Entwicklung wird keine Containerisierung benötigt, hierzu reicht eine einfache, lokale Entwicklungsumgebung. Zum Aufsetzen und Verwalten ist im Repository eine Dokumentation hinterlegt.

## Bereitstellung für die Testumgebung

Für unsere lokale Testumgebung verwenden wir ein Raspberry Pi 5 mit Debian als Betriebssystem. Hier können wir Images der Komponenten für Dienste erstellen und verwalten, sowie diese als Container in der Laufzeitumgebung betreiben, konfigurieren und verwalten.

### Dockerfile

Jede Kompenente für einen Dienst benötigt ein Dockerfile. Dieses wird mehrstufig konfiguriert.

Für die Testumgebung wird die erste Stufe genutzt. In dieser wird das Image so erstellt, dass der Quellcode, den wir schreiben, als Volumen in den Container eingebunden wird. Dies ist deshlab sinnvoll, weil wir dadurch den Quellcode bearbeiten können, ohne ein neues Image und somit als Konsequenz auch neue Container erstellen zu müssen.

### Docker Compose

Die compose.yaml Datei wird für die Testumgebung so konfiguriert, dass die Applikation nicht horizontal skaliert ist. Es wird also jeweils nur ein Container aus dem Image erstellt und diese im Netzwerk der Containerumgebung so konfiguriert, dass alle Komponenten der Dienste korrekt miteinander funktionieren.

### SSH

Das Raspberry Pi 5 kann über SSH angesteuert werden. Die Zugangsdaten finden sich vorläufig im Team-Chat.

Das Problem ist hier aktuell noch die Erreichbarkeit im Netzwerk. Die IP-Addresse wird aktuell am Router mit DHCP zugewiesen und ist somit nicht statisch. Dies führt dazu, dass die Zugangsinstruktionen teilweise angepasst werden müssen. Das Raspberry Pi 5 ist aktuell über den Router erreichbar, die Erreichbarkeit über das lokale sowie öffentliche Netzwerk wurde noch nicht eingerichtet und getestet. Dies ist bei Bedarf noch mit den zuständigen Personen zu klären und anzupassen.

### VSCode

VSCode kann so eingerichtet werden, dass damit über SSH der Quellcode der Applikation in der Testumgebung bearbeitet werden kann:

https://code.visualstudio.com/docs/remote/ssh

## Automatisierung

Die Abläufe können mit GitHub Actions automatisiert werden.