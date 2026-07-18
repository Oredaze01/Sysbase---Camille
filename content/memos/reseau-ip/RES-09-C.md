# RES-09-C · DHCP : le protocole
**Réseau IP · Concept · ☐ ☐ ☐**

**C'est quoi ?** **DHCP** (Dynamic Host Configuration Protocol) attribue **automatiquement** une configuration IP (adresse, masque, passerelle, DNS) aux machines, pour une durée limitée appelée **bail**.

**À quoi ça sert ?** Éviter de configurer chaque poste à la main : centralise, automatise, et empêche les doublons d'adresses.

**Comment ça marche**
- Échange en 4 temps — **DORA** : **D**iscover (client, broadcast) → **O**ffer (serveur propose) → **R**equest (client demande) → **A**ck (serveur confirme).
- Le serveur puise dans une **étendue** (plage d'adresses) et pousse des **options** : passerelle, DNS, domaine.
- **Bail** : durée de validité ; le client renouvelle vers 50 % du bail (unicast).
- Transport **UDP** : client port **68**, serveur port **67**.

**⚠️ Piège** — DHCP démarre en **broadcast** → il ne franchit pas un routeur. Pour desservir un autre sous-réseau : **relais DHCP** (`ip helper-address`).

*Réf. : RFC 2131 · IT-Connect.*
