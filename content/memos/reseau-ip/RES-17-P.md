# RES-17-P · Routage statique (Packet Tracer)
**Réseau IP · Procédure · ☐ ☐ ☐**

**Objectif** — Configurer des routes statiques sur des routeurs Cisco (Packet Tracer) pour faire dialoguer deux réseaux.

**Prérequis** — Topologie à 2+ routeurs · interfaces prévues (IP + `no shutdown`) · savoir quels réseaux sont derrière chaque routeur.

**Étapes**
1. `enable` → `configure terminal`
2. Interfaces : `interface g0/0` → `ip address <ip> <masque>` → `no shutdown`
3. Route statique : `ip route <réseau_dest> <masque> <next-hop>`
4. Répéter sur chaque routeur, pour chaque réseau **non directement connecté**.
5. Sauvegarder : `write` (ou `copy running-config startup-config`)

**✅ Vérification** — `show ip route` liste les routes (`S` = statique) ; le `ping` de bout en bout réussit.

**⚠️ Erreurs fréquentes** — Oublier la route **retour** sur l'autre routeur. Interface restée en `shutdown`. Confondre next-hop (IP du voisin) et réseau de destination.

*Réf. : Cisco Learning · IT-Connect.*
