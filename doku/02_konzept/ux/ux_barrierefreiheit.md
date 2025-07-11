Hallo Zusammen, in diesem MD Wird das Thema Barrierefreiheit bearbeitet. in der Schweiz sind über 1,8 Milionen Menschen von einer langfristigen oder temporären
Beeinträchtigung betroffen, die einen reibungslosen Zugang zu digitalen Oberflächen erschweren. Dies sind rund 20% aller Einwohner*innen. Diesen Menschen
ist der Zugang zu Dienstleistungen und Produkten im Web nur bedingt oder gar nicht möglich.

Ich habe mich beim erstellen dieser Datei unter anderem an den WCAG (Web Content Accessibility Guidlines) orientiert.

Zum Rechtlichen:
Die aktuellste Version der WCAG ist die Version 2.2, die im Oktober 2023 veröffentlicht wurde. (https://www.w3.org/TR/WCAG22/)
In der Schweiz gilt der eCH-0059 Accessibility Standart (https://www.ech.ch/de/ech/ech-0059/3.0) der auf den WCAG 2.1 (https://www.w3.org/TR/WCAG21/) basiert.
Dieser wird seit Juni 2025 mit dem European Accessibility Act (https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en#:~:text=European%20accessibility%20act-,The%20European%20accessibility%20act%20is%20a%20directive%20that%20aims%20to,their%20accessible%20products%20and%20services)
ergänzt.

Die einzelnen Punkte zur Barrierefreiheit werden in 4 Prinzipien gegliedert:
1. Wahrnehmbar
2. Bedienbar
3. Verständlich
4. Robust

Die jeweiligen Punkte werden zudem in 3 verschiedene Stufen unterteilt:
1. A (Mindestanforderung)
Diese Stufe stellt die grundlegendsten Anforderungen an die Barrierefreiheit dar. Sie umfasst die wichtigsten Aspekte, die sicherstellen sollen, dass eine
Webseite für Menschen mit Behinderungen überhaupt nutzbar ist.
2. AA (Mittlere Stufe)
Die Stufe AA baut auf A auf und fügt weitere Anforderungen hinzu, um eine bessere Benutzerfreundlichkeit für Menschen mit verschiedenen Behinderungen zu
gewährleisten. Diese Stufe wird oft als Standart für gesetzliche Vorgaben und als Ziel für viele Organisationen empfohlen.
3. AAA (Höchste Stufe)
Die Stufe AAA stellt die höchsten Anforderungen an die Barrierefreiheit dar und umfasst alle Kriterien von A und AA sowie zusätzliche, anspruchsvollere
Anforderungen. Diese Stufe ist oft für bestimmte Inhalte oder Zielgruppen gedacht und kann für bestimmte Webseiten schwer zu erreichen sein.

In Diesem MD beziehe ich mich auf die WCAG 2.1 da diese in diesem Moment für sämtliche rechtlichen Aspekten geltend sind.

Prinzip 1: Wahrnehmbar

1.1 Textalternativen
1.1.1 Non-text Content (A)
Alle Nicht-Text-Inhalte, die dem Benutzer präsentiert werden, haben eine Textalternative, die einen äquivalenten Zweck dient,
mit Ausnahme der unten aufgelisteten Situationen:
1. Steuerelemente, Eingabe: Wenn es sich bei dem Nicht-Text-Inhalt um ein Steuerelement handelt oder Eingaben durch den Benutzer akzeptiert,
dann hat dieser einen Namen, der seinen Zweck beschreibt.
2. Zeitbasierte Medien: Wenn es sich bei den Nicht-Text-Inhalten um zeitbasierte Medien handelt, dann stellen Textalternativen zumindest eine
deskriptive Identifizierung des Nicht-Text-Inhalts bereit.
3. Test: Wenn es sich bei dem Nicht-Text-Inhalt um einen Test oder eine Übung handelt, die nichtig wäre, wenn sie als Text dargestellt würde,
dann stellen Textalternativen zumindest eine deskriptive Identifizierung des Nicht-Text-Inhalts bereit.
4. Sensorisch: Wenn Nicht-Text-Inhalt hauptsächlich dafür gedacht ist, eine bestimmte Sinneserfahrung zu schaffen, dann stellen Textalternativen
zumindest eine deskriptive Identifizierung des Nicht-Text-Inhalts bereit.
5. Captcha: Wenn der Zweck des Nicht-Text-Inhalts der ist zu bestätigen, dass eine Person und nicht ein Computer auf den Inhalt zugreift, dann werden
Textalternativen bereitgestellt, die den Zweck des Nicht-Text-Inhalts identifizieren. Ausserdem werden alternative Formen von Captchas bereitgestellt, die
Ausgabeformen für verschiedene Arten der sensorischen Wahrnehmung nutzen, um verschiedenen Behinderungen Rechnung zu tragen.
6. Dekoration, Formatierung, unsichtbar: Wenn der Nicht-Text-Inhalt reine Dekoration ist, nur für visuelle Formatierung benutzt wird oder dem
Benutzer gar nicht präsentiert wird, dann wird der Inhalt so implementiert, dass er von assistierender Technik ignoriert werden kann.


1.2 Zeitbasierte Medien
1.2.1 Reine Audio- und Videoinhalte (Aufgezeichnet)(A)
Für Aufgezeichnete reine Audio-, Video-Medien gilt das Folgende, für die Audio- oder Videomedien sind eine Medienalternative in Text bereitzustellen 
1.2.2 Untertitel (Aufgezeichnet)(A)
Untertitel für aufgezeichnete Videos mit Audio müssen bereitgestellt werden.
1.2.3 Audiodeskription oder Medienalternative (Aufgezeichnet)(A)
Audiodeskription oder alternative Medien für aufgezeichnete Videos.
1.2.4 Untertitel (Live)(AA)
Untertitel für Live-Audio-Inhalte müssen in synchronisierten Medien bereitgestellt werden.
1.2.5 Audiodeskription (Aufgezeichnet)(AA)
Audiodeskription für aufgezeichnete Videos.
1.2.6 Gebärdensprache (Aufgezeichnet)(AAA)
Eine Übersetzung in die Gebärdensprache wird für alle aufgezeichneten Audioinhalten bereitgestellt.
1.2.7 Erweiterte Audiodeskription (Aufgezeichnet)(AAA)
Wenn Pausen im Vodergrund-Audio nicht ausreichen, um mithilfe von Audiobeschreibungen den Sinn des Videos zu vermitteln, wird für alle
vorab aufgezeichneten Videoinhalten in synchronisierten Medien eine erweiterte Audiobeschreibung bereitgestellt.
1.2.8 Medienalternative (Aufgezeichnet)(AAA)
Eine Alternative für zeitbasierte Medien wird für alle aufgezeichneten synchronisierten Medien und für alle aufgezeichneten
Nur-Video-Medien bereitgestellt.
1.2.9 Reiner Audioinhalt(Live)(AAA)
Es wird eine Alternative für zeitbasierte Medien bereitgestellt, die gleichwertige Informationen für
reine Live-Audioinhalte bietet.

1.3 Anpassbar
1.3.1 Info und Beziehungen (A)
Informationen, Struktur und Beziehungen, die über die Darstellung vermittelt werden, können durch Software bestimmt werden oder stehen in Textform zur Verfügung.
1.3.2 Bedeutungstragende Reihenfolge (A)
Die Reihenfolge der Inhalte muss sinnvoll und erkennbar sein.
1.3.3 Sensorische Eigenschaften(A)
Anweisungen dürfen sich nicht nur auf sensorische Merkmale stützen.
1.3.4 Bildschirmausrichtung (AA)
Die Anzeige und Bedienung von Inhalten ist nicht auf eine einzige Anzeigeausrichtung wie Hoch- oder Querformat beschränkt, es sei denn,
eine bestimmte Anzeigeausrichtung ist unbedinggt erforderlich.
1.3.5 Bestimmung des Eingabezwecks(AA)
Der Zweck jedes Eingabefelds zur Erfassung von Benutzerinformationen kann programmatisch bestimmt werden, wenn:
Das Eingabefeld einem im Abschnitt "Eingabezwecke für Benutzeroberflächen komponenten" genannten Zweck dient und der Inhalt
mithilfe von Technologien implementiert wird, die die Erkennung der erwarteten Bedeutung von Formulareingabedaten unterstützt.
1.3.6 Bestimmung des Zwecks(AAA)
In Inhalten, die mit Auszeichnungssprachen implementiert sind, kann der Zweck von Bestandteilen der Benutzerschnittstelle, Symbolen und
Regionen durch Software bestimmt werden.

1.4 Unterscheidbar
1.4.1 Benutzen von Farbe(A)
Farbe wird nicht als einziges visuelles Mittel benutzt, um Informationen zu vermitteln, eine Handlung zu kennzeichnen,
eine Reaktion zu veranlassen oder eine visuelles Element zu unterscheiden.
1.4.2 Audio-Steuerelement(A)
Wenn Audioinhalt automatisch für mehr als 3 Sekunden abgespielt wird, dann gibt es entweder einen Mechanismus, um die Wiedergabe zu pausieren
oder zu beenden, oder es gibt einen Mechanismus, um die Lautstärke unabhängig von der allgemeinen Systemlautstärke zu regeln.
1.4.3 Kontrast (Minimum)(AA)
Die visuelle Darstellung von Text und Bildern von Text hat ein Kontrastverhältnis von mindestens 4,5:1 mit folgenden Ausnahmen:
1. Grosser Text: Grosser Text und Bildern von grossem Text haben ein Kontrastverhältnis von mindestens 3:1 
2. Nebensächlich: Für Text oder Bilder eines Textes, die Teil eines Inaktiven Bestandteils der Benutzerschnittstelle, rein dekorativ,
für niemanden sichtbar oder Teil eines Bildes sind, welches signifikanten anderen visuellen Inhalt enthält, gibt es keine Kontrastanforderung.
3. Wortbildmarken: Text, der Teil eines Logos oder eines Markennamens ist, hat keine Kontrastanforderung. 
1.4.4 Textgrösse ändern (AA)
Mit Ausnahme von Untertiteln und Bildern eines Textes, kann Text ohne assistierende Technik um bis zu 200% geändert werden, ohne dass
dabei Inhalt oder Funktionalität verloren geht.
1.4.5 Bilder eines Textes(AA)
wenn die benutzten Techniken die visuelle Präsentation bewirken können, dann wird Text statt Bilder eines Textes dazu benutzt,
Informationen zu vermitteln mit den folgenden Ausnahmen:
1. Anpassbar: Das Bild eines Textes kann visuell an die Anforderungen des Benutzers angepasst werden.
2. Unentbehrlich: Eine bestimmte Präsentation von Text ist für die vermittelten Informationen unentbehrlich.
3. Wichtig: Wortbildmarken (Text, der Teil eines Logos oder Markennamen ist) werden als Unentbehrlich betrachtet.
1.4.6 Kontrast (Erhöht)(AAA)
Die visuelle Präsentation von Text und Bildern von Text hat ein Kontrastverhältnis von mindestens 7:1, mit folgenden Ausnahmen:
1. Grosser Text: Grosser Text und Bilder von grossem Text haben ein Kontrastverhältnis von mindestens 4,5:1
2. Nebensächlich: Für Text oder Bilder eines Textes, die Teil eines Inaktiven Bestandteils der Benutzerschnittstelle, rein dekorativ,
für niemanden sichtbar oder Teil eines Bildes sind, welches signifikanten anderen visuellen Inhalt enthält, gibt es keine Kontrastanforderung.
3. Wortbildmarken: Text, der Teil eines Logos oder eines Markennamens ist, hat keine Kontrastanforderung. 
1.4.7 Leiser oder kein Hintergrund-Audioinhalt(AAA)
Für aufgezeichneten, reinen Audioinhalt, der (1) hauptsächlich Sprache im Vordergrund enthält, (2) kein Audio-Captcha oder ein Audio-Logo ist und
(3) bei dem es sich nicht um eine Vokalisierung handelt, die hauptsächlich als musikalischer Ausdruck bestimmt ist, wie beispielsweise Singen
oder Rappen, gilt mindestens eines der Folgenden:
1. Kein Hintergrund: Der Audioinhalt enthält keine Hintergrundgeräusche.
2. Abschalten: Die Hintergrundgeräusche können abgeschaltet werden.
3. 20 dB: Die Hintergrundgeräusche sind Mindestens 20 Dezibel leiser als der Sprachinhalt im Vordergrund mit der Ausnahme von gelegentlichen
Geräuschen, die nur 1 oder 2 Sekunden andauern. Gemäss der Definition von Dezibel sind Hintergrundgeräusche, die diese Anforderung erfüllen,
ungefähr viermal so leise wie der Sprachinhalt im Vordergrund.
1.4.8 Visuelle Präsentation(AAA)
Für die visuelle Präsentation von Textblöcken gibt es einen Mechanismus, um das Folgende zu erreichen:
1. Vorder- und Hintergrundfarben können vom Benutzer ausgewählt werden.
2. Die Breite beträgt nicht mehr als 80 Zeichen oder Glyphen (40 wenn es sich um CJK handelt).
3. Text ist nicht im Blocksatz ausgerichtet (sowohl links- als auch rechtsbündig ausgerichtet).
4. Der Zeilenabstand (Durchschuss) ist mindestens 1,5-fach innerhalb von Paragraphen und der Paragraphenabstand ist mindestens
1,5-fach so gross wie der Zeilenabstand.
5. Die Textgrösse kann ohne assistierende Technik bis auf 200% skaliert werden und zwar so, dass der Leser nicht Horizontal scrollen muss,
um eine Textzeile in einem Bildschirmfüllenden Fenster zu lesen.
1.4.9 Bilder eines Textes(Keine Ausnahme)(AAA)
Bilder eines Textes werden nur rein Dekorativ benutzt oder dann, wenn eine bestimmte Präsentation von Text unentbehrlich für die zu
vermittelnde Information ist.
1.4.10 Umfluss(AA)
Inhalte können ohne Informations- oder Funktionsverlust dargestellt werden, ohne das dafür ein Scrollen in zwei Dimensionen erforderlich ist für:
1. Vertikal scrollenden Inhalt mit einer Breite, die 320 CSS-Pixeln entspricht.
2. Horizontal scrollenden Inhalt mit einer Höhe, die 256 CSS-Pixeln entspricht.
Eine Ausnahme bilden Teile des Inhalts, deren Verwendung oder Bedeutung ein zweidimensionales Layout erfordern.
1.4.11 Nicht-Text-Kontrast(AA)
Ein Kontrastverhältniss von mindestens 3:1 zu benachbarten Farben gilt für die visuelle Präsentation von:
1. Bestandteilen der Benutzerschnittstelle: Visuelle Informationen, die zur Identifizierung von Bestandteilen der Benutzerschnittstelle und Zuständen
benötigt werden, ausser bei inaktiven Bestandteilen oder wenn das Aussehen des Bestandteils durch den Benutzeragenten bestimmt und
nicht vom Autor geändert wird.
2. Grafische Objekte: Teile von Grafiken, die zum Verständnis des Inhalts erforderlich sind, es sei denn, eine bestimmte Präsentation
von Grafiken ist unentbehrlich für die zu vermittelnde Information.
1.4.12 Textabstand(AA)
Bei Inhalten, die mit Auszeichnungssprachen implementiert werden, die die folgenden Stileigenschaften für Text unterstützen, kommt es zu keinem
Verlust von Inhalt oder Funktionalität, wenn man sämtliche folgende Einstellungen vornimmt und keine anderen Stileigenschaft ändert:
1. Zeilenhöhe (Zeilenabstand) auf mindestens das 1,5-Fache der Schriftgrösse
2. Abstand nach Absätzen auf mindestens das 2-Fache der Schriftgrösse
3. Buchstabenabstand (Laufweite) auf mindestens das 0,12-Fache der Schriftgrösse
4. Wortabstand auf mindestens das 0,16-Fache der Schriftgrösse
5. Ausnahme: Menschliche Sprachen und Schriften, die eine oder mehrere dieser Texteigenschaften im geschriebenen Text nicht verwenden, können
dieses Erfolgskriterium erfüllen, indem sie nur die Eigenschaften verwenden, die für diese Kombination von Sprache und Schrift existieren.
1.4.13 Inhalt beim Überfahren mit dem Zeiger oder Tastaturfokus(Hover oder Focus)(AA)
Wenn durch das Überfahren mit dem Zeiger oder durch Tastaturfokus zusätzlicher Inhalt sichtbar wird, der anschliessend beim Entfernen des Zeigers
oder des Tastaturfokus wieder ausgeblendet wird, muss folgendes zutreffen:
1. Verwerfbar: Es gibt einen Mechanismus, um den zusätzlichen Inhalt zu verwerfen, ohne den Zeiger oder den Tastaturokus zu bewegen, es sei denn,
der zusätzliche Inhalt kommuniziert einen Eingabefehler oder verdeckt oder ersetzt andere Inhalte nicht.
2. Überfahrbar: Wenn zusätzlicher Inhalt durch Überfahren mit dem Zeiger ausgelösst werden kann, dann kann der Zeiger über den zusätzlichen
Inhalt bewegt werden, ohne dass der zusätzliche Inhalt verschwindet.
3. Beständig: Der zusätzliche Inhalt bleibt sichtbar, bis der Auslöser des Hover oder Fokus entfernt wird, der Benutzer ihn verwirft oder die
dazugehörige Information nicht mehr gültig ist.
4. Ausnahme: Die visuelle Darstellung des zusätzlichen Inhalts wird durch den Benutzagenten gesteuert und nicht durch den Autor verändert.



Prinzip 2: Bedienbar

2.1 Tastaturbedienbar
2.1.1 Tastatur(A)
Alle Funktionalitäten des Inhalts sind durch eine Tastaturschnittstelle bedienbar, ohne dass eine Bestimmte Zeiteinteilung für einzelne Tastenanschläge
erforderlich ist, ausser wenn die zugrunde liegende Funktion Eingaben verlangt, die vom Pfad der Bewegung des Benutzers und nicht nur von den Endpunkten
abhängig sind.
2.1.2 Keine Tastaturfalle(A)
Wenn der Tastaturfokus durch eine Tastaturschnittstelle auf einen Bestandteil der Seite bewegt werden kann, dann kan der Fokus von diesem Bestandteil
weg bewegt werden, indem man nur die Tastaturschnittstelle benutzt, wenn man dazu mehr als nicht durch Hilfstasten, modifizierte Pfeul- oder Tabulatortasten
oder andere übliche Ausstiegsmethoden benutzen muss, dann wird der Benutzer über die Methode zum Bewegen des Fokus informiert.
2.1.3 Tastatur (keine Ausnahme)(AAA)
Alle Funktionalitäten des Inhalts sind durch eine Tastaturschnittstelle bedienbar, ohne dass eine bestimmte Zeiteinteilung für einzelne
Tastenanschläge erforderlich ist.
2.1.4 Zeichentastenbefehle (A)
Wenn ein Tastaturkürzel im Inhalt nur mit Buchstaben (sowohl Gross- als auch Kleinbuchstaben), Satzzeichen, Zahlen oder Symbolen implementiert ist,
Dann ist mindestens eine der folgenden Bedienung erfüllt:
1. Abschaltbar: ein Mechanismus ist verfügbar, um den Befehl abzuschalten.
2. Neu belegbar: Ein Mechanismus ist verfügbar, um das Tastenkürzel so neu zu belegen, dass er eine oder mehrere nicht druckbare Tasten enthält
3. Nur bei Fokus aktiv: Das Tastenkürzel für einen Bestandteil der Benutzerschnittstelle ist nur aktiv, wenn dieser Bestandteil den Fokus hat.



2.2 Ausreichend Zeit
2.2.1 Timing Adjustable(A)
Zeitlimits können verlängert oder deaktiviert werden.
2.2.2 Pause, Stop, Hide(A)
Bewegte oder automatische Inhalte können pausiert, gestoppt oder ausgeblendet werden.
2.2.3 No Timing(AAA)
Inhalte enthalten keine Zeitlimits

2.3 Anfälle und körperliche Reaktionen
2.3.1 Three Flashes or Below Threshold(A)
Keine Inhalte, die Anfälle auslösen können (Blinkende Inhalte über Grenzwert/ Grenzwert= 3x Blinken pro Sekunde).
2.3.2 Three Flashes(AAA)
Strengere Begrenzung von blinkenden Inhalten

2.4 Navigierbar
2.4.1 Bypass Blocks(A)
Möglichkeit zur Umgehung von Inhaltsblöcken (z.B. Skip-Links).
2.4.2 Page Titled(A)
Seiten haben aussagekräftige Titel.
2.4.3 Focus Order(A)
Fokus-Reihenfolge muss sinnvoll sein.
2.4.4 Link Purpose (In Context)(A)
Linkzweck muss erkennbar sein.
2.4.5 Multiple Ways(AA)
Mehrere Navigationswege sind vorhanden.
2.4.6 Headings and Labels (AA)
Überschriften und Beschriftungen sind aussagekräftig.
2.4.7 Focus Visible(AA)
Tastaturfokus muss sichtbar sein.
2.4.8 Location (AAA)
Nutzer*innen bekommen Informationen zum Standort auf der Webseite.
2.4.9 Link Purpose (Link Only)(AAA)
Linkzweck ist alleine aus Linktext erkennbar.
2.4.10 Section Headings (AAA)
Abschnittsüberschriften werden zur Strukturierung verwendet.



Prinzip 3: Verständlichkeit

3.1 Lesbar
3.1.1 Language of Page(A)
Die Sprache der Seite ist festgelegt.
3.1.2 Language of Parts(AA)
Die Sprache einzelner Abschnitte ist identifizierbar.

3.2 Vorhersehbar
3.2.1 On Focus(A)
Fokuswechsel löst keine unerwarteten Änderungen aus.
3.2.2 On Input(AA)
Einstellungen ändern nicht automatisch den Kontext, ohne Hinweis.
3.2.3 Consistent Navigation(AA)
Navigation ist konsistent über Seiten hinweg.
3.2.4 Consistent Identification(AA)
Funktionale Elemente sind einheitlich gekennzeichnet.

3.3 Eingabehilfen
3.3.1 Error Identification(A)
Fehler bei Eingaben werden erkannt, gemeldet und dem/der Benutzer*in erklärt.
3.3.2 Labels or Instructions(A)
Beschriftungen oder Anleitungen sind vorhanden.
3.3.3 Error Suggestion(AA)
Fehlerkorrekturvorschläge werden gegeben.
3.3.4 Error Prevention (Legal, Financial, Data)(AA)
Fehlervermeidung bei wichtigen Eingaben(rechtlich, finanziell, etc.).
3.3.5 Help(AAA)
Hilfe beim Ausfüllen von Formularen wird angeboten.
3.3.6 Error Prevention(All)(AAA)
Mechanismen zur Fehlervermeidung bei allen Eingaben.



Prinzip 4: Robust

4.1 Kompatibel
4.1.1 Parsing(A)
Code ist sauber und gültig(z.B. gültige HTML-Tags).
4.1.2 Name, Role, Value(A)
UI-Komponenten haben programmierbare Namen, Rollen und Werte für assistive Technologien.

