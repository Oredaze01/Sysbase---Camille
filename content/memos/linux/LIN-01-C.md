# LIN-01-C · Arborescence Linux (FHS)
**Linux · Concept · ☐ ☐ ☐**

**C'est quoi ?** Le **FHS** (Filesystem Hierarchy Standard) définit une arborescence unique partant de la racine `/`, où chaque dossier a un rôle précis — pas de lettres de lecteur comme sous Windows.

**À quoi ça sert ?** Savoir où **trouver et ranger** chaque chose (config, logs, programmes, données), quel que soit le Linux.

**Dossiers à connaître**
- `/` racine · `/root` home de **root** (≠ `/`)
- `/etc` **config** système (texte) · `/home` dossiers persos
- `/var` données variables : **logs** (`/var/log`), spool, caches
- `/srv` données **servies** (web, ftp) · `/tmp` temporaires (vidé au reboot)
- `/usr` programmes & bibliothèques · `/bin` `/sbin` binaires essentiels
- `/opt` logiciels tiers · `/boot` noyau & démarrage
- `/dev` périphériques (`/dev/sda`) · `/mnt` `/media` points de montage
- `/proc` `/sys` pseudo-FS du **noyau** (infos système en direct)

**⚠️ Piège** — `/root` (home de root) ≠ `/` (racine). Config → `/etc`, données servies → `/srv`, logs → `/var/log`. Ne jamais stocker de données utiles dans `/tmp` (perdu au reboot).

*Réf. : FHS 3.0 · man hier · IT-Connect.*
