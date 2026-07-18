# RES-04-C · Entêtes Ethernet et IP
**Réseau IP · Concept · ☐ ☐ ☐**

**C'est quoi ?** Les informations de contrôle ajoutées en tête d'une donnée pour l'acheminer : l'entête **Ethernet** (couche 2, liaison) et l'entête **IP** (couche 3, réseau).

**À quoi ça sert ?** Chaque couche ajoute son entête (**encapsulation**) pour livrer la donnée au bon destinataire : localement via Ethernet, puis de réseau en réseau via IP.

**Comment ça marche**
- **Trame Ethernet** : MAC destination + MAC source + EtherType + données + FCS (contrôle d'erreur). MAC = 48 bits, portée d'un seul lien.
- **Paquet IP** : IP source + IP destination + TTL + protocole (TCP/UDP/ICMP) + checksum. Portée de bout en bout.
- **Encapsulation** : données → segment (TCP/UDP) → paquet (IP) → trame (Ethernet), comme des poupées russes.
- À chaque routeur : l'entête IP est conservée (TTL −1), l'entête Ethernet est **réécrite** (nouvelles MAC).

**⚠️ Piège** — Les IP ne changent pas de bout en bout, mais les MAC changent à **chaque saut** de routeur. TTL à 0 → paquet jeté (anti-boucle).

*Réf. : RFC 791 / IEEE 802.3 · IT-Connect.*
