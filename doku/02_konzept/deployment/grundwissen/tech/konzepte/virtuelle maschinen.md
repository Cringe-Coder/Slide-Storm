# Virtuelle Maschinen

## Was ist eine virtuelle Maschine?

Eine Virtuelle Maschine (VM) ist eine virtuelle Repräsentation oder Emulation eines physischen Computers, die Software anstelle von Hardware verwendet, um Programme auszuführen und Anwendungen bereitzustellen.

Durch die Nutzung der Ressourcen einer einzelnen physischen Maschine, wie z. B. Speicher, CPU, Netzwerkschnittstelle und Speicher, ermöglichen VMs Unternehmen, mehrere Maschinen mit unterschiedlichen Betriebssystemen auf einem einzigen Gerät virtuell auszuführen.

VMs werden in der Regel als Gäste bezeichnet, wobei ein oder mehrere „Gast”-Maschinen auf einem physischen Computer, der sogenannten „Host”-Maschine, ausgeführt werden. Die VM-Technologie umfasst Virtual Servers, virtuelle Serverinstanzen (VSI) und virtuelle private Server (VPS).

## Wie funktionieren Virtuelle Maschinen?

Virtualisierung basiert auf Hypervisor-Technologie. Diese Software-Ebene, die auf einem physischen Computer oder Server (auch als Bare Metal Server bezeichnet) platziert ist, ermöglicht es dem physischen Computer, sein Betriebssystem und seine Anwendungen von seiner Hardware zu trennen. Diese virtuellen Maschinen können ihre Betriebssysteme und Anwendungen unabhängig voneinander ausführen und gleichzeitig die ursprünglichen Ressourcen (Speicher, RAM usw.) vom Server, den der Hypervisor verwaltet, freigeben. Im Wesentlichen fungiert der Hypervisor wie ein Verkehrspolizist, der den virtuellen Maschinen Ressourcen zuweist und sicherstellt, dass sie sich nicht gegenseitig stören.

Es gibt zwei Haupttypen von Hypervisors:

- Hypervisoren vom Typ 1 laufen direkt auf der physischen Hardware (in der Regel einem Server) und ersetzen das Betriebssystem. Normalerweise verwenden Sie ein separates Softwareprodukt, um VMs auf dem Hypervisor zu erstellen und zu bearbeiten. Bei einigen Management-Tools, wie vSphere von VMware, können Sie ein Gastbetriebssystem auswählen, das in der VM installiert werden soll. Sie können eine VM als Vorlage für andere verwenden und sie duplizieren, um neue zu erstellen. Je nach Bedarf können Sie mehrere VM-Vorlagen für verschiedene Zwecke erstellen, z. B. für Softwaretests, Produktionsdatenbanken oder Entwicklungsumgebungen. Eine Kernel-basierte Virtual Machine (KV) ist ein Beispiel für einen Hypervisor vom Typ I.  
- Hypervisoren vom Typ 2 werden als Anwendung innerhalb eines Host-Betriebssystems ausgeführt und zielen in der Regel auf Einzelbenutzer-Desktop- oder -Notebook-Plattformen ab. Bei einem Hypervisor vom Typ 2 erstellen Sie manuell eine VM und installieren ein Gastbetriebssystem darin. Sie können den Hypervisor verwenden, um Ihrer VM physische Ressourcen zuzuweisen und die Anzahl der Prozessorkerne und des Arbeitsspeichers, die sie verwenden kann, manuell festzulegen. Je nach den Kapazitäten des Hypervisors können Sie Optionen wie 3D-Beschleunigung für Grafiken einstellen. Zu den Hypervisoren vom Typ 2 gehören VMware Workstation und Oracle VirtualBox.

### Virtuelle Systemmaschinen vs. virtuelle Prozessmaschinen

Neben der Klassifizierung nach Hypervisor-Management lassen sich virtuelle Maschinen in zwei Hauptkategorien einteilen: virtuelle Systemmaschinen (auch Vollvirtualisierungsmaschinen genannt) und virtuelle Prozessmaschinen.

System-VMs ermöglichen die gemeinsame Nutzung der zugrunde liegenden physischen Maschinenressourcen durch verschiedene Virtual Machines, die jeweils ihr eigenes Betriebssystem ausführen. Im Gegensatz dazu führen virtuelle Prozessmaschinen (auch als virtuelle Anwendungsmaschinen bezeichnet) eine Anwendung innerhalb eines Betriebssystems aus und unterstützen einen einzelnen Prozess. Java Virtual Machines, auf denen in Java kompilierte Programme ausgeführt werden, sind Beispiele für Prozess-VMs.

## Vorteile von Virtuellen Maschinen

VMs bieten zahlreiche Vorteile gegenüber herkömmlicher physischer Hardware.

- Ressourcenauslastung und verbesserter ROI  
Da mehrere VMs auf einem einzigen physischen Computer ausgeführt werden, müssen Kunden nicht jedes Mal einen neuen Server kaufen, wenn sie ein anderes Betriebssystem ausführen möchten. So können sie mehr Rendite aus jeder Hardware, die sie bereits besitzen, herausholen und die IT-Kosten in Bezug auf Kapital- und Betriebsausgaben erheblich senken.  
- Agilität und Geschwindigkeit  
Da VMs softwarebasiert sind, lassen sich neue VMs einfach einrichten, sodass eine schnellere Skalierung möglich ist, um neuen Workload-Anforderung gerecht zu werden, im Vergleich zur Bereitstellung neuer hardwarebasierter Umgebungen.  
- Portabilität  
Unternehmen können VMs nach Bedarf zwischen den physischen Computern in einem Netzwerk verschieben. Diese Funktion ermöglicht es, Workloads auf Server mit freier Rechenleistung zu verteilen. VMs können sogar zwischen lokalen und Cloud-Umgebungen verschoben werden, was sie für Hybrid Cloud- Szenarien nützlich macht, bei denen Sie Rechenressourcen zwischen Ihrem Rechenzentrum und einem Cloud-Dienstanbieter gemeinsam nutzen.  
- Flexibilität  
Die Erstellung einer VM ist schneller und einfacher als die Installation eines Betriebssystems auf einem physischen Server, da Sie eine VM mit dem bereits installierten Betriebssystem klonen können. Entwickler und Softwaretester können bei Bedarf neue Umgebungen erstellen, um neu auftretende Aufgaben zu bewältigen.  
- Sicherheit  
VMs verbessern die Sicherheit auf verschiedene Weise im Vergleich zu Betriebssystemen, die direkt auf der Hardware ausgeführt werden. Mit einem externen Programm können Sie eine VM-Datei auf schädliche Software scannen. Sie können jederzeit einen Snapshot der VM erstellen und sie in diesem Zustand wiederherstellen, wenn sie mit Malware infiziert wird, und so die VM quasi in der Zeit zurückdrehen. Die schnelle und einfache Erstellung von VMs ermöglicht es auch, eine kompromittierte VM schnell zu löschen und neu zu erstellen, wodurch die Wiederherstellung nach Malware-Infektionen beschleunigt wird.  
- Nachhaltigkeit  
Durch die geringere Anzahl physischer Server, die für die Ausführung von Workloads und Anwendungen benötigt werden, können Sie den Energieverbrauch drastisch senken und so Ihre Umweltbilanz verbessern.  

## Nachteile von Virtuellen Maschinen

Obwohl VMs viele Vorteile bieten, gibt es auch einige Nachteile, die berücksichtigt werden müssen.

- Leistungsprobleme  
VMs sind von den Hardwareressourcen abhängig, die ihnen auf dem Host-Computer zur Verfügung gestellt werden. Begrenzte Ressourcen können zu Leistungseinbußen und Ineffizienz führen.  
- Erhöhte Komplexität  
Die Konfiguration und Verwaltung von Virtual Machines kann komplex sein und erfordert Teams mit technischem Wissen und Fachkenntnissen, um sie einzurichten und zu warten.  
- Single Point of Failure (SPOF)  
Virtual Machines bergen das Risiko eines Single Point of Failure, da sie auf einem physischen Computer basieren.  

## Multi-Tenant vs. Single-Tenant

In Cloud Computing-Umgebungen gibt es Virtual Machines sowohl in Single-Tenant- und Multi-Tenant-Variationen.

Öffentliche oder Multi-Tenant-Virtual Machines sind Virtual Machines, bei denen sich mehrere Benutzer eine gemeinsame physische Infrastruktur teilen. Dieses Modell ist der kostengünstigste und skalierbarste Ansatz für die Bereitstellung von Virtual Machines. In Umgebungen mit mehreren Mandanten fehlen jedoch einige Isolierungseigenschaften, die Unternehmen mit strengen Sicherheits- oder Compliance-Vorgaben bevorzugen könnten.

Zwei Modelle für Single-Tenant-Virtual Machines sind dedizierte Hosts und dedizierte Instanzen.

- Ein dedizierter Host umfasst die Anmietung einer vollständigen physischen Maschine und die Aufrechterhaltung des dauerhaften Zugriffs und der Kontrolle über diese Maschine. Dieses Modell bietet maximale Hardware-Flexibilität und -Transparenz, Workload-Steuerung und -Platzierung und bietet einige Vorteile für bestimmte Software mit eigenen Lizenzen.  
- Eine dedizierte Instanz bietet die gleiche Single-Tenant-Isolierung und die gleiche Kontrolle über die Platzierung des Workloads, ist jedoch nicht mit einer bestimmten physischen Maschine gekoppelt. Wenn beispielsweise eine dedizierte Instanz neu gestartet wird, könnte sie auf einer neuen physischen Maschine landen – einer Maschine, die dem einzelnen Konto zugewiesen ist, aber eine neue Maschine ist, möglicherweise an einem anderen physischen Standort.

## Preismodelle für VMs

Die gängigsten Preismodelle für Virtual Machines in der Cloud sind nutzungsbasierte Abrechnung (nach Stunden oder Sekunden), transiente/Spot-Instanzen, reservierte Instanzen und dedizierte Hosts.

- Nutzungsabhängige Abrechnung  
Bei einem „Pay-as-you-go”-Modell fallen keine Vorabkosten für die Virtual Machine an, und die Benutzer zahlen nur für das, was sie nutzen. Kunden zahlen je nach Anbieter und Instanzentyp pro Stunde oder Sekunde.  
- Transiente/Spot-Instanzen  
Das kostengünstigste Modell von VMs, transiente oder Spot-Instanzen, profitiert von der überschüssigen Kapazität eines Anbieters, kann aber jederzeit vom Anbieter zurückgefordert werden. Transiente/Spot-Instanzen sind nützlich für Anwendungen, die nicht immer eingeschaltet sein müssen oder in einem anderen Modell unerschwinglich teuer wären.  
- Reservierte Instanzen  
Im Gegensatz zu „Pay-as-you-go”-Modellen sind reservierte Fälle mit einer expliziten Laufzeitbindung verbunden, die in der Regel zwischen einem und drei Jahren liegt, aber auch mit hohen Rabatten verbunden ist.  
- Dedizierte Hosts  
Ein Benutzer zahlt in der Regel die Gesamtkosten für den physischen Server und erhält eine Rechnung in den vom Anbieter angebotenen Abstufungen für dedizierte Server, in der Regel stündlich oder monatlich.  

## Virtual Machines vs. Container

Der einfachste Weg, die Funktionsweise eines Containers zu verstehen, besteht darin, die Unterschiede zu einer herkömmlichen Virtual Machine (VM) zu kennen. In der traditionellen Virtualisierung– ob lokal oder in der Cloud – wird ein Hypervisor verwendet, um physische Hardware zu virtualisieren. Jede VM enthält dann ein Gastbetriebssystem und eine virtuelle Kopie der Hardware, die für die Ausführung des Betriebssystems erforderlich ist, sowie eine Anwendung und die zugehörigen Bibliotheken und Abhängigkeiten.

Anstatt die zugrunde liegende Hardware zu virtualisieren, virtualisieren Container das Betriebssystem (in der Regel Linux). Jeder Container enthält nur die Anwendung und ihre Bibliotheken und Abhängigkeiten. Das Fehlen des Gastbetriebssystems ist der Grund dafür, dass Container so leicht, schnell und portabel sind.

Container und Kubernetes, die Open-Source-Container-Orchestrierungsplattform, die sie verwaltet, sind de facto zu Einheiten moderner cloudnativer und Microservice-Architekturen geworden. Container werden zwar am häufigsten mit zustandslosen Diensten in Verbindung gebracht, Unternehmen können sie aber auch für zustandsbehaftete Dienste verwenden. Container sind Standard in Hybrid-Cloud-Szenarien, da sie in Public Clouds, Private Clouds und herkömmlichen lokalen Umgebungen konsistent ausgeführt werden können. Heute kann ein Unternehmen die Anwendung in seiner Private Cloud ausführen, aber morgen muss es sie möglicherweise in einer Public Cloud eines anderen Anbieters bereitstellen. Die Containerisierung von Anwendungen bietet Teams die Flexibilität, die sie benötigen, um die vielen Softwareumgebungen der modernen IT zu bewältigen. 

Es ist wichtig zu wissen, dass Unternehmen mit Containern und Virtual Machines koexistieren können. Zum Beispiel ist es üblich, Container in VMs auszuführen, da viele Unternehmen über eine VM-basierte Infrastruktur verfügen.

Ein Unternehmen kann einen Container auswählen, um eine Anwendung auszuführen, und eine Virtual Machine die zugrunde liegende Infrastruktur bereitstellen lassen. Diese Methode kombiniert die Portabilität und Geschwindigkeit von Containern mit der Sicherheit von Virtual Machines. In einem anderen Szenario kann ein Finanzinstitut VMs für seine Datenbanksysteme verwenden, um durch Ressourcenisolation eine höhere Sicherheit zu gewährleisten, und Container für Front-End-Anwendungen wie kundenorientierte mobile Apps verwenden.

## Quelle

https://www.ibm.com/de-de/think/topics/virtual-machines