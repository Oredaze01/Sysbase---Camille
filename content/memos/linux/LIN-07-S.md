# LIN-07-S · Gestion des paquets (APT)
**Linux · Syntaxe · ☐ ☐ ☐**

**Objectif** — Installer, mettre à jour et supprimer des logiciels avec **APT** (Debian / Ubuntu).

**Prérequis** — Droits root / sudo · dépôts configurés (`/etc/apt/sources.list`).

**Notions & commandes**
- APT installe des paquets `.deb` en gérant **automatiquement les dépendances**, depuis des **dépôts**.
- Rafraîchir la liste : `apt update` (**avant** toute installation).
- Installer : `apt install <paquet>`.
- Mettre à jour le système : `apt upgrade` (ou `full-upgrade`).
- Supprimer : `apt remove <paquet>` (garde la config) · `apt purge` (config comprise).
- Chercher / infos : `apt search <mot>` · `apt show <paquet>`.
- Nettoyer les orphelins : `apt autoremove`.

**✅ Vérification** — `apt list --installed | grep <paquet>` montre le paquet ; le logiciel se lance.

**⚠️ Erreurs fréquentes** — Oublier `apt update` avant `install` (version périmée / introuvable). Confondre `remove` (garde config) et `purge` (efface tout).

*Réf. : man apt · doc Debian · IT-Connect.*
