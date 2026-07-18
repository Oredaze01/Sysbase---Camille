# SAV-03-C · Bareos : gestion centralisée
**Sauvegarde · Concept · ☐ ☐ ☐**

**C'est quoi ?** **Bareos** est une solution de sauvegarde **centralisée** open source (fork de Bacula), architecturée en composants qui pilotent les sauvegardes de tout un parc.

**À quoi ça sert ?** Sauvegarder de nombreuses machines depuis un point central — planification, catalogue, politiques — au lieu de scripts éparpillés.

**Comment ça marche (composants)**
- **Director** (DIR) : le chef d'orchestre, décide quoi et quand sauvegarder.
- **Storage Daemon** (SD) : gère l'écriture sur les supports (disque, bande).
- **File Daemon** (FD) : l'agent installé sur chaque **client** à sauvegarder.
- **Catalog** : base (PostgreSQL/MySQL) qui indexe ce qui a été sauvegardé (pour restaurer).
- Console **bconsole** pour piloter l'ensemble.

**⚠️ Piège** — Sans le **catalogue**, pas de restauration simple → le sauvegarder aussi ! Chaque client a besoin du **File Daemon** installé et déclaré.

*Réf. : doc Bareos · IT-Connect.*
