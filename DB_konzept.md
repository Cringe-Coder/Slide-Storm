# Datenbank

Dieses Dokument beinhaltet die Datenbank vom nutzen bis  zum Konzept und möglicher erweiterung.

## DB Nutzen

Die DB soll die Nutzer sowie die Quize abspeichern um dies möglichst effizient durchzuführen verwenden wir mongoDB.

## DB Architecktur

Die DB besteht aus zwei Teilen, den Nutzerdaten und den Quizdaten, welche wie in der Abbildung verbunden sind: 

![alt text](DB_Diagramm.jpg)

### Nutzerdaten:

Die Nutzerdaten bestehen aus dem Benutzernamen, E-Mail Adresse, Passwort (als hash) und dem Punktestand. Bei unangemeldeten Spieleren werden nur der Benutzername und Punktestand erfasst.

#### User

Die Usertabelle ist für Registrierte Nutzer und ist relativ minimal gestaltet:

>{
>
>   _id: 1,
>
>   USERNAME: "Steve",
> 
>   EMAIL: "example@example.com",
> 
>   PASSWD: "1fe1b3a361108450b8818c2a4ce2175e21d81851", //Passwort Hash
> 
>   POINTS: 12
> 
>}

#### Player

In der Playertabelle werden die notwendigsten Inhalte für Unregistrierte Nutzer Festgehalten:

>{
>
>   _id: 1,
>
>   USERNAME: "FreeUser24", //Name sollte anpassbar sein
> 
>   POINTS: 1
> 
>}

### Quizdaten:

Die Quizdaten sind etwas komplexer angeordnet um Redundanzen zu verhindern.

#### Quiz

Die Quiztabelle beinhaltet einen FK um eine m:1 relation mit dem ersteller zuermöglichen.

>{
>   
>   _id: 27,
>
>   QUIZ_TITLE: "Fun with JavaScript",
>
>   CREATOR_ID: 12
>    
>}

#### Question

In der Questiontabelle haben wir zwei weitere Foreign Keys um m:1 relationen mit dem Quiz und eine 1:1 relation mit der Fragenart zu ermöglichen.

>{
>    
>   _id: 1,
>
>   QUESTION_TITLE: "Why?",
>
>   QUIZ_ID: 4,
>
>   QUESTION_TYPE_ID: 7
>
>}

#### Question_Type

Question_Type ist dazu da um die Art der Frage festzulegen und die anzahl möglicher Antworten zu limitieren.

>{ 
>
>   _id: 3,
>
>   QUESTION_TYPE: "true-false", //Mögliche Fragenarten Quiz, Multiple Choice etc.
>
>   POSSIBLE_ANSWERS: 2,
>
>   ALLOWED_CORRECT: 1  //Legt dest für multiple choice wie viele korrekte antworten enthalten sind
>    
>}

#### Answers

Answers beinhaltet die Atwormöglichkeiten sowie ein Feld welches eine Frage als richtig kennzeichnet.

>{  
>   
>   _id: 9,
>
>   ANSWER_TITLE: "Because!",
>
>   IS_CORRECT: false,
>
>   QUESTION_ID: 3
>    
>}

## DB Zugriff

Um den Datenzugriff möglichst einfach zu gestalten sind die Rollen wie folgt verteilt:

Admin -> Zugriff auf DB architektur

Dev -> Read & write auf allen tabellen

Read -> Read auf alle tabellen für einfache abfragen

Write -> write auf alle Tabellen um mögliche read/write probleme zu beheben

## DB erweiterung

Um zukünftig Datenpersistenz zu erhöhen sollte man ein RDBMS anfügen. Somit können Daten wie die Benutzer konsistent in diesem Abgelegt werden was weniger aufwand für mongoDB sein sollte.
