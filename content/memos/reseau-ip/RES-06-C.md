# RES-06-C · Adresses IP spécifiques (IPv4 / IPv6)
**Réseau IP · Concept · ☐ ☐ ☐**

**C'est quoi ?** Des adresses au rôle **réservé** : elles ne désignent pas un hôte ordinaire mais une fonction particulière (boucle locale, auto-configuration, diffusion…).

**À quoi ça sert ?** Les reconnaître d'un coup d'œil accélère le **diagnostic** : une machine en `169.254.x.x` n'a pas reçu de bail DHCP ; un `ping 127.0.0.1` teste la pile TCP/IP locale sans toucher le réseau.

| Fonction | IPv4 | IPv6 |
|---|---|---|
| Boucle locale (loopback) | `127.0.0.1` (`127.0.0.0/8`) | `::1` |
| Non spécifiée / « toute adresse » | `0.0.0.0` | `::` |
| **Link-local** auto (non routée) | **APIPA** `169.254.0.0/16` | `fe80::/10` |
| Diffusion sur le lien | **broadcast** `255.255.255.255` | multicast `ff02::1` |

- **APIPA** : attribuée automatiquement par l'OS quand le DHCP échoue → communication limitée au lien local.
- IPv6 **n'a plus de broadcast** : la diffusion passe par le **multicast** (`ff02::1` = tous les nœuds, `ff02::2` = tous les routeurs).

**⚠️ Piège** — Une adresse **link-local** (APIPA ou `fe80::`) ne **traverse jamais un routeur** : deux machines en `169.254.x.x` se voient sur le même switch, mais pas au-delà.

*Réf. : RFC 3927 / 4291 · IT-Connect.*
