# RES-16-C · Routage : concepts et routage statique
**Réseau IP · Concept · ☐ ☐ ☐**

**C'est quoi ?** Le **routage** choisit le chemin qu'un paquet IP emprunte pour atteindre un réseau distant, décidé par les routeurs via leur **table de routage**. Le routage **statique** = routes saisies à la main par l'admin.

**À quoi ça sert ?** Faire communiquer des machines de réseaux différents : sans route vers le réseau cible, le paquet est jeté.

**Comment ça marche**
- **Table de routage** : réseau destination + masque → **next-hop** (IP du prochain routeur) ou interface de sortie.
- Le routeur choisit la route la plus **spécifique** (masque le plus long) et transmet.
- **Route par défaut** `0.0.0.0/0` = « tout le reste » → passerelle vers l'extérieur.
- **Statique** : `ip route <dest> <masque> <next-hop>`. Simple, mais ne s'adapte pas si un lien tombe (contrairement au routage dynamique).

**⚠️ Piège** — Une route ne marche que si la **route retour** existe aussi. Oubli fréquent : le ping part mais ne revient pas.

*Réf. : Cisco · IT-Connect.*
