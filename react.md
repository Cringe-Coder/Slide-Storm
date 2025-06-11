# React  
[React Quick Start](https://react.dev/learn)

## Was ist React  
React ist ein JavaScript Frontend Framework. Mit React können Komponenten erstellt werden, welche danach wiederverwendet werden können. Dazu ist React besonders für Single Page Applications (SPA) geeignet, welche nicht bei jeder Navigation alles komplett neu laden, sondern die bestehende Seite mit der neuen ersetzen.

## Komponenten  
[React Komponenten](https://react.dev/reference/react/Component)

Jedes Element, welches auf einer Seite wiederverwendet werden soll, ist ein Kandidat für eine Komponente. In unserem Fall wäre ein klares Beispiel die Antwort-Knöpfe bei den Fragen. Davon gibt es mehrere und da wir den Code dafür nicht viermal schreiben und warten wollen, können wir eine Komponente verwenden.

## JSX  
[React JSX](https://react.dev/learn/writing-markup-with-jsx)

Da wir bei React eine Web Applikation entwickeln, müssen wir dem Browser am Schluss HTML, CSS und JavaScript liefern. Wir schreiben jedoch nicht direkt HTML, sondern JSX. JSX ist eine React spezifische "Sprache", welche HTML und JavaScript in eins fasst. Wir können damit die dynamischen Aspekte von JavaScript benutzen und gleichzeitig auch die Struktur in unserem Code vom HTML verwenden. Da der Browser JSX nicht direkt lesen kann, müssen wir unseren Code builden, um das JSX zu JavaScript und HTML umzuwandeln. Das wiederum kann von Browsern interpretiert und ausgegeben werden.

## Verwendung in Praxis (Vite)  
[Vite Website](https://vite.dev/guide)

In der Praxis ist es sehr üblich, ein Build-Tool wie Vite zu verwenden. Mit Vite kann ein React Projekt initialisiert werden. Dazu kommt, dass man mit einem solchen Build-Tool sehr effizient entwickeln kann. Sobald der Entwicklungsserver gestartet ist ("npm run dev", mehr dazu im nächsten Kapitel), können beim Anpassen des Codes ohne die Seite neu zu laden direkt Änderungen angezeigt werden (Hot Module Reload).

## npm (Node Package Manager)  
[npm Website](https://www.npmjs.com/)

Für unsere Libraries verwenden wir npm. Dies ist bei JavaScript Entwicklung der Standard heutzutage. Nach der Installation von npm können Packages zu einem Projekt hinzugefügt werden. Dabei brauchen wir in unserem Fall React und Vite. Mit dem Command `npm install react@latest` kann zum Beispiel React installiert werden und danach im Projekt verwendet werden.

Falls danach jemand anderes das Projekt benutzen will, kann lediglich `npm install` in der Kommandozeile ausgeführt werden und alle benötigten Packages werden installiert.

Damit auch die richtigen Packages installiert werden, hat jedes Projekt mit npm Packages die Dateien `package.json` und `package-lock.json`, welche die im Projekt verwendeten Packages mit Name und Version beinhalten.

## TS oder JS  

Eine wichtige Entscheidung, welche getroffen werden muss, bevor ein React Projekt gestartet werden kann, ist: Soll TypeScript oder JavaScript verwendet werden?

### JavaScript  
[JavaScript Tutorial von W3schools](https://www.w3schools.com/js/)

JavaScript ist die Standardsprache der Webentwicklung. Seit Jahrzehnten wird JS verwendet und es ist daher sehr verbreitet und man findet für jedes Problem eine Lösung.

### TypeScript  
[TypeScript Webseite](https://www.typescriptlang.org/)

JavaScript hat jedoch einige Probleme, welche TypeScript probiert zu lösen.

TypeScript ist eine von JavaScript abgeleitete Sprache. JavaScript ist sehr lose mit Typisierung und interpretiert, was für ein Typ für eine Variable verwendet werden sollte. TypeScript (wie der Name schon sagt) führt Typen zu JavaScript hinzu und man hat damit sehr viel mehr Kontrolle über sein Projekt. Durch die Typisierung kann man in der IDE (z.B. Visual Studio Code) auf mehr Funktionen und Fehlermeldungen zugreifen.

TypeScript ist sehr viel strenger als JavaScript und lässt dich nicht kompilieren, falls noch Probleme vorhanden sind. Dies kann ein Vorteil oder Nachteil sein.

### Was wählen?  
Ob man nun JavaScript oder TypeScript verwenden sollte, kommt sehr darauf an, auf was man viel Wert legt. Nicht zu vergessen: TypeScript ist durch die Typen auch etwas komplexer und schwieriger zu lernen.

**JavaScript**: Falls man sehr schnell entwickeln will und die Kontrolle nicht sehr wichtig ist.

**TypeScript**: Falls man sehr kontrolliert und sauber, jedoch etwas langsamer entwickeln will.

## Wie starten?  

Für unser Projekt würde ich folgendes vorschlagen: React mit TypeScript verwenden und das ganze Projekt mit Vite starten.

Dafür wird folgendes benötigt:
- Eine IDE (z.B. Visual Studio Code)
- npm installiert
- git installiert

Danach kann man ein Projekt folgendermassen starten:
- Projektordner in `C:\Programme-BAND\temp` erstellen  
    - Es muss in diesem Verzeichnis sein, falls man keine Adminrechte hat. Ansonsten kann es zu Problemen kommen.
- Mit der Kommandozeile auf den Projektordner wechseln  
    - z.B. `cd C:\Programme-BAND\temp\SlideStormFrontend`
- Folgenden Command ausführen: `npm create vite@latest SlideStormFrontend`  
    - [Vite Guide](https://vite.dev/guide/#scaffolding-your-first-vite-project)
- Die gewünschten Einstellungen für das Projekt wählen

Nun wird das Projekt initialisiert und es kann daran gearbeitet werden.
