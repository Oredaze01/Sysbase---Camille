# RES-18-P · Linux comme routeur IP
**Réseau IP · Procédure · ☐ ☐ ☐**

**Objectif** — Transformer une machine Linux en routeur entre deux réseaux (activer le transfert IP).

**Prérequis** — Debian avec **2 interfaces** (une par réseau) à IP fixes · droits root.

**Étapes**
1. Vérifier les deux interfaces : `ip addr`
2. Activer le **transfert IP** (à chaud) : `sysctl -w net.ipv4.ip_forward=1`
3. Rendre persistant : décommenter `net.ipv4.ip_forward=1` dans `/etc/sysctl.conf`, puis `sysctl -p`
4. Côté clients des deux réseaux : passerelle = l'IP du Linux sur **leur** réseau.

**✅ Vérification** — `cat /proc/sys/net/ipv4/ip_forward` renvoie `1` ; un hôte du réseau A ping un hôte du réseau B.

**⚠️ Erreurs fréquentes** — Oublier de rendre `ip_forward` **persistant** (perdu au reboot). Passerelle mal réglée côté clients. Route retour absente.

*Réf. : man sysctl · doc Debian · IT-Connect.*
