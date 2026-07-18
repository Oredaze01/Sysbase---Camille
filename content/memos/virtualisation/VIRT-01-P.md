# VIRT-01-P · VirtualBox : installation
**Virtualisation · Procédure · ☐ ☐ ☐**

**Objectif** — Installer **VirtualBox** (hyperviseur de **type 2**, au-dessus d'un OS hôte) pour créer des machines virtuelles.

**Prérequis** — PC hôte avec **virtualisation activée dans le BIOS** (VT-x / AMD-V) · OS hôte (Windows / Linux) · droits admin.

**Étapes**
1. Télécharger VirtualBox (site Oracle) + le **Extension Pack**.
2. Installer, puis installer l'Extension Pack (USB, RDP…).
3. Vérifier que VT-x / AMD-V est actif (sinon l'activer dans le BIOS).
4. *(Option)* créer une première VM de test.

**✅ Vérification** — VirtualBox se lance ; une VM de test démarre ; aucune erreur VT-x.

**⚠️ Erreurs fréquentes** — Virtualisation désactivée dans le BIOS → erreur au démarrage (ou 32 bits seulement). Conflit avec **Hyper-V** sous Windows (le désactiver). Oublier les **Additions invité** (intégration souris, résolution, dossiers partagés).

*Réf. : doc VirtualBox · IT-Connect.*
