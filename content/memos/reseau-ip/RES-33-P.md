# RES-33-P · NTP
**Réseau IP · Procédure · ☐ ☐ ☐**

**Objectif** — Synchroniser l'horloge des machines via **NTP** (Network Time Protocol).

**Prérequis** — Accès à un serveur de temps (pool NTP ou serveur interne) · droits root.

**Étapes (Linux)**
1. Client de temps : `apt install systemd-timesyncd` (ou `chrony`).
2. Configurer les serveurs (ex. `pool 0.debian.pool.ntp.org`).
3. Activer : `timedatectl set-ntp true`
4. Vérifier : `timedatectl status` → *System clock synchronized: yes*.

**✅ Vérification** — `timedatectl` indique la synchro active ; l'heure est correcte.

**⚠️ Erreurs fréquentes** — Port **UDP 123** bloqué → pas de synchro. Fuseau mal réglé (`timedatectl set-timezone`). Heure décalée (> 5 min) → **Kerberos / AD**, logs et certificats en échec.

*Réf. : RFC 5905 · man timedatectl · IT-Connect.*
