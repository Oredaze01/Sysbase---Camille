# RES-05-C · IPv6
**Réseau IP · Concept · ☐ ☐ ☐**

**C'est quoi ?** La version 6 du protocole IP : des adresses de **128 bits** notées en hexadécimal, conçue pour succéder à IPv4 (dont les adresses sont épuisées).

**À quoi ça sert ?** Offrir un espace d'adressage quasi illimité (`2^128`) et simplifier le routage et l'autoconfiguration.

**Comment ça marche**
- 128 bits = 8 groupes de 4 chiffres hexa séparés par `:`. Ex. `2001:0db8:0000:0000:0000:0000:0000:0001`.
- **Compression** : retirer les zéros de tête de chaque groupe, et **une seule fois** remplacer une suite de groupes nuls par `::` → `2001:db8::1`.
- Plus de broadcast : remplacé par **multicast** et **anycast**. Adresse **lien-local** `fe80::/10` auto-générée par interface.
- **SLAAC** : la machine se forge une adresse depuis le préfixe annoncé par le routeur, sans DHCP.

**⚠️ Piège** — Le `::` n'apparaît qu'**une seule fois** par adresse (sinon impossible de savoir combien de groupes nuls il remplace).

*Réf. : RFC 8200 · IT-Connect.*
