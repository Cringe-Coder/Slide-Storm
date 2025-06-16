# Kommunikation Klient-Server
Dieses Dokument thematisiert die Protokolle und Techniken für die Kommunikation zwischen Klient und Server, welche in der StormSlide Webapplikation verwendet werden.

## Standardserverdienste
Die Kommunikation zwischen Client und Server über das HTTP-Protokoll abzuwickeln ist für gewisse Anwendungsfälle in der StormSlide Webapplikation ausreichend.

### HTTP-Protokoll
Das HTTP-Protokoll ist das Standardprotokoll für die Kommunikation zwischen Klient und Server in Webapplikationen und kann im REST-Architekturstil implementiert werden.

#### Die Applikation wird für die folgende Szenarien das HTTP-Protokoll verwenden;
* Clientanfragen und Serverantworten für die Startseite sowie dynamisch geladenen Inhalte (React SPA)
* Benutzerauthentifizierung und Kontenverwaltung
* Erstellen und Verwalten von Inhalten durch Benutzer
* Initialisierung der iteraktiven Echtzeitdiensten

#### Implementierung Serverseite
In Django kann das Django REST framework (DRF) verwendet werden um eine RESTful API zu implementieren. Damit kann für die Kommunikation JSON über HTTP versendet, empfangen und verarbeitet werden.

https://www.django-rest-framework.org/

Bei getrennt gehostetem Frontend (z. B. React auf Port 3000, Django auf Port 8000) muss CORS konfiguriert werden, damit der Browser HTTP-Anfragen zulässt.  
Django bietet hierfür das Paket django-cors-headers.

https://pypi.org/project/django-cors-headers/


#### Implementierung Klientenseite
In React kann hierfür die API der Webplatform verwendet werden;
* Fetch API  
https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API

Alternativ können auch API's von Drittanbietern verwendet werden;
* Axios API  
https://axios-http.com/

Nach Bedarf kann die verwendete API mit Bibliotheken ergänzt werden;
* TanStack Query  
https://tanstack.com/query/latest

#### Verschlüsselung
Es ist immer eine verschlüsselte Verbindung (HTTPS) für den Datenverkehr zwischen Klient und Server zu verwenden;
* HTTPS (HTTP Secure) nutzt TLS über TCP für eine verschlüsselte Kommunikation

## Echtzeitserverdienste
Für die Echtzeitkommunikation welche in interaktiven Gruppensitzungen implementiert werden soll ist das HTTP-Protokoll nicht ideal. Hierfür ist es deshlab sinnvoll, das WebSocket-Protokoll zu verwenden.

### WebSocket-Protokoll
Bei WebSocket handelt es sich um ein Protokoll, weches eine dauerhafte, bidirektionale Verbindung zwischen Client und Server herstellt. Eine Verbindung wird von Klient und Server via HTTP-Handshake initialisiert, danach läuft die Kommunikation über das WebSocket-Protokoll. Über dieses Protokoll können nur Text oder Binäre Daten übertragen werden.

#### Die Applikation wird für die folgende Szenarien das WebSocket-Protokoll verwenden;
* Echtzeitkommunikation zwischen Klient und Server in interaktiven Gruppensitzungen.

#### Implementierung Serverseite
In Django können Django Channels verwenden werden, um eine Echtzeitkommunikation zwischen Klient und Server via WebSocket-Protokoll zu implementieren. Die Daten werden von Klient sowie Server als Events versendet, empfangen und verarbeitet. Die entsprechenden, serverseitige Logik zum Senden, Empfangen und Verarbeiten muss entsprechend in der Logik des Servers implementiert werden. Durch die unterstützten Datentypen kann das JSON-Format verwendet werden.

https://channels.readthedocs.io/en/stable/

Django Channels basiert auf ASGI (Asynchronous Server Gateway Interface) und erfordert daher einen ASGI-kompatiblen Server wie Daphne oder uvicorn. Im Unterschied zu WSGI ermöglicht ASGI eine gleichzeitige Verarbeitung mehrerer Verbindungen und unterstützt asynchrone Programmierung. Um Blockierungen und Latenzen in der Echtzeitkommunikation zu vermeiden, sollten langlaufende oder blockierende Vorgänge (z.B. Datenbankabfragen) asynchron oder über Hintergrundprozesse (z.B. Workerthreads) abgewickelt werden.

Wenn die Applikation so gestaltet wird, dass eine Interprozesskommunikation notwendig ist, muss ein Channel Layer implementiert werden. Django Channels bietet hierfür standardmäßig Support für Redis durch channels_redis. Sollte Redis aus lizenzrechtlichen oder betrieblichen Gründen nicht infrage kommen, kann ein alternativer Channel-Layer entwickelt oder ein kompatibler Redis-Ersatz verwendet werden.

#### Implementierung Klientenseite
In React kann hierfür die API der Webplatform verwendet werden;
* Websocket API  
https://developer.mozilla.org/en-US/docs/Web/API/WebSocket

Die Daten werden von Klient sowie Server als Events versendet, empfangen und verarbeitet. Die entsprechenden, klientenseitige Logik zum Senden, Empfangen und Verarbeiten muss entsprechend in der Logik des Klienten implementiert werden. Durch die unterstützten Datentypen kann das JSON-Format verwendet werden.

Nach Bedarf kann die verwendete API mit Bibliotheken ergänzt werden;

* reconnecting-websocket  
https://www.npmjs.com/package/reconnecting-websocket
* use-websocket  
https://www.npmjs.com/package/react-use-websocket

#### Verschlüsselung
Es ist immer eine verschlüsselte Verbindung (WSS) für den Datenverkehr zwischen Klient und Server zu verwenden;
* WSS (WebSocket Secure) nutzt TLS über TCP für eine verschlüsselte Kommunikation

## Anmerkungen
Für beide Protokolle muss ein Mechanismus zur Authentifizierung der Benutzer implementiert werden. Dabei gibt es unterschiedliche technische Möglichkeiten:

### HTTP
Bei HTTP-Kommunikation stehen folgende Optionen zur Verfügung;
* Session-basierte Authentifizierung (klassisch, Cookie + CSRF-Schutz)
* Token-basierte Authentifizierung (z.B. JSON Web Token (JWT))
* OAuth2/OpenID Connect (für Drittanbieterdienste)

Das Django REST Framework (DRF) bietet für alle Varianten entsprechende Erweiterungen.

### WebSocket;
Da WebSocket keine nativen HTTP-Header nach dem Handshake überträgt, muss die Authentifizierung explizit durchgeführt werden;
* Cookie-basierte Authentifizierung  
(Session-Cookies werden beim Handshake übertragen – nur möglich, wenn der WebSocket-Server dieselbe Domäne nutzt)
* Token im Verbindungs-Query  
(Beispiel: wss://example.com/ws/chat/?token=abc123)  
(Der Server extrahiert und validiert den Token beim Verbindungsaufbau)
* Authentifizierung via erster Nachricht (z. B. Login-Event)  
(Der Client sendet nach dem Verbindungsaufbau ein Authentifizierungsobjekt, bis zur erfolgreichen Prüfung sind keine weiteren Nachrichten erlaubt)