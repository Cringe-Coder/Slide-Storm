# Cloud Computing

## Was ist Cloud Computing?

Bisher konnte sich für den Begriff Cloud Computing keine Definition als allgemeingültig durchsetzen. Es gibt unterschiedliche Definitionen, die sich zwar meist ähneln, aber im Detail variieren. Die Internationale Organizsation of Standardization (ISO) hat Cloud Computing in einer Norm definiert, auf welche sich dieses Dokument bezieht.

In der ISO Norm wird Cloud Computing wie folgt definiert (ISO/IEC 22123-1 Abschnitt 3.1.1):

**Cloud Computing: "Paradigma, einen netzwerkbasierten Zugang auf ein skalierbares und elastisches Reservoir gemeinsam nutzbarer physischer oder virtueller Ressourcen nach dem Selbstbedienungsprinzip und bedarfsgerechter Administration zu ermöglichen."**

Als Beispiele für **Ressourcen** werden "**Server**, **Betriebssysteme**, **Netzwerke**, **Software**, **Anwendungen** und **Speichergeräte**" genannt. "**Selbstbedienungsprinzip**" bezieht sich in diesem Kontext auf die **Bereitstellung von Ressourcen für Cloud-Dienste, die von Cloud-Kunden mit Hilfe automatisierter Mittel vorgenommen werden**.

Ein Cloud-Dienst (cloud service) ist eine im Rahmen von Cloud Computing angebotene Dienstleistung der Informationstechnik. Sie beinhaltet unter anderem Infrastruktur (z. B. Rechenleistung, Speicherplatz), Plattformen und Software (siehe auch Abschnitt "Welche verschiedenen Servicemodelle werden im Cloud Computing angeboten?").

Die ISO-Norm definiert folgende sechs Schlüsselmerkmale für Cloud Computing (ISO/IEC 22123-2 Abschnitt 5.2):

- Allgemeiner Netzwerkzugang (broad network access): Die Services sind mit Standard-Mechanismen über ein Netz verfügbar und nicht an einen bestimmten Client gebunden.  

- Messbare Dienste (measured service): Die Ressourcennutzung kann gemessen, überwacht und entsprechend bemessen werden. Sie kann den Cloud-Kunden zur Verfügung gestellt werden.  

- Mandantenfähigkeit (multi-tenancy): Die Zuteilung von physischen oder virtuellen Ressourcen erfolgt so, dass die Prozesse und Daten verschiedener Mandanten voneinander getrennt und füreinander unzugänglich sind.  

- Selbstbedienung auf Anforderung (on-demand self-service): Die Provisionierung der Ressourcen (z. B. Rechenleistung oder Speicher) läuft automatisch ohne manuelle Interaktion des Cloud-Anbieters ab.  

- Zeitgerechte Elastizität und Skalierbarkeit (rapid elasticity and scalability): Die Cloud-Dienste können schnell und elastisch zur Verfügung gestellt werden, in manchen Fällen auch automatisch. Aus Anwendersicht scheinen die Ressourcen daher unbegrenzt zu sein.  

- Ressourcenreservoirs (resource pooling): Die Ressourcen des Cloud-Anbieters liegen in einem Pool, aus dem Cloud-Anwender bedient werden (Multi-Tenant Modell). Dabei wissen die Anwender nicht, wo exakt sich die Ressourcen befinden. Sie können aber oft vertraglich den Speicherort, also z. B. Region, Land oder Rechenzentrum, festlegen.  

Cloud Computing unterliegt einem stetigen Wandel und es kann Cloud-Dienste geben, bei denen nicht jedes Merkmal vollständig zutrifft. Es sollte also davon abgesehen werden, die einzelnen Punkte zu dogmatisch zu betrachten.

## Was unterscheidet eine Public Cloud von einer Private Cloud?

Die ISO-Norm unterscheidet vier verschiedene **Cloud-Bereitstellungsmodelle** (**cloud deployment models**) (ISO/IEC 22123-2 Abschnitt 5.5):

- In einer **Private Cloud** wird die Cloud-Infrastruktur nur für eine Institution betrieben. Sie kann von der Institution selbst oder einem Dritten organisiert und geführt werden und kann dabei im Rechenzentrum der eigenen Institution oder einer fremden Institution stehen.

- Von einer **Public Cloud** wird gesprochen, wenn die Services von der Allgemeinheit oder einer großen Gruppe, wie beispielsweise einer ganzen Industriebranche, genutzt werden können und die Services von einem Anbieter zur Verfügung gestellt werden.

- In einer **Community Cloud** wird die Infrastruktur von mehreren Institutionen geteilt, die ähnliche Interessen haben. Eine solche Cloud kann von einer dieser Institutionen oder einem Dritten betrieben werden

- Werden mehrere Cloud-Infrastrukturen, die für sich selbst eigenständig sind, über standardisierte Schnittstellen gemeinsam genutzt, wird dies **Hybrid Cloud** genannt.

Die oben genannten Definitionen decken aber nicht alle Varianten von Cloud-Angeboten ab, was zu weiteren Definitionen wie "Virtual Private Cloud", etc. führt.

## Welche verschiedenen Servicemodelle werden im Cloud Computing angeboten?

Grundsätzlich können drei verschiedene Kategorien von Servicemodellen unterschieden werden:

- **Infrastructure as a Service** (**IaaS**)  
Bei IaaS werden IT-Ressourcen wie z. B. Rechenleistung, Datenspeicher oder Netze als Dienst angeboten. Ein Cloud-Kunde kauft diese virtualisierten und in hohem Maß standardisierten Services und baut darauf eigene Services zum internen oder externen Gebrauch auf. So kann ein Cloud-Kunde z. B. Rechenleistung, Arbeitsspeicher und Datenspeicher anmieten und darauf ein Betriebssystem mit Anwendungen seiner Wahl laufen lassen.

- **Platform as a Service** (**PaaS**)  
Ein PaaS-Provider stellt eine komplette Infrastruktur bereit und bietet dem Kunden auf der Plattform standardisierte Schnittstellen an, die von Diensten des Kunden genutzt werden. So kann die Plattform z. B. Mandantenfähigkeit, Skalierbarkeit, Zugriffskontrolle, Datenbankzugriffe, etc. als Service zur Verfügung stellen. Der Kunde hat keinen Zugriff auf die darunterliegenden Schichten (Betriebssystem, Hardware), er kann aber auf der Plattform eigene Anwendungen laufen lassen, für deren Entwicklung der CSP in der Regel eigene Werkzeuge anbietet.

- **Software as a Service** (**SaaS**)  
Sämtliche Angebote von Anwendungen, die den Kriterien des Cloud Computing entsprechen, fallen in diese Kategorie. Dem Angebotsspektrum sind hierbei keine Grenzen gesetzt. Als Beispiele seien Kontaktdatenmanagement, Finanzbuchhaltung, Textverarbeitung oder Kollaborationsanwendungen genannt.

Der Begriff "**as a Service**" wird noch für eine Vielzahl weiterer Angebote benutzt, wie z. B. für Security as a Service, BP as a Service (Business Process), Storage as a Service, so dass häufig auch von "**XaaS**" geredet wird, also "**irgendwas als Dienstleistung**“. Dabei lassen sich die meisten dieser Angebote zumindest grob einer der obigen Kategorien zuordnen.

Die Servicemodelle unterscheiden sich auch im Einfluss des Kunden auf die Sicherheit der angebotenen Dienste. Bei IaaS hat der Kunde die volle Kontrolle über das IT-System vom Betriebssystem aufwärts, da alles innerhalb seines Verantwortungsbereichs betrieben wird, bei PaaS hat er nur noch Kontrolle über seine Anwendungen, die auf der Plattform laufen, und bei SaaS übergibt er praktisch die ganze Kontrolle an den CSP.

## Quelle

https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Informationen-und-Empfehlungen/Empfehlungen-nach-Angriffszielen/Cloud-Computing/Grundlagen/grundlagen.html
