# Virtualisierung

## Was ist Virtualisierung?

Virtualisierung ist ein Prozess, der eine effizientere Nutzung der physischen Computerhardware ermöglicht und die Grundlage des Cloud Computings bildet.

Virtualisierung verwendet Software, um eine Abstraktionsschicht über Computerhardware zu erstellen, die es ermöglicht, die Hardwareelemente eines einzelnen Computers – Prozessoren, Arbeitsspeicher, Speicher und mehr – in mehrere virtuelle Computer zu unterteilen, die allgemein als virtuelle Maschinen (VMs) bezeichnet werden. Jede VM führt ihr eigenes Betriebssystem aus und verhält sich wie ein unabhängiger Computer, obwohl sie nur auf einem Teil der eigentlichen zugrunde liegenden Computerhardware ausgeführt wird.

Wie Sie sich vorstellen können, ermöglicht die Virtualisierung eine effizientere Nutzung der Computer-Hardware und eine höhere Rentabilität der Hardwareinvestitionen eines Unternehmens.

Virtualisierung ist heute eine Standardpraxis in der IT-Architektur von Unternehmen. Es ist auch die Technologie, die die Wirtschaftlichkeit des Cloud Computings vorantreibt. Virtualisierung ermöglicht es Cloud-Anbietern, Benutzer mit ihrer vorhandenen physischen Computerhardware zu bedienen. Sie ermöglicht Cloud-Benutzern, nur die Computing-Ressourcen zu erwerben, die sie benötigen, wenn sie sie benötigen, und diese Ressourcen kostengünstig zu skalieren, wenn ihre Workloads wachsen.

## Vorteile der Virtualisierung

Virtualisierung bringt Rechenzentrumsbetreibern und Service-Providern mehrere Vorteile:

- Ressourceneffizienz: Vor der Virtualisierung benötigte jeder Anwendungsserver eine eigene physische CPU – die IT-Mitarbeiter mussten für jede Anwendung, die sie ausführen wollten, einen eigenen Server kaufen und konfigurieren. (IT bevorzugt eine Anwendung und ein Betriebssystem pro Computer aus Gründen der Reliabilität.) Es war ausnahmslos jeder physische Server zu wenig genutzt. Im Gegensatz dazu können Sie bei der Servervirtualisierung mehrere Anwendungen – jede auf einer eigenen VM mit eigenem Betriebssystem – auf einem einzigen physischen Computer (typischerweise einem x86-Server) ausführen, ohne dass dies zu Lasten der Zuverlässigkeit geht. Dies ermöglicht eine maximale Ausnutzung der Rechenkapazität der physischen Hardware.  
- Einfacheres Management: Physische Computer durch softwaredefinierte VMs zu ersetzen macht es einfacher, in Software geschriebene Richtlinien zu verwenden und zu verwalten. Dadurch erhalten Sie die Möglichkeit, automatisierte IT-Service-Management-Workflows zu erstellen. Zum Beispiel ermöglichen automatisierte Bereitstellungs- und Konfigurationstools den Administratoren, Sammlungen von virtuellen Maschinen und Anwendungen als Services in Softwarevorlagen zu definieren. Dies bedeutet, dass sie die Installation der Services wiederholt und durchgängig ohne umständliche, zeitintensive und fehlerträchtige manuelle Installation vornehmen können. Administratoren können Sicherheitsrichtlinien für die Virtualisierung verwenden, um bestimmte Sicherheitskonfigurationen auf der Basis der Rolle der virtuellen Maschine festzulegen. Richtlinien können sogar die Ressourceneffizienz erhöhen, indem sie ungenutzte virtuelle Maschinen stilllegen, um Platz und Rechenleistung einzusparen.  
- Minimale Ausfallzeit: Abstürze von Betriebssystemen und Anwendungen verursachen Ausfallzeiten und unterbrechen die Benutzerproduktivität. Hier können Administratoren mehrere redundante virtuelle Maschinen nebeneinander betreiben und bei Problemen einen Failover zwischen ihnen durchführen. Das Ausführen mehrerer redundanter physischer Server ist teurer.  
- Schnellere Einrichtung: Hardware für jede Anwendung zu kaufen, zu installieren und zu konfigurieren ist zeitintensiv. Sofern die Hardware bereits vorhanden ist, ist die Bereitstellung virtueller Maschinen zur Ausführung all Ihrer Anwendungen deutlich schneller. Sie können sie sogar automatisieren, indem sie Managementsoftware verwenden und in bestehende Workflows einbauen.

## Virtuelle Maschinen (VMs)

Virtuelle Maschinen (VMs) sind virtuelle Umgebungen, die eine physische Berechnung in Softwareform simulieren. Sie bestehen normalerweise aus mehreren Dateien, die die Konfiguration der VM, den Speicher für die virtuelle Festplatte und einige Snapshots der VM enthalten, die ihren Status zu einem bestimmten Zeitpunkt beibehalten.

## Hypervisoren

Ein Hypervisor ist die Softwareschicht, die VMs koordiniert. Er dient als Schnittstelle zwischen der VM und der zugrunde liegenden physischen Hardware, wobei sichergestellt wird, dass jede VM Zugriff auf die physischen Ressourcen hat, die sie benötigt. Außerdem wird sichergestellt, dass sich die VMs nicht gegenseitig stören, indem sie den Speicherplatz oder die Rechenzyklen des jeweils anderen beeinträchtigen.

Es gibt zwei Arten von Hypervisoren:

- Typ-1- oder „Bare-Metal“-Hypervisoren interagieren mit den zugrunde liegenden physischen Ressourcen und ersetzen das komplette traditionelle Betriebssystem. Sie treten am häufigsten in virtuellen Serverszenarien auf.  
- Typ-2-Hypervisoren laufen als Anwendung auf einem bestehenden Betriebssystem. Sie werden meist auf Endgeräten eingesetzt, um alternative Betriebssysteme auszuführen. Da sie das Host-Betriebssystem nutzen müssen, um auf die zugrunde liegenden Hardwareressourcen zuzugreifen und diese zu koordinieren, verursachen sie Leistungseinbußen.  

## Cloud-Virtualisierung

Wie oben erwähnt, hängt das Cloud-Computing-Modell von der Virtualisierung ab. Durch die Virtualisierung von Servern, Speicher und anderen physischen Rechenzentrumsressourcen können Cloud-Computing-Anbieter ihren Kunden eine Reihe von Diensten anbieten, darunter die folgenden: 

- Infrastructure as a Service (IaaS): Virtualisierte Server, Speicher und Netzressourcen, die Sie auf der Grundlage ihrer Anforderungen konfigurieren können.  
- Platform as a Service (PaaS): Virtualisierte Entwicklungstools, Datenbanken und andere cloudbasierte Services, mit denen Sie Ihre eigenen cloudbasierten Anwendungen und Lösungen erstellen können.  
- Software as a Service (SaaS): Software-Anwendungen, die Sie in der Cloud verwenden. SaaS ist der cloudbasierte Service, der am meisten von der Hardware abstrahiert.

## Virtualisierung vs. Containerisierung

Bei der Servervirtualisierung wird ein kompletter Computer in Hardware nachgebildet, auf dem dann ein komplettes Betriebssystem läuft. Unter dem Betriebssystem wird eine Anwendung ausgeführt. Das ist effizienter als gar keine Virtualisierung, aber es dupliziert immer noch unnötigen Code und Dienste für jede Anwendung, die Sie ausführen möchten.

Container nutzen eine alternative Methode. Sie nutzen gemeinsam einen zugrunde liegenden Betriebssystemkernel und führen nur die Anwendung und die Komponenten aus, von denen sie abhängig ist (z. B. Softwarebibliotheken und Umgebungsvariablen). Dies macht Container kleiner und ihre Bereitstellung schneller möglich.

## Quelle

https://www.ibm.com/de-de/topics/virtualization