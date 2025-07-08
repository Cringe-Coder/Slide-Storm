# Applikationsarchitektur

Die Architektur der StormSlide-Applikation sollte so geplant werden, dass sie nach Bedarf für einen reibungslosen Betrieb von mindestens 100 simultanen Benutzern (aktuelle Anforderung) skaliert werden kann.

Die Effizienz der entwickelten Applikation und die zur Verfügung stehenden Hardwareressourcen werden ausschlaggebend dafür sein, ob die Applikation diese Last mit einer Instanz zufriedenstellend bewältigen kann. Es ist deshlab sinnvoll, hier neben einer vertikalen auch den potenziellen Bedarf für eine horizontale Skalierung zu berücksichtigen.

Für diesen Zweck empfielt es sich, die Applikation für eine containerisierte Umgebung zu entwickeln und die Architektur entsprechend zu planen.

Damit kann die Applikation relitiv einfach und ohne grosse Änderungen auf diversen Platformen bereitgestellt werden; lokal im Unternehen oder über Angebote von Cloud-Anbietern. Voraussetzung hierfür ist das Vorhandensein der entsprechenden Containerlaufzeitumgebung. Bei Cloud-Diensten bezeichnet man dies als CaaS (Containers as a Service). Im Vergleich zu PaaS verwalten Entwickler in CaaS die Laufzeitumgebungen der Applikation durch deren Definition im Image selbst. Dies hat den Vorteil, dass die Applikation nicht von Problemen betroffen ist, welche durch die Interaktion der vom Anbieter verwalteten Laufzeitumgebungen und der Applikation entstehen können (z.B. bei Updates oder Migrationen).

Das Repository kann entsprechend für alle Test- und Bereitstellungsabläufe konfiguriert werden, welche dann automatisiert und in CI/CD-Abläufe integriert werden können.

## Vorteile der Containerisierung

Die Containerisierung einer Webapplikation wie SlideStorm bietet diverse Vorteile:

- Konsistente & reproduzierbare Umgebungen  
(Container garantieren, dass die Anwendung überall gleich funktioniert. Das minimiert Umgebungsprobleme und beschleunigt die Entwicklung)  
- Einfaches Deployment & Wartung  
(Container erleichtern das Aufsetzen, Aktualisieren und Zurückrollen der Anwendung. Änderungen lassen sich schnell und sicher bereitstellen)  
- Modularität & Skalierbarkeit  
(Einzelne Komponenten können getrennt entwickelt, betrieben und bei Bedarf skaliert werden)  
- Portabilität & Ressourcenersparnis  
(Container laufen auf nahezu jeder Infrastruktur und benötigen weniger Ressourcen als klassische virtuelle Maschinen)  
- Isolierung & Sicherheit  
(Container laufen voneinander getrennt, wodurch Fehler oder Sicherheitsprobleme in einer Komponente nicht direkt andere Teile betreffen)  

## Aufteilung der Applikation in Komponenten

Um die Vorteile der Containerisierung ideal zu Nutzen, empfielt sich die Aufteilung der Applikation in Komponenten für Dienste.

### Mögliche Aufteilung der Applikation in Komponenten

Nachfolgend sind hier zwei mögliche Aufteilungen der Applikation in Komponenten für Dienste beschrieben.

#### Variante 1 (Universales Backend)

Die erste Variante ist eine ganz einfache Architektur mit einem vereinten Backend:

- Frontend
- Backend (HTTP(S) und WebSocket mit ASGI Server)
- Datenbank
- evtl. Channel Layer (notwendig für effizienten Interprozessdatenaustasuch: z.B. bei horizontaler Skalierung mit mehreren Backend Containern)

##### Vorteile

- Einfache Konfiguration für Entwicklungs-, und Bereitsstellungsprozesse
- API in einer Backend-Applikation
- Einfache horizontale Skalierung (Duplikation der Backend-Applikation)

##### Nachteile

- Keine gezielte Skalierung (Ineffizientes Ressourcenmanagement wegen Redundanz)
- Anfälligkeit für Blockierungen des Event-Loop (ASGI, Echtzeitdienste) durch unsachgemässe Implementierung synchroner Prozesse
- Anfälligkeit für Blockierungen des Event-Loop (ASGI, Echtzeitdienste) bei hoher Last

Diese Variante ist einfach in der Umsetzung, aber in Bezug auf die Leistungsfähigkeit und Skalierbarkeit nicht optimal.

#### Variante 2 (HTTP(S) und WebSocket Backend)

- Frontend
- HTTP(S) Backend (Django-Aplikation mit ASGI oder WSGI Server)
- WebSocket Backend (Django-Applikation mit ASGI Server)
- Datenbank
- evtl. Channel Layer (notwendig für effizienten Interprozessdatenaustasuch: z.B. bei horizontaler Skalierung mit mehreren Containern des WebSocket Backend)

##### Vorteile

- gezielte horizontale Skalierung (Duplikation der entsprechenden Backend-Applikation = Effiziente Nutzung der Ressourcen, keine Redundanz)
- keine Anfälligkeit für Blockierungen des Event-Loop (ASGI, Echtzeitdienste) durch unsachgemässe Implementierung synchroner Prozesse
- reduzierte Anfälligkeit für Blockierungen des Event-Loop (ASGI, Echtzeitdienste) bei hoher Last

##### Nachteile

- Komplexere Konfiguration für Entwicklungs-, und Bereitsstellungsprozesse
- Teile der API werden für beide Backend-Applikationen benötigt (evtl. Abhängigkeitskonflikte in lokaler, nicht containerisierter Umgebung)

Diese Variante versucht, die Probleme der Leistungsfähigkeit und Skalierbarkeit von Variante 1 zu optimieren, bringt dadurch aber mehr Komplexität in der Konfiguration.

### Persistente Datenspeicherung

Für die Datenbank ist eine persistente Datenspeicherung ausserhalb des Containers unerlässlich, sowohl für die Daten selbst, wie auch deren Sicherungskopien.

Hierfür muss das Image der Datenbank so gestaltet werden, dass die Daten der Datenbank persitent in eingebundenen Volumen gespeichert werden. Dadurch bleiben die Daten in der Laufzeitumgebung bei Abstürzen, Wartungen oder dem Ersetzen des Datenbankcontainers erhalten.

Bei einer horizontalen Skalierung wird nur ein Image für die Datenbank benötigt, aus welchem dann jeweils Container mit eigenen, eingebunden Volumen erstellt werden. Die Synchronisation sowie das Erstellen von Sicherungskopien wird über Funktionen von MongoDB geregelt. Die Container kommunizieren hierfür über das Netzwerk der Containerumgebung und müssen entsprechend konfiguriert werden.

