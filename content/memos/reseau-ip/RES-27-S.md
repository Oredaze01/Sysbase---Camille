# RES-27-S · Cheatsheet Cisco : routage
**Réseau IP · Syntaxe (cheatsheet) · ☐ ☐ ☐**

**Voir le routage** *(mode privilégié)*
- Table de routage : `show ip route`
- Codes utiles : `C` connecté · `S` statique · `*` route par défaut

**Routage statique** *(global config)*
- Vers un réseau : `ip route <réseau> <masque> <next-hop>`
- Route par défaut : `ip route 0.0.0.0 0.0.0.0 <next-hop>`
- Supprimer : `no ip route <réseau> <masque> <next-hop>`

**Inter-VLAN (router-on-a-stick)**
- Sous-interface : `interface g0/0.10` → `encapsulation dot1Q 10` → `ip address <ip> <masque>`

**Vérifier / diagnostiquer**
- `ping <ip>` · `traceroute <ip>` · `show ip route <ip>`

**⚠️ Pièges** — Oublier la route **retour** sur l'autre routeur. Next-hop = IP du **voisin** (pas le réseau distant). Route par défaut = `0.0.0.0 0.0.0.0`. Vérifier `up/up` via `show ip interface brief`.

*Réf. : Cisco · IT-Connect.*
