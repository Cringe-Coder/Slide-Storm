# API Endpoints
In diesem File werden alle API Endpoints definiert, welche im Backend benötigt werden.

## Berechtigungskonzept

TOOD: Es benötigt ein Berechtigungskonzept für die Endpoints. Wer darf auf welchen Endpoint zugreifen?

## Voraussetzung Endpoints

Jeder der genau beschriebenen Endpoints startet mit `/api/`. Dies ist ein Standard bei APIs und in der Zukunft können künftig auch mehrere Versionen der API (zum Beispiel `/api/` und `/api2/`) gleichzeitig laufen. 



## Endpoints (https)
### User Management
| Endpoint | http Method | Parameter | Beschreibung |
| --- | --- | --- | --- |
| `/register` | POST | username, e-mail, password(hashed) | Erstellt einen neuen Benutzer für die Applikation |
| `/login` | POST | username/email, password(hashed) | Einen bestehenden Benutzer anmelden |
| `/logout` | POST | - (Token in Header) | Sich von der Applikation abmelden |
| `/profile` | GET | - | Profildaten für den eigenen Benutzer erhalten |

### Quiz Management

| Endpoint | http Method | Parameter | Beschreibung |
| --- | --- | --- | --- |
| `/quiz` | GET | - | Alle Quizze (auf die man Zugriff hat) werden zurückgegeben |
| `/quiz` | POST | quiz_title, author, questions[question_title, picture, question_type, page, answers[answer_title, is_correct, clicked_count]] | Ein neues Quiz inklusive Fragen und deren Antworten hinzufügen |
| `/quiz/<id>` | GET | - | Bestimmtes Quiz nach ID zurückgeben |
| `/quiz/<id>` | PUT | quiz_title, author, questions[question_title, picture, question_type, page, answers[answer_title, is_correct, clicked_count]] | Ein Quiz nach ID bearbeiten |
| `/quiz/<id>` | DELETE | - | Ein Quiz nach ID löschen |

### Lobby Management
| Endpoint | http Method | Parameter | Beschreibung |
| --- | --- | --- | --- |
| `/lobby/` | POST | user_id | Eine Lobby erstellen (der Benutzer, welcher die Anfrage macht wird als Host der Lobby gesetzt) |
| `/lobby/<id>` | GET | - | Fragt ab, ob Lobby existiert. |
| `/lobby/<id>` | POST | user_id | Lobby beitreten |
| `/lobby/<id>/players` | GET | - | Alle Teilnehmner eine Quizzes zurückgeben |

### WebSockets (Client -> Host)
Daten, welche von den Spielern oder dem Host an den Server geschickt werden

| channel_name | Payload | Beschreibung |
| --- | --- | --- |
| `submit_answer` | question_id, answer_id | Übermittelt die Antwort des Spielers für die aktuelle Frage. |
| `reveal_answer` | - | (Host) Lösung für die jetzige Frage anzeigen |
| `next_question` | - | (Host) Nächste Frage fragen |
| `reveal_ranking` | - | (Host) Das Ranking der Spieler anzeigen |
| `close_lobby` | - | (Host) Die Lobby schliessen |

### WebSockets (Host -> Client)
Daten, welche vom Server an die Spieler und/oder den Host geschickt werden

| channel_name | Payload | Beschreibung |
| --- | --- | --- |
| `lobby_joined` | user_id  | Zeigt allen anderen Spielern, dass ein neuer Spieler der Lobby beigetreten ist |
| `lobby_left` | user_id  | Zeigt allen anderen Spielern, dass ein Spieler aus der Lobby ausgetreten ist |
| `question` | question_id, question_title, picture, answers  | Zeigt den Spielern die neue Frage an |
| `solution` | correct_answer_id | Zeigt den Spielern die Antwort an |
| `answer_stats` | z.B. {A:1, B:1, C:0, D:5} | Gibt die Antwortenverteilung an alle Spieler mit |
| `ranking` | z.B. [{player_1: 5}, {player_2: 3}] | Gibt alle Spieler mit ihren Punkten zurück |
