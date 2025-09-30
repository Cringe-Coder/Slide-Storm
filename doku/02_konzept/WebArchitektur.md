# Variantenvergleich Webarchitektur
Um zu bestimmen welche Backendarchitektur für SlideStorm am besten geeignet ist vergleichen wir in diesem Dokument drei Varianten.
Der Vergleich ist zwischen Microservices, Einzelnen Django Apps und dem Monolith.


## Microservices
Einzelne Projekte für Rest API und Django Channels

### Vorteile:
- Starke trennung
- Spezialisierte Services

### Nachteile:
- Grosser entwicklungsaufwand
- Mehr aufwand in der Entwicklung

Wäre durchaus machbar aber besser geeignet für ein grösseres und erfahreners Team

## Django Apps
Verschiedene Apps in einem Django Projekt

### Vorteile:
- Schnelles aufsetzen
- Einfacheres Testen
  
### Nachteile:
- Grosse Projekte werden unübersichtlicher

Für unsere Situation mit Team & Zeit wohl am besten geeignet.

## Monolith
Alles in einer Django App

### Vorteile:
- Schnell und Einfach aufzusetzten

### Nachteile:
- Unübersichtlich
- Schweiriges Testen
- Fehleranfällig

Ist nicht wirklich gut geeignet, da unser Projekt relativ gross und komplex ist.

## Finale Entscheidung

Für unser Projekt sind die einzelnen Django Apps wohl am besten geeignet. Da dies übersichtlich ist aber doch nicht zu viel Aufwand für unser Team ist.