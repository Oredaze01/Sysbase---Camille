# VIRT-02-P · VirtualBox : interfaces réseau
**Virtualisation · Procédure · ☐ ☐ ☐**

**Objectif** — Configurer le réseau d'une VM selon le besoin : accès Internet, communication entre VM, accès depuis l'hôte.

**Prérequis** — VirtualBox installé · une VM créée.

**Modes réseau (principaux)**
- **NAT** (défaut) : la VM accède à Internet via l'hôte, mais **n'est pas joignable** de l'extérieur. Isolée.
- **Réseau NAT** : comme NAT, mais les VM peuvent communiquer entre elles.
- **Accès par pont (Bridge)** : la VM est sur le **réseau physique** comme une vraie machine (IP du LAN).
- **Réseau interne** : VM entre elles seulement (isolées de l'hôte et du LAN).
- **Hôte uniquement** : VM ↔ hôte, sans Internet.

**Étapes** — VM → *Configuration → Réseau* → choisir le mode par carte (jusqu'à 4).

**✅ Vérification** — Selon le mode, la VM ping Internet / une autre VM / l'hôte comme attendu.

**⚠️ Erreurs fréquentes** — Choisir **NAT** puis s'étonner que la VM n'est pas joignable → utiliser **Bridge**. Bridge sur la mauvaise carte physique (Wi-Fi vs Ethernet).

*Réf. : doc VirtualBox · IT-Connect.*
