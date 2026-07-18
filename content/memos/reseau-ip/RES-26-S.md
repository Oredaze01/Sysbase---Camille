# RES-26-S · Cheatsheet Cisco : commandes de base
**Réseau IP · Syntaxe (cheatsheet) · ☐ ☐ ☐**

**Voir l'état** *(mode privilégié `#`)*
- Config active : `show running-config`
- Résumé IP des interfaces : `show ip interface brief`
- Version / matériel : `show version`
- Table MAC (switch) : `show mac address-table`

**Configurer** *(global config)*
- Nom : `hostname <nom>`
- Interface : `interface g0/0` → `ip address <ip> <masque>` → `no shutdown`
- Mot de passe admin : `enable secret <mdp>`

**VLAN (switch)**
- Créer : `vlan 10` → `name <nom>`
- Affecter un port : `interface g0/1` → `switchport mode access` → `switchport access vlan 10`
- Voir : `show vlan brief`

**Sauvegarder**
- `write` (ou `copy running-config startup-config`)

**⚠️ Pièges** — `running-config` (RAM, actif) ≠ `startup-config` (NVRAM, au boot). Une interface reste **down** sans `no shutdown`. `enable secret` (chiffré) > `enable password` (en clair).

*Réf. : Cisco · IT-Connect.*
