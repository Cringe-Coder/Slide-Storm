# Frontend Websocket Implementation

In diesem File werden verschiedene Arten zur Implementierung von WebSockets im Frontend (React) aufgeführt.

## Vergleich

| Variante | Beschreibung | Wichtige Merkmale | Vorteile | Nachteile |
|----------|--------------|-------------------|----------|-----------|
| **1. Eigener WebSocket Hook (Native API)** | Direkte Verwendung der browser-nativen WebSocket API, gekapselt in einem Custom Hook (`useWebSocket`). | Reinster Ansatz, keine Abhängigkeiten. | Volle Kontrolle, sehr leichtgewichtig, kein Overhead durch Drittanbieter-Code. | Hoher Implementierungsaufwand für Produktionsreife (automatische Wiederverbindung, Heartbeat, Liveness-Check, State Management). |
| **2. reconnecting-websocket Paket** | Eine schlanke Library, die die native WebSocket API um eine robuste automatische Wiederverbindungslogik erweitert. | Erweitert den nativen Standard um eine kritische Funktion. | Minimaler Overhead bei gleichzeitigem Gewinn einer essenziellen Funktion (Reconnection). Standard WebSocket kompatibel. | Keine High-Level-Features wie Fallbacks (Long Polling), Event-Management oder Rooms. Erfordert immer noch manuelle React-Integration. |
| **3. socket.io-client Paket** | Eine umfassende, auf WebSockets aufbauende Library, die ein proprietäres Protokoll nutzt. Erfordert Socket.IO-Server. | Bietet Event-basierte Kommunikation, automatischen Reconnect und Fallbacks (z.B. Long Polling). | Einfachste Entwicklung für Chat- oder komplexe Real-Time-Apps. Eingebaute Funktionen wie Rooms und Namespaces. | Proprietäres Protokoll (Backend-Lock-in), höherer Overhead, größere Bundle-Größe. Nicht kompatibel mit Standard WebSocket Servern. |
| **4. React Hook Library (z.B. react-use-websocket)** | Eine spezialisierte Library, die einen fertigen React Hook bereitstellt, der die native API kapselt. | Bietet automatisches Reconnecting und einfache Zustandsverwaltung, ist für React optimiert. | Beste React-Integration (idiomatisch), automatische Wiederverbindung out-of-the-box. Funktioniert mit jedem Standard-WebSocket-Server. | Zusätzliche Abhängigkeit, bietet keine Fallbacks für ältere Browser. |


## Fazit:

### socket.io-client
Macht alles relativ einfach, ist jedoch eine riesige Abhängigkeit, welche durch das ganze Projekt durch bestehen bleibt.

### Eigener React Hook
Bietet sehr viele Freiheiten, ist jedoch extrem viel Aufwand und ist anfälliger auf fehlerhafte Implementierung.

### reconnecting-websocket
Ist eine sehr gute Library um mit vielen Freiheiten WebSockets zu entwickeln, hat jedoch keinen nativen React Support

### react-use-websocket
**Mein Vorschlag für die Implementation.** Ähnlich zu `reconnecting-websocket`, hat jedoch den Vorteil von React Integration.