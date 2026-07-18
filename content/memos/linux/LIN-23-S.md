# LIN-23-S · Cheatsheet APT
**Linux · Syntaxe (cheatsheet) · ☐ ☐ ☐**

**Mettre à jour**
- `apt update` (liste des paquets) · `apt upgrade` (paquets) · `apt full-upgrade`

**Installer**
- `apt install <p>` · `apt install <p1> <p2>` · `apt install ./paquet.deb`

**Supprimer**
- `apt remove <p>` (garde config) · `apt purge <p>` (config comprise) · `apt autoremove` (orphelins)

**Chercher / info**
- `apt search <mot>` · `apt show <p>` · `apt list --installed`

**⚠️ Pièges** — `apt update` **avant** toute installation. `remove` ≠ `purge`. `dpkg -l` liste au niveau bas. `apt` pour l'interactif, `apt-get` pour les scripts.

*Réf. : man apt · doc Debian · IT-Connect.*
