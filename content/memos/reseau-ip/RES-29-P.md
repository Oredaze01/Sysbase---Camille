# RES-29-P · VLAN : configuration sur switch (Cisco)
**Réseau IP · Procédure · ☐ ☐ ☐**

**Objectif** — Créer des VLAN sur un switch Cisco, affecter des ports en access et monter un trunk.

**Prérequis** — Switch Cisco (Packet Tracer / GNS3 ou réel) · accès console / config.

**Étapes**
1. Créer le VLAN : `vlan 10` → `name Compta`
2. Port **access** : `interface g0/1` → `switchport mode access` → `switchport access vlan 10`
3. Port **trunk** (vers switch / routeur) : `interface g0/24` → `switchport mode trunk`
4. *(Option)* limiter : `switchport trunk allowed vlan 10,20`
5. Sauvegarder : `write`

**✅ Vérification** — `show vlan brief` (ports par VLAN) · `show interfaces trunk` (trunk actif + VLAN autorisés).

**⚠️ Erreurs fréquentes** — Port en access alors qu'il faut un trunk (ou l'inverse). VLAN affecté mais **non créé**. VLAN natif incohérent entre les deux bouts du trunk.

*Réf. : Cisco · IT-Connect.*
