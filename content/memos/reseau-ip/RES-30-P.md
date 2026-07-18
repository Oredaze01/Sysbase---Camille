# RES-30-P · Routage inter-VLAN
**Réseau IP · Procédure · ☐ ☐ ☐**

**Objectif** — Faire communiquer des VLAN différents via un routage (*router-on-a-stick* ou switch L3 / SVI).

**Prérequis** — VLAN créés · un routeur (ou switch L3) · un **trunk** entre switch et routeur.

**Étapes (router-on-a-stick)**
1. Côté switch : le port vers le routeur en **trunk**.
2. Côté routeur, une **sous-interface** par VLAN : `interface g0/0.10` → `encapsulation dot1Q 10` → `ip address <passerelle_VLAN10> <masque>`
3. Répéter pour chaque VLAN (`.20`, `.30`…).
4. Chaque poste prend la sous-interface de son VLAN comme **passerelle**.

*(Switch L3 : `interface vlan 10` → `ip address …`, puis `ip routing`.)*

**✅ Vérification** — Un poste du VLAN 10 ping un poste du VLAN 20 ; `show ip route` liste les réseaux connectés.

**⚠️ Erreurs fréquentes** — Oublier `encapsulation dot1Q <id>`. Passerelle mal réglée côté postes. Port routeur pas en trunk. Aligner n° de sous-interface et VLAN ID (confort).

*Réf. : Cisco · IT-Connect.*
