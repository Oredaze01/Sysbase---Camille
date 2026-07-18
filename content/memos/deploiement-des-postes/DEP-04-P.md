# DEP-04-P · Déploiement PXE avec WDS + MDT
**Déploiement · Procédure · ☐ ☐ ☐**

**Objectif** — Automatiser complètement le déploiement (OS + pilotes + logiciels + config) avec **MDT** couplé à WDS.

**Prérequis** — WDS opérationnel · **MDT** + Windows **ADK** installés · un *Deployment Share* créé.

**Étapes**
1. Installer MDT + ADK ; créer un **Deployment Share**.
2. Importer dans MDT : l'**OS**, les **applications**, les **pilotes**.
3. Créer une **Task Sequence** (install OS → apps → domaine…).
4. Générer l'image de boot MDT (LiteTouch) et l'**ajouter à WDS**.
5. Booter le client en PXE → l'assistant MDT déroule la séquence.

**✅ Vérification** — Le poste sort avec OS + apps + pilotes + config, sans intervention manuelle.

**⚠️ Erreurs fréquentes** — Oublier de **mettre à jour le Deployment Share** après modification (*Update*). `CustomSettings.ini` mal réglé → questions à répétition. Pilotes rangés dans le mauvais dossier.

*Réf. : Microsoft Learn · IT-Connect.*
