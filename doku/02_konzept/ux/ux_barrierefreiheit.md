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

**Prinzip 1: Wahrnehmbar**
Informationen und Bestandteile der Benutzerschnittstelle müssen den Benutzern so präsentiert werden, dass diese sie wahrnehmen können.
**1.1 Textalternativen**
Stellen Sie Textaltenativen für alle Nicht-Text-Inhalte zur Verfügung, so dass diese in andere vom Benutzer benötigte Formen geändert werden können,
wie zum Beispiel Grossschrift, Braille, Symbole oder einfachere Sprache.
**1.1.1 Non-text Content (A)**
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

**1.2 Zeitbasierte Medien**
Stellen Sie Alternativen für zeitbasierte Medien zur Verfügung.
**1.2.1 Reine Audio- und Videoinhalte (Aufgezeichnet)(A)**
Für Aufgezeichnete reine Audio-, Video-Medien gilt das Folgende, für die Audio- oder Videomedien sind eine Medienalternative in Text bereitzustellen 
**1.2.2 Untertitel (Aufgezeichnet)(A)**
Untertitel für aufgezeichnete Videos mit Audio müssen bereitgestellt werden.
**1.2.3 Audiodeskription oder Medienalternative (Aufgezeichnet)(A)**
Audiodeskription oder alternative Medien für aufgezeichnete Videos.
**1.2.4 Untertitel (Live)(AA)**
Untertitel für Live-Audio-Inhalte müssen in synchronisierten Medien bereitgestellt werden.
**1.2.5 Audiodeskription (Aufgezeichnet)(AA)**
Audiodeskription für aufgezeichnete Videos.
**1.2.6 Gebärdensprache (Aufgezeichnet)(AAA)**
Eine Übersetzung in die Gebärdensprache wird für alle aufgezeichneten Audioinhalten bereitgestellt.
**1.2.7 Erweiterte Audiodeskription (Aufgezeichnet)(AAA)**
Wenn Pausen im Vodergrund-Audio nicht ausreichen, um mithilfe von Audiobeschreibungen den Sinn des Videos zu vermitteln, wird für alle
vorab aufgezeichneten Videoinhalten in synchronisierten Medien eine erweiterte Audiobeschreibung bereitgestellt.
**1.2.8 Medienalternative (Aufgezeichnet)(AAA)**
Eine Alternative für zeitbasierte Medien wird für alle aufgezeichneten synchronisierten Medien und für alle aufgezeichneten
Nur-Video-Medien bereitgestellt.
**1.2.9 Reiner Audioinhalt(Live)(AAA)**
Es wird eine Alternative für zeitbasierte Medien bereitgestellt, die gleichwertige Informationen für
reine Live-Audioinhalte bietet.

**1.3 Anpassbar**
Erstellen sie Inhalte, die auf verschiedene Arten dargestellt werden können (z.B. einfacheres Layout), ohne dass Informationen oder Struktur verloren gehen.
**1.3.1 Info und Beziehungen (A)**
Informationen, Struktur und Beziehungen, die über die Darstellung vermittelt werden, können durch Software bestimmt werden oder stehen in Textform zur Verfügung.
**1.3.2 Bedeutungstragende Reihenfolge (A)**
Die Reihenfolge der Inhalte muss sinnvoll und erkennbar sein.
**1.3.3 Sensorische Eigenschaften(A)**
Anweisungen dürfen sich nicht nur auf sensorische Merkmale stützen.
**1.3.4 Bildschirmausrichtung (AA)**
Die Anzeige und Bedienung von Inhalten ist nicht auf eine einzige Anzeigeausrichtung wie Hoch- oder Querformat beschränkt, es sei denn,
eine bestimmte Anzeigeausrichtung ist unbedinggt erforderlich.
**1.3.5 Bestimmung des Eingabezwecks(AA)**
Der Zweck jedes Eingabefelds zur Erfassung von Benutzerinformationen kann programmatisch bestimmt werden, wenn:
Das Eingabefeld einem im Abschnitt "Eingabezwecke für Benutzeroberflächen komponenten" genannten Zweck dient und der Inhalt
mithilfe von Technologien implementiert wird, die die Erkennung der erwarteten Bedeutung von Formulareingabedaten unterstützt.
**1.3.6 Bestimmung des Zwecks(AAA)**
In Inhalten, die mit Auszeichnungssprachen implementiert sind, kann der Zweck von Bestandteilen der Benutzerschnittstelle, Symbolen und
Regionen durch Software bestimmt werden.

**1.4 Unterscheidbar**
Machen Sie es Benutzern leichter, Inhalt zu sehen und zu hören, einschliesslich der Trennung von Vorder- und Hintergrund
**1.4.1 Benutzen von Farbe(A)**
Farbe wird nicht als einziges visuelles Mittel benutzt, um Informationen zu vermitteln, eine Handlung zu kennzeichnen,
eine Reaktion zu veranlassen oder eine visuelles Element zu unterscheiden.
**1.4.2 Audio-Steuerelement(A)**
Wenn Audioinhalt automatisch für mehr als 3 Sekunden abgespielt wird, dann gibt es entweder einen Mechanismus, um die Wiedergabe zu pausieren
oder zu beenden, oder es gibt einen Mechanismus, um die Lautstärke unabhängig von der allgemeinen Systemlautstärke zu regeln.
**1.4.3 Kontrast (Minimum)(AA)**
Die visuelle Darstellung von Text und Bildern von Text hat ein Kontrastverhältnis von mindestens 4,5:1 mit folgenden Ausnahmen:
1. Grosser Text: Grosser Text und Bildern von grossem Text haben ein Kontrastverhältnis von mindestens 3:1 
2. Nebensächlich: Für Text oder Bilder eines Textes, die Teil eines Inaktiven Bestandteils der Benutzerschnittstelle, rein dekorativ,
für niemanden sichtbar oder Teil eines Bildes sind, welches signifikanten anderen visuellen Inhalt enthält, gibt es keine Kontrastanforderung.
3. Wortbildmarken: Text, der Teil eines Logos oder eines Markennamens ist, hat keine Kontrastanforderung. 
**1.4.4 Textgrösse ändern (AA)**
Mit Ausnahme von Untertiteln und Bildern eines Textes, kann Text ohne assistierende Technik um bis zu 200% geändert werden, ohne dass
dabei Inhalt oder Funktionalität verloren geht.
**1.4.5 Bilder eines Textes(AA)**
wenn die benutzten Techniken die visuelle Präsentation bewirken können, dann wird Text statt Bilder eines Textes dazu benutzt,
Informationen zu vermitteln mit den folgenden Ausnahmen:
1. Anpassbar: Das Bild eines Textes kann visuell an die Anforderungen des Benutzers angepasst werden.
2. Unentbehrlich: Eine bestimmte Präsentation von Text ist für die vermittelten Informationen unentbehrlich.
3. Wichtig: Wortbildmarken (Text, der Teil eines Logos oder Markennamen ist) werden als Unentbehrlich betrachtet.
**1.4.6 Kontrast (Erhöht)(AAA)**
Die visuelle Präsentation von Text und Bildern von Text hat ein Kontrastverhältnis von mindestens 7:1, mit folgenden Ausnahmen:
1. Grosser Text: Grosser Text und Bilder von grossem Text haben ein Kontrastverhältnis von mindestens 4,5:1
2. Nebensächlich: Für Text oder Bilder eines Textes, die Teil eines Inaktiven Bestandteils der Benutzerschnittstelle, rein dekorativ,
für niemanden sichtbar oder Teil eines Bildes sind, welches signifikanten anderen visuellen Inhalt enthält, gibt es keine Kontrastanforderung.
3. Wortbildmarken: Text, der Teil eines Logos oder eines Markennamens ist, hat keine Kontrastanforderung. 
**1.4.7 Leiser oder kein Hintergrund-Audioinhalt(AAA)**
Für aufgezeichneten, reinen Audioinhalt, der (1) hauptsächlich Sprache im Vordergrund enthält, (2) kein Audio-Captcha oder ein Audio-Logo ist und
(3) bei dem es sich nicht um eine Vokalisierung handelt, die hauptsächlich als musikalischer Ausdruck bestimmt ist, wie beispielsweise Singen
oder Rappen, gilt mindestens eines der Folgenden:
1. Kein Hintergrund: Der Audioinhalt enthält keine Hintergrundgeräusche.
2. Abschalten: Die Hintergrundgeräusche können abgeschaltet werden.
3. 20 dB: Die Hintergrundgeräusche sind Mindestens 20 Dezibel leiser als der Sprachinhalt im Vordergrund mit der Ausnahme von gelegentlichen
Geräuschen, die nur 1 oder 2 Sekunden andauern. Gemäss der Definition von Dezibel sind Hintergrundgeräusche, die diese Anforderung erfüllen,
ungefähr viermal so leise wie der Sprachinhalt im Vordergrund.
**1.4.8 Visuelle Präsentation(AAA)**
Für die visuelle Präsentation von Textblöcken gibt es einen Mechanismus, um das Folgende zu erreichen:
1. Vorder- und Hintergrundfarben können vom Benutzer ausgewählt werden.
2. Die Breite beträgt nicht mehr als 80 Zeichen oder Glyphen (40 wenn es sich um CJK handelt).
3. Text ist nicht im Blocksatz ausgerichtet (sowohl links- als auch rechtsbündig ausgerichtet).
4. Der Zeilenabstand (Durchschuss) ist mindestens 1,5-fach innerhalb von Paragraphen und der Paragraphenabstand ist mindestens
1,5-fach so gross wie der Zeilenabstand.
5. Die Textgrösse kann ohne assistierende Technik bis auf 200% skaliert werden und zwar so, dass der Leser nicht Horizontal scrollen muss,
um eine Textzeile in einem Bildschirmfüllenden Fenster zu lesen.
**1.4.9 Bilder eines Textes(Keine Ausnahme)(AAA)**
Bilder eines Textes werden nur rein Dekorativ benutzt oder dann, wenn eine bestimmte Präsentation von Text unentbehrlich für die zu
vermittelnde Information ist.
**1.4.10 Umfluss(AA)**
Inhalte können ohne Informations- oder Funktionsverlust dargestellt werden, ohne das dafür ein Scrollen in zwei Dimensionen erforderlich ist für:
1. Vertikal scrollenden Inhalt mit einer Breite, die 320 CSS-Pixeln entspricht.
2. Horizontal scrollenden Inhalt mit einer Höhe, die 256 CSS-Pixeln entspricht.
Eine Ausnahme bilden Teile des Inhalts, deren Verwendung oder Bedeutung ein zweidimensionales Layout erfordern.
**1.4.11 Nicht-Text-Kontrast(AA)**
Ein Kontrastverhältniss von mindestens 3:1 zu benachbarten Farben gilt für die visuelle Präsentation von:
1. Bestandteilen der Benutzerschnittstelle: Visuelle Informationen, die zur Identifizierung von Bestandteilen der Benutzerschnittstelle und Zuständen
benötigt werden, ausser bei inaktiven Bestandteilen oder wenn das Aussehen des Bestandteils durch den Benutzeragenten bestimmt und
nicht vom Autor geändert wird.
2. Grafische Objekte: Teile von Grafiken, die zum Verständnis des Inhalts erforderlich sind, es sei denn, eine bestimmte Präsentation
von Grafiken ist unentbehrlich für die zu vermittelnde Information.
**1.4.12 Textabstand(AA)**
Bei Inhalten, die mit Auszeichnungssprachen implementiert werden, die die folgenden Stileigenschaften für Text unterstützen, kommt es zu keinem
Verlust von Inhalt oder Funktionalität, wenn man sämtliche folgende Einstellungen vornimmt und keine anderen Stileigenschaft ändert:
1. Zeilenhöhe (Zeilenabstand) auf mindestens das 1,5-Fache der Schriftgrösse
2. Abstand nach Absätzen auf mindestens das 2-Fache der Schriftgrösse
3. Buchstabenabstand (Laufweite) auf mindestens das 0,12-Fache der Schriftgrösse
4. Wortabstand auf mindestens das 0,16-Fache der Schriftgrösse
5. Ausnahme: Menschliche Sprachen und Schriften, die eine oder mehrere dieser Texteigenschaften im geschriebenen Text nicht verwenden, können
dieses Erfolgskriterium erfüllen, indem sie nur die Eigenschaften verwenden, die für diese Kombination von Sprache und Schrift existieren.
**1.4.13 Inhalt beim Überfahren mit dem Zeiger oder Tastaturfokus(Hover oder Focus)(AA)**
Wenn durch das Überfahren mit dem Zeiger oder durch Tastaturfokus zusätzlicher Inhalt sichtbar wird, der anschliessend beim Entfernen des Zeigers
oder des Tastaturfokus wieder ausgeblendet wird, muss folgendes zutreffen:
1. Verwerfbar: Es gibt einen Mechanismus, um den zusätzlichen Inhalt zu verwerfen, ohne den Zeiger oder den Tastaturokus zu bewegen, es sei denn,
der zusätzliche Inhalt kommuniziert einen Eingabefehler oder verdeckt oder ersetzt andere Inhalte nicht.
2. Überfahrbar: Wenn zusätzlicher Inhalt durch Überfahren mit dem Zeiger ausgelösst werden kann, dann kann der Zeiger über den zusätzlichen
Inhalt bewegt werden, ohne dass der zusätzliche Inhalt verschwindet.
3. Beständig: Der zusätzliche Inhalt bleibt sichtbar, bis der Auslöser des Hover oder Fokus entfernt wird, der Benutzer ihn verwirft oder die
dazugehörige Information nicht mehr gültig ist.
4. Ausnahme: Die visuelle Darstellung des zusätzlichen Inhalts wird durch den Benutzagenten gesteuert und nicht durch den Autor verändert.



**Prinzip 2: Bedienbar**
Bestandteile der Benutzerschnittstelle und Navigation müssen bedienbar sein
**2.1 Tastaturbedienbar**
Sorgen Sie dafür, dass alle Funktionalitäten per Tastatur zugänglich sind.
**2.1.1 Tastatur(A)**
Alle Funktionalitäten des Inhalts sind durch eine Tastaturschnittstelle bedienbar, ohne dass eine Bestimmte Zeiteinteilung für einzelne Tastenanschläge
erforderlich ist, ausser wenn die zugrunde liegende Funktion Eingaben verlangt, die vom Pfad der Bewegung des Benutzers und nicht nur von den Endpunkten
abhängig sind.
**2.1.2 Keine Tastaturfalle(A)**
Wenn der Tastaturfokus durch eine Tastaturschnittstelle auf einen Bestandteil der Seite bewegt werden kann, dann kan der Fokus von diesem Bestandteil
weg bewegt werden, indem man nur die Tastaturschnittstelle benutzt, wenn man dazu mehr als nicht durch Hilfstasten, modifizierte Pfeul- oder Tabulatortasten
oder andere übliche Ausstiegsmethoden benutzen muss, dann wird der Benutzer über die Methode zum Bewegen des Fokus informiert.
**2.1.3 Tastatur (keine Ausnahme)(AAA)**
Alle Funktionalitäten des Inhalts sind durch eine Tastaturschnittstelle bedienbar, ohne dass eine bestimmte Zeiteinteilung für einzelne
Tastenanschläge erforderlich ist.
**2.1.4 Zeichentastenbefehle (A)**
Wenn ein Tastaturkürzel im Inhalt nur mit Buchstaben (sowohl Gross- als auch Kleinbuchstaben), Satzzeichen, Zahlen oder Symbolen implementiert ist,
Dann ist mindestens eine der folgenden Bedienung erfüllt:
1. Abschaltbar: ein Mechanismus ist verfügbar, um den Befehl abzuschalten.
2. Neu belegbar: Ein Mechanismus ist verfügbar, um das Tastenkürzel so neu zu belegen, dass er eine oder mehrere nicht druckbare Tasten enthält
3. Nur bei Fokus aktiv: Das Tastenkürzel für einen Bestandteil der Benutzerschnittstelle ist nur aktiv, wenn dieser Bestandteil den Fokus hat.

**2.2 Ausreichend Zeit**
Geben Sie den Benutzern ausreichend Zeit, Inhalte zu lesen und zu benutzen.
**2.2.1 Zeiteinteilung anpassbar(A)**
Für jede zeitliche Begrenzung, die vom Inhalt festgelegt wird, gilt mindestens eines der Folgenden:
1. Abschalten: Der Benutzer kann die zeitliche Begrenzung abschalten, bevor er darauf trifft oder
2. Anpassen: Der Benutzer darf die zeitliche Begrenzung anpassen, bevor er darauft5 trifft, und zwar so weitreichend, dass es sich um die mindestens
zehnfache Zeit der Standarteinstellung handelt oder
3. Ausweiten: Der Benutzer wird gewarnt, bevor die Zeit abläuft und bekommt mindestens 20 Sekunden Zeit, um die zeitliche Begrenzung mit einer einfachen
Handlung auszuweiten und der Benutzer darf die zeitliche Begrenzung mindestens 10 mal ausweiten oder
4. Echtzeit-Ausnahme: Die zeitliche Begrenzung ist ein erforderlicher Bestandteil eines Echtzeit-Ereignisses (z.B. einer Auktion) und es gibt
keine Alternative zur zeitlichen Begrenzung oder
5. Unentbehrliche Ausnahme: Die zeitliche Begrenzung ist unentbehrlich und eine Ausweitung dieser würde die Handlung ungültig machen oder
6. 20 Stunden-Ausnahme: Die zeitliche Begrenzung beträgt mehr als 20 Stunden.
**2.2.2 Pausieren, Beenden, Ausblenden(A)**
Für sich bewegende, blinkende, scrollende oder sich automatisch aktualisierende Informationen gelten alle folgenden Punkte:
1. Sich bewegend, blinkend, scrollend: Für alle sich bewegenden, blinkenden, oder scrollenden Informationen, die (1) automatisch beginnen, (2) länger als
5 Sekunden dauern und (3) paralle zu anderen Inhalten dargestellt werden, gibt es einen Mechanismus für den Benutzer, um diese zu pausieren, zu beenden oder
auszublenden ausser die Bewegung, das Blinken oder das Scrollen ist Teil einer Handlung, bei der es unentbehrlich ist und
2. Automatishc Aktualisierung: Für alle sich automatisch aktualisierenden Informationen, die (1) automatisch beginnen und (2) parallel mit anderen
Inhalten dargestellt werden, gibt es einen Mechanismus, damit der Benutzer die Aktualisierung pausieren, beenden oder ausblenden oder die Häufigkeit der
Aktualisierung kontrollieren kann, ausser die automatische Aktualisierung ist Teil einer Handlung, bei der sie unentbehrlich ist.
**2.2.3 Keine Zeiteinteilung(AAA)**
Die Zeiteinteilung ist kein unenbehrlicher Teil eines vom Inhalt dargestellten Ereignisses oder einer Handlung, ausser bei nicht-interaktiven
synchronisierten Medien und Echtzeit-Ereignissen.
**2.2.4 Unterbrechungen (AAA)**
Unterbrechungen können vom Benutzer aufgeschoben oder unterdrückt werden mit Ausnahme von Unterbrechungen, bei denen es sich um einen Notfall handelt.
**2.2.5 Erneute Authentifizierung (AAA)**
Wenn eine authentifizierte Sitzung abläuft, kann der Benutzer die Handlung nach der erneuten Authentifizierung ohne Datenverlust fortführen.
**2.2.6 Zeitüberschreitung (AAA)**
Benutzer werden vor der Dauer einer Benutzeraktivität gewarnt, die zu Datenverlust führen könnte, es sei denn, die Daten bleiben länger
als 20 Stunden erhalten, wenn der Benutzer keine Aktion durchführt.

**2.3 Anfälle und körperliche Reaktionen**
Gestalten Sie Inhalte nicht auf Arten, von denen bekannt ist, dass sie zu Anfällen oder physischen Reaktionen führen.
**2.3.1 Grenzwert von dreimaligen Blitzen oder weniger(A)**
Webseiten enthalten nichts, was öfter als dreimal in einem beliebigen, eine Sekunde dauernden Zeitraum blitzt, oder der Blitz ist unterhalb der
allgemeinen Grenzwerte zu Blitzen und roten Blitzen
Allgemeine Grenzwerte zu Blitzen und roten Blitzen:
Ein Blitz oder eine schnell wechselnde Sequenz von Bildern ist unterhalb des Grenzwertes, wenn eines der Folgenden zutrifft:
1. Es gibt nicht mehr als drei allgemeine Blitze und/oder nicht mehr als drei rote Blitze innerhalb von beliebigen Ein-Sekunden-Zeiträumen, oder
2. Der zusammengenommene Bereich von gleichzeitig auftretenden Blitzen belegt nicht mehr als eine Summe von .006 Steradianten innerhalb jedes
beliebigen 10 Grad visuellen Feldes auf dem Bildschirm (25% jedes beliebigen 10-Grad visuellen Feldes auf dem Bildschrirm) bei einer
typischen Betrachtungsentfernung.
Wobei:
1. Ein allgemeiner Blitz als ein Paar von entgegengesetzten Änderungen in relativer Luminanz von 10% oder mehr der maximalen relativen Luminanz
definiert wird, wobei die relative Luminanz des dunkleren Bildes unter 0.80 liegt, und wo ein Paar von entgegengesetzten Änderungen eine Zunahme
gefolgt von einer Abnahme ist oder eine Abnahme gefolgt von einer Zunahme.
2. Ein roter Blitz als jedes Paar von entgegengesetzten Übergängen, bei denen ein gesättigtes Rot beteiligt ist, definiert wird.
Ausnahme: Blitzen, das ein feines, ausgeglichenes Muster wie weisses Rauschen oder ein wechselndes Schachbrettmuster mit Quadraten ist, die auf der
Seite kleiner als 0.1 Grad, verstösst nicht gegen die Grenzwerte
**2.3.2 Three Flashes(AAA)**
Strengere Begrenzung von blinkenden Inhalten
**2.3.3 Animation durch Interaktion(AAA)**
Eine bewegte Animation, die von einer Interaktion ausgelöst wird, kann deaktiviert werden, es sei denn die Animation ist unentbehrlich für die
Funktionalität oder die vermittelte Information.

**2.4 Navigierbar**
Stellen Sie Mittel zur Verfügung, um Benutzer dabei zu unterstützen zu navigieren, Inhalte zu finden und zu bestimmen, wo sie sich befinden
**2.4.1 Blöcke umgehen(A)**
Es gibt einen Mechanismus, um Inhaltsblöcke zu umgehen, die auf verschiedenen Webseiten wiederholt werden.
**2.4.2 Seite mit Titel versehen(A)**
Webseiten haben einen Titel, der Thema oder Zweck beschreibt.
**2.4.3 Fokus-Reihenfolge(A)**
Wenn eine Webseite der Reihe nach navigiert werden kann und die Reihenfolge der Navigation die Bedeutung oder Bedienung beeinflusst, erhalten fokussierbare
Komponenten den Fokus in einer Reihenfolge, der Bedeutung und Bedienbarkeit aufrecht erhält.
**2.4.4 Linkzweck (Im Kontext)(A)**
Der Zweck jedes Links kann durch den Linktext allein oder durch den Linktext zusammen mit seinem durch Software bestimmten Link-Kontext bestimmt werden
ausser in Fällen, in denen der Zweck des Links mehrdeutig für Benutzer im Allgemeinen wäre.
**2.4.5 Verschiedene Methoden(AA)**
Es gibt mehr als eine Methode, um eine Webseite innerhalb eines Satzes von Webseiten zu finden, ausser die Webseite ist das Ergebniss oder ein
Schritt innerhalb eines Prozesses.
**2.4.6 Überschriften und Beschriftungen (Labels)(AA)**
Überschriften und Labels beschreiben ein Thema oder einen Zweck.
**2.4.7 Fokus sichtbar(AA)**
Jede durch Tastatur bedienbare Benutzerschnittstelle hat einen Bedienmodus, bei dem der Tastaturfokus sichtbar ist.
**2.4.8 Position(AAA)**
Es gibt Informationen zu der Position des Benutzers innerhalb eines Satzes von Webseiten.
**2.4.9 Linkzweck(reiner Link)(AAA)**
Es gibt einen Mechanismus, um den Zweck jedes Links durch den Linktext allein zu erkennen, ausser der Linkzweck wäre mehrdeutig für Benutzer im Allgemeinen.
**2.4.10 Abschnittsüberschriften(AAA)**
Abschnittsüberschriften werden genutzt, um den Inhalt zu gliedern.

**2.5 Eingabemodalitäten**
Erleichtern Sie Benutzern die Bedienung von Funktionen durch andere Eingabearten als die Tastatur
**2.5.1 Zeigergesten(A)**
Alle Funktionalitäten, die Mehrpunkt- oder Pfadbasierte Gesten zur Bedienung verwenden, können mit einem einzelnen Zeiger ohne pfadbasierte Geste
bedient werden, es sei denn, eine Mehrpunkt- oder pfadbasierte Geste ist unentbehrlich.
**2.5.2 Zeigeraufhebung (A)**
Für eine Funktionalität, die mit einem einzelnen Zeiger bedient werden kann, ist mindestens eine der folgenden Bedingungen erfüllt:
1. Kein Down-Event: Das Down-Event des Zeigers wird nicht zur Ausführung eines Teils der Funktion verwendet.
2. Abbrechen oder rückgängig machen: Die Funktion wird mit dem Up-Event abgeschlossen, und es gibt einen Mechanismus, um die Funktion vor dem Abschluss
abzubrechen oder nach dem Abschluss rückgängig zu machen.
3. Rückgängig bei Up-Event (Up Reversal): Das Up-Event macht jedes Ergebnis des vorangegangenen Down-Events rückgängig.
4. Unentbehrlich: Das Abschliessen der Funktion beim Down-Event ist unentbehrlich.
**2.5.3 Beschreibung (Label) im Namen(A)**
Bei BEstandteilen der Benutzerschnittstelle mit Beschriftungen(Labels), die Text oder Bilder eines Textes enthalten, enthält der Name den Text,
der visuell angezeigt wird.
**2.5.4 Auslösen durch Bewegung(A)**
Funktionalitäten, die durch Bewegung von Geräten oder durch Bewegung von Benutzern bedient werden können, können auch durch Bestandteile der
Benutzerschnittstelle bedient werden, und die Reaktion auf die Bewegung kann deaktiviert werden, um ein versehentliches Auslösen zu verhindern.
Dabei gelten folgende Ausnahmen:
1. Unterstützte Schnittstelle: Die Bewegung wird verwendet, um Funktionen über eine Barrierefreiheit unterstützende Schnittstelle zu bedienen
2. Unentbehrlich: Die Bewegung ist unentbehrlich für die Funktion, und die Aktivität würde dadurch ungültig werden.
**2.5.5 Zielgrösse(AAA)**
Die Grösse des Ziels für Zeigereingaben beträgt mindestens 44 mal 44 CSS-Pixel. dabei gelten folgende Ausnahmen:
1. Äquivalent: Das Ziel ist über einen äquivalenten Link oder ein Steuerelement auf derselben Seite verfügbar, das mindesten 44x44 CSS-Pixel gross ist.
2. Inline: Das Ziel befindet sich in einem Satz oder Textblock.
3. Steuerung durch den Benutzeragenten: Die Grösse des Ziels wird vom Benutzeragenten bestimmt und vom Autor nicht verändert.
4. Unentbehrlich: Eine bestimmte Darstellung des Ziels ist unentbehrlich für die zu vermittelnde Information.
**2.5.6 Gleichzeitig verfügbare Eingabemechanismen(AAA)**
Webinhalte schränken die Nutzung der auf einer Plattform verfügbaren Eingabemodalitäten nicht ein, es sei denn, die Einschränkung ist unentbehrlich,
oder erforderlich, um die Sicherheit der Inhalte zu gewährleisten oder um Benutzereinstellungen zu berücksichtigen.



**Prinzip 3: Verständlich**
Informationen und Bedienung der Benutzerschnittstelle müssen verständlich sein.
**3.1 Lesbar**
Machen SIe Inhalt lesbar und verständlich.
**3.1.1 Sprache der Seite(A)**
Die voreingestellte menschliche Sprache jeder Webseite kann durch Software bestimmt werden.
**3.1.2 Sprache von Teilen(AA)**
Die menschliche Sprache jedes Abschnitts oder jedes Satzes im Inhalt kann durch Software bestimmt werden ausser bei Eigennamen, technischen Fachbegriffen, 
Wörtern einer unklaren Sprache und Wörtern oder Wendungen, die Teil des Jargons des direkt umliegenden Textes geworden sind.
**3.1.3 Ungewöhnliche Wörter(AAA)**
Es gibt einen Mechanismus, um spezielle Definitionen von Wörtern oder Wendungen zu erkennen, die auf ungewöhnliche oder eingeschränkte Weise benutzt werden,
Idiome und Jargon eingeschlossen.
**3.1.4 Abkürzungen (AAA)**
Es gibt einen Mechanismus, um die ausgeschriebene Form oder Bedeutung von Abkürzungen zu erkennen.
**3.1.5 Leseniveau(AAA)**
Wenn der Text nach der Entfernung von Eigennamen und Titeln Lesefähigkeiten voraussetzt, die über das Niveau der niedrigen, sekundären Schulbildung
hinausgehen, dann gibt es ergänzenden Inhalt oder eine Version, die keine über die niedrige, sekundäre Schulbildung 
hinausgehenden Lesefähigkeiten verlangt.
**3.1.6 Aussprache(AAA)**
Es gibt einen Mechanismus, um die bestimmte Aussprache von Wörtern zu erkennen, wenn die Bedeutung der Wörter - im Zusammenhang - mehrdeutig ist,
wenn man die Aussprache nicht kennt. (z.B. jemanden "umfahren".)

**3.2 Vorhersehbar**
Sorgen Sie dafür, dass Webseiten vorhersehrbar aussehen und funktionieren.
**3.2.1 Bei Fokus(A)**
Wenn irgendein Bestandteil der Benutzerschnittstelle den Fokus erhält, dann löst dies nicht eine Änderung des Kontextes aus.
**3.2.2 Bei Eingabe(AA)**
Die Änderung der Einstellung irgendeines Bestandteils der Benutzerschnittstelle führt nicht automatisch zur Änderung des Kontextes,
ausser der Benutzer wurde vor Benutzung des Bestandteils auf das Verhalten hingewiesen
**3.2.3 Konsistente Navigation(AA)**
Navigationsmechanismen, die auf mehreren Webseiten innerhalb eines Satzes von Webseiten wiederholt werden, treten jedes Mal, wenn sie wiederholt werden,
in der gleichen relativen Reihenfolge auf, ausser eine Änderung wird durch den Benutzer ausgelöst.
**3.2.4 Konsistente Erkennung(AA)**
Bestandteile mit der gleichen Funktionalität innerhalb eines Satzes von Webseiten werden konsistent erkannt.
**3.2.5 Änderung auf Anfrage(AAA)**
Änderung des Kontextes werden nur durch Benutzeranfrage ausgelöst oder es gibt einen Mechanismus, um solche Änderungen abzuschalten.

**3.3 Hilfestellung bei der Eingabe**
Helfen Sie den Benutzern dabei, Fehler zu vermeiden und zu korrigieren.
**3.3.1 Fehlererkennung(A)**
Wenn ein Eingabefehler automatisch erkannt wird, dann wird das fehlerhafte Element identifiziert und der Fehler wird dem Benutzer in Textform beschrieben.
**3.3.2 Beschriftung (Labels) oder Anweisungen(A)**
Wenn der Inhalt eine Eingabe durch den Benutzer verlangt werden Beschriftungen(Labels) oder Anweisungen bereitgestellt.
**3.3.3 Fehlerempfehlung(AA)**
Wenn ein Eingabefehler automatisch erkannt wird und Korrekturempfehlungen bekannt sind, dann werden diese Empfehlungen dem Benutzer bereitgestellt, ausser
dies würde die Sicherheit oder den Zweck des Inhalts gefährden.
**3.3.4 Fehlervermeidung(rechtliche, finanzielle, Daten)(AA)**
Für Webseiten, die eine für den Benutzer auftretende rechtliche Verpflichtung oder finanzielle Transaktion zur Folge haben, die Benutzer-gesteuerte
Daten in Datenspeicherungssystemen ändern oder löschen oder die Testantworten des Benutzers abschicken, gilt mindestens eines der Folgenden:
1. Reversibel: Versendete Daten sind reversibel.
2. Geprüft: Vom Benutzer eingegebene Daten werden auf Eingabefehler überprüft und der Benutzer erhält die Gelegenheit, diese zu korrigieren.
3. Bestätigt: Es gibt einen Mechanismus, um Informationen zu überprüfen, zu bestätigen und zu korrigieren, bevor sie endgültig abgesendet werden.
**3.3.5 Hilfe(AAA)**
Es gibt eine kontextsensitive Hilfe
**3.3.6 Fehlervermeidung(Alle)(AAA)**
Für Webseiten, die verlangen, dass der Benutzer Informationen absendet, gilt mindestens eines der Folgenden:
1. Reversibel: Versendete Daten sind reversibel.
2. Geprüft: Vom Benutzer eingegebene Daten werden auf Eingabefehler überprüft und der Benutzer erhält die Gelegenheit, diese zu korrigieren.
3. Bestätigt: Es gibt einen Mechanismus, um Informationen zu überprüfen, zu bestätigen und zu korrigieren, bevor sie endgültig abgesendet werden.



**Prinzip 4: Robust**
Inhalte müssen robust genug sein, damit sie von einer grossen Auswahl an Benutzeragenten einschliesslich assistierender Techniken interpretiert werden können.
**4.1 Kompatibel**
Maximieren Sie die Kompatibilität mit aktuellen und zukünftigen Benutzeragenten, einschliesslich assistierender Techniken.
**4.1.1 Syntaxanalyse(A)**
Bei Inhalt, der durch die Benutzung von Auszeichnungssprache implementiert wurde, haben Elemente komplette Start- und End-Tags, werden Elemente
entsprechend ihrer Spezifikation verschachtelt, enthalten Elemente keine doppelten Attribute und alle IDs sind einzigartig, ausser wenn die
Spezifikationen diese Eigenschaften erlauben.
**4.1.2 Name, Rolle, Wert(A)**
Für alle Bestandteile der Benutzerschnittstelle (einschliesslich, aber nicht beschränkt auf: Formularelemente, Links und durch Skripte generierte Komponenten)
können Name und Rolle durch Software bestimmt werden, Zustände, Eigenschaften und Werte, die vom Benutzer festgelegt werden können, können durch Software
festgelegt sein, und die Benachrichtigung über Änderungen an diesen Elementen steht den Benutzeragenten zur Verfügung, einschliesslich assistierender Techniken.
**4.1.3 Statusmeldungen(AA)**
In Inhalten, die mit Auszeichnungssprachen implementiert sind, können Statusmeldungen mittels Rollen oder Eigenschaften durch Software bestimmt werden,
so dass sie dem Benutzer von assistierenden Techniken präsentiert werden können, ohne Fokus zu erhalten.
