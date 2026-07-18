# RES-07-C · Pile protocolaire (modèle en couches)
**Réseau IP · Concept · ☐ ☐ ☐**

**C'est quoi ?** Un découpage des communications réseau en **couches** empilées, chacune avec un rôle précis, qui dialogue avec la même couche de la machine d'en face. Deux modèles : **OSI** (7 couches, théorique) et **TCP/IP** (4 couches, réel).

**À quoi ça sert ?** Découper la complexité : chaque couche fait son travail (adressage physique, logique, transport, application) indépendamment des autres → interopérabilité et **diagnostic couche par couche**.

**Comment ça marche**
- **OSI** (référence) : 7-Application · 6-Présentation · 5-Session · 4-Transport · 3-Réseau · 2-Liaison · 1-Physique.
- **TCP/IP** (réel) : Application (≈ 7-6-5) · Transport (4) · Internet (3) · Accès réseau (2-1).
- **Encapsulation** : chaque couche ajoute son entête en descente et le retire en montée. PDU : données → **segment** (L4) → **paquet** (L3) → **trame** (L2) → bits.
- Repères : L2 = switch / MAC · L3 = routeur / IP · L4 = ports TCP-UDP · L7 = HTTP, DNS…

**⚠️ Piège** — OSI sert à raisonner ; c'est **TCP/IP** qui tourne réellement. Ne pas mélanger les numéros de couche des deux modèles.

*Mnémo OSI (1→7) : « Physique Liaison Réseau, Tout Se Passe Automatiquement ».*

*Réf. : IT-Connect · Cisco.*
