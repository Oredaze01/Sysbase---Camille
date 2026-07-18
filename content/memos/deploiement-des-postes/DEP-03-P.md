# DEP-03-P · Déployer Windows avec WDS
**Déploiement · Procédure · ☐ ☐ ☐**

**Objectif** — Déployer une image Windows sur un poste client via WDS / PXE.

**Prérequis** — WDS configuré (images boot + install) · client capable de booter en PXE · réseau OK.

**Étapes**
1. Sur le client : forcer le **boot réseau** (F12 / ordre de boot PXE).
2. Le client charge l'environnement **WinPE** via WDS.
3. Choisir l'**image d'installation**, saisir les identifiants si demandé.
4. L'installation se déroule ; jonction au domaine si prévu.
5. Post-install : vérifier pilotes et personnalisation.

**✅ Vérification** — Le poste boote sur le nouveau Windows, conforme à l'image, joint au domaine si prévu.

**⚠️ Erreurs fréquentes** — Boot PXE non prioritaire dans le BIOS / UEFI. **UEFI vs Legacy** incohérent entre l'image et le poste. Pilotes réseau / stockage manquants dans WinPE.

*Réf. : Microsoft Learn · IT-Connect.*
