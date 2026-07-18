# SEC-05-C · pfSense : interface web et menus
**Sécurité des accès · Concept · ☐ ☐ ☐**

**C'est quoi ?** Le **webConfigurator** : l'interface web d'administration de pfSense (en HTTPS), organisée en une barre de menus par grands domaines + un **Dashboard** d'accueil.

**À quoi ça sert ?** Presque tout se configure ici (pas de CLI au quotidien) : savoir où trouver chaque réglage fait gagner un temps fou.

**Les menus clés**
- **Dashboard** : vue d'ensemble (état système, interfaces, charge, widgets).
- **System** : général, *Users*, certificats (*Cert. Manager*), routing, *Package Manager*.
- **Interfaces** : assignation et config WAN / LAN / OPT.
- **Firewall** : **Rules** (par interface), **NAT**, **Aliases**, *Schedules*.
- **Services** : DHCP, DNS Resolver, Captive Portal, Snort…
- **VPN** : OpenVPN, IPsec, WireGuard.
- **Status / Diagnostics** : logs, états, `ping`, table d'états, capture de paquets.

**⚠️ Piège** — Le GUI n'est **pas** joignable depuis la WAN par défaut (règle anti-lockout sur la LAN). Ne pas confondre **Interfaces** (le « matériel » réseau) et **Firewall › Rules** (ce qui est autorisé ou bloqué).

*Réf. : docs.netgate.com · IT-Connect.*
