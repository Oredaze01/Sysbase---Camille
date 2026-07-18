# SEC-04-P · pfSense : installation du firewall
**Sécurité des accès · Procédure · ☐ ☐ ☐**

**Objectif** — Installer **pfSense** (pare-feu / routeur open source, base FreeBSD) et poser la config réseau de base WAN / LAN.

**Prérequis** — Machine ou VM avec **2 interfaces** réseau (WAN + LAN) · ISO pfSense · support d'installation.

**Étapes**
1. Booter sur l'ISO → installer → redémarrer.
2. À la console, **assigner les interfaces** : WAN (vers la box / Internet) et LAN (réseau interne).
3. La LAN prend `192.168.1.1` + DHCP par défaut → brancher un PC dessus.
4. Ouvrir `https://192.168.1.1` (admin / pfsense) → assistant initial : hostname, DNS, fuseau, **mot de passe**.

**✅ Vérification** — Depuis un PC en LAN : accès au webConfigurator, IP obtenue en DHCP, ping Internet via pfSense OK.

**⚠️ Erreurs fréquentes** — Inverser WAN et LAN à l'assignation. Vouloir joindre le GUI depuis la WAN (bloqué par défaut). Garder le mot de passe admin par défaut.

*Réf. : docs.netgate.com · IT-Connect.*
