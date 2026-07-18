# RES-20-P · Réseau IP sous GNS3
**Réseau IP · Procédure · ☐ ☐ ☐**

**Objectif** — Monter une maquette réseau sous **GNS3** (émule de vraies images d'équipements, plus réaliste que Packet Tracer) pour tester routage et services.

**Prérequis** — GNS3 + GNS3 VM installés · images importées (IOS, VM Linux) · CPU / RAM suffisants.

**Étapes**
1. Nouveau projet → glisser les équipements sur la zone de travail.
2. Relier avec l'outil **câble** (choisir les bons ports).
3. Démarrer les nœuds → configurer IP et routes via la **console** de chaque équipement.
4. Ajouter un objet **NAT / Cloud** pour la sortie Internet si besoin.

**✅ Vérification** — Les liens sont **up** (verts) ; ping de bout en bout dans la topologie.

**⚠️ Erreurs fréquentes** — Nœuds non démarrés → liens rouges. Mauvais port câblé. RAM sous-dimensionnée → équipements qui ne bootent pas. Oubli du lien vers le Cloud pour l'accès externe.

*Réf. : doc GNS3 · IT-Connect.*
