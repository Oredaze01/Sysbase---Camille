# DEP-01-C · Découverte du déploiement Windows
**Déploiement · Concept · ☐ ☐ ☐**

**C'est quoi ?** Le **déploiement** installe un système (Windows) et ses logiciels sur de nombreux postes de façon **automatisée**, au lieu d'un par un manuellement.

**À quoi ça sert ?** Gagner du temps, garantir des postes **homogènes** (même config, mêmes logiciels), faciliter le renouvellement du parc.

**Comment ça marche (les briques)**
- **Image** : un modèle de système (fichier `.wim`) capturé sur un poste de référence (master).
- **PXE** (Preboot eXecution Environment) : démarrage du poste **par le réseau**, sans support local.
- **WDS** (Windows Deployment Services) : le serveur qui distribue les images via PXE.
- **MDT / Sysprep** : automatisent la personnalisation (nom, domaine, logiciels).

**⚠️ Piège** — PXE exige un réseau bien réglé (DHCP + options de boot). Une image doit être **généralisée** (Sysprep) avant capture, sinon SID / identité dupliqués.

*Réf. : Microsoft Learn · IT-Connect.*
