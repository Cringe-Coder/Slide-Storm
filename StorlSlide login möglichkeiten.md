# Slide Storm Login Möglichkeiten

## Registrierung

- Benutzer sendet ein JSON mit der E-Mail und dem Passwort.
- Das Backend (Django) empfängt die Daten.
- Validierung:
  - E-Mail-Format wird geprüft.
  - Passwortlänge wird validiert.
- Das Passwort wird mit **bcrypt** gehasht.
- Der Benutzer wird in der **MongoDB** gespeichert.

## Login

- Benutzer sendet ein JSON mit E-Mail und Passwort.
- Das Backend sucht den Benutzer anhand der E-Mail in der **MongoDB**.
- Wenn die E-Mail gefunden wurde:
  - Das Passwort wird mit dem gespeicherten Hash via **bcrypt** verglichen.
  - Bei Übereinstimmung:
    - Der Benutzer erhält entweder einen **Token** (z. B. JWT),
    - **oder** es wird eine neue **Django Session** erzeugt  
      *(wahrscheinlich einfacher umzusetzen)*.
  - Bei Nicht-Übereinstimmung:
    - Es wird ein Fehler zurückgegeben.
    - Der Benutzer kann es erneut versuchen.

## Sicherheit

- **HTTPS** verwenden, um die Kommunikation zu verschlüsseln.
- Bei Verwendung von **Tokens** (z. B. JWT):
  - Tokens müssen sicher gespeichert und übertragen werden.
- Bei Verwendung von **Django Sessions**:
  - **CSRF-Schutz** sollte aktiviert sein.
