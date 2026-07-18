# VIRT-11-S · Cheatsheet Docker
**Virtualisation · Syntaxe (cheatsheet) · ☐ ☐ ☐**

**Images**
- Lister : `docker images` · Télécharger : `docker pull <image>`
- Construire : `docker build -t nom:tag .` · Supprimer : `docker rmi <image>`

**Conteneurs**
- Lancer : `docker run -d -p 8080:80 --name web nginx`
- Lister : `docker ps` (actifs) · `docker ps -a` (tous)
- Stop / start / rm : `docker stop web` · `docker start web` · `docker rm web`

**Inspecter / déboguer**
- Logs : `docker logs -f web`
- Entrer dans le conteneur : `docker exec -it web bash`
- Détails : `docker inspect web`

**Nettoyer**
- `docker system prune` (inutilisés) · `docker volume ls`

**Compose**
- `docker compose up -d` · `docker compose down` · `docker compose logs -f`

**⚠️ Pièges** — `-d` (détaché) sinon le terminal reste bloqué. `-p hôte:conteneur` (l'ordre compte). `prune` supprime définitivement.

*Réf. : doc Docker · IT-Connect.*
