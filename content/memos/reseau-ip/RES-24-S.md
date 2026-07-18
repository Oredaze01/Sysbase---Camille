# RES-24-S · Cheatsheet DNS (dig, nslookup, host)
**Réseau IP · Syntaxe (cheatsheet) · ☐ ☐ ☐**

**Résolution simple (nom → IP)**
- `dig +short exemple.fr` · `host exemple.fr` · `nslookup exemple.fr`

**Type d'enregistrement précis**
- `dig exemple.fr MX` (mail) · `AAAA` (IPv6) · `NS` · `TXT`
- `host -t MX exemple.fr`

**Interroger un serveur donné**
- `dig @8.8.8.8 exemple.fr` · `nslookup exemple.fr 8.8.8.8`

**Résolution inverse (IP → nom)**
- `dig -x 8.8.8.8` · `host 8.8.8.8`

**Diagnostic avancé**
- `dig +trace exemple.fr` (résolution depuis la racine)
- `dig +short NS exemple.fr` (serveurs de la zone)

**⚠️ Pièges** — Sans `@serveur`, `dig` interroge le résolveur de `/etc/resolv.conf`. `nslookup` est plus simple mais moins précis que `dig`. `NXDOMAIN` = nom inexistant · `SERVFAIL` = serveur en échec.

*Réf. : man dig · man host · IT-Connect.*
