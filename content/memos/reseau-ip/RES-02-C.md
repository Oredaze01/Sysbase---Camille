# RES-02-C · L'adresse IP (IPv4)
**Réseau IP · Concept · ☐ ☐ ☐**

**C'est quoi ?** Un identifiant logique de **32 bits** attribué à une interface réseau, noté en 4 octets décimaux séparés par des points. Ex. `192.168.1.10`.

**À quoi ça sert ?** Identifier de façon unique un hôte sur un réseau et permettre le **routage** des paquets d'un réseau à un autre.

**Comment ça marche**
- 32 bits = 4 octets, chacun de 0 à 255 → notation décimale pointée.
- Une IP se scinde en **partie réseau** (identifie le réseau) + **partie hôte** (identifie la machine dedans).
- Le **masque de sous-réseau** (`255.255.255.0` ou `/24`) dit où s'arrête le réseau et où commence l'hôte.
- Plages **privées** (non routées sur Internet) : `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`.

**⚠️ Piège** — Deux adresses par réseau ne sont **jamais** attribuables à une machine : l'**adresse réseau** (bits hôte à 0) et le **broadcast** (bits hôte à 1).

*Réf. : RFC 791 · IT-Connect.*
