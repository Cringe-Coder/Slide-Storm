# Docker

## Docker Images

Ein Docker Image ist das, was wir aus dem Dockerfile kreieren. Es ist die Basis für das Betreiben von Container.

Die Definition des Docker Image wird im Dockerfile vorgnommen, aus welchem es dann erstellt werden kann.

***Abläufe so gestalten, dass die Erstellungszeit minimiert wird!**:

- https://docs.docker.com/get-started/docker-concepts/building-images/understanding-image-layers/ Image Layers
- https://docs.docker.com/get-started/docker-concepts/building-images/using-the-build-cache/ Build Cache

### Multi-Stage Builds

Multi-Stage Builds können verwendet werden, um die Erstellungszeit zu minimieren, z.B.:

- Stage 1 für die Erstellung des Image für die Testumgebung (Quellcode als Volumen eingebunden)
- Stage 2 für die Erstellung des Image für die Produktivumgebung (basierend auf dem bereits Existierenden Image aus Stage 1)

https://docs.docker.com/get-started/docker-concepts/building-images/multi-stage-builds/

## Docker Compose

Die compose.yaml Datei wird verwendet, um die Erstellung der Container aus den Images und deren Konfiguration zu definieren.

https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-docker-compose/