# WIN-11-P · Partage de fichiers Windows
**Windows / AD · Procédure · ☐ ☐ ☐**

**Objectif** — Partager un dossier sur le réseau avec des permissions contrôlées.

**Prérequis** — Windows Server / poste · dossier à partager · groupes AD pour les droits · droits admin.

**Étapes**
1. Clic droit dossier → **Propriétés → Partage → Partage avancé** → cocher **Partager**.
2. **Autorisations** (niveau partage / SMB) : Lecture / Modifier / Contrôle total.
3. Onglet **Sécurité** : permissions **NTFS** (plus fines) par groupe / utilisateur.
4. Accès client : `\\serveur\partage` (ou lecteur réseau mappé).
5. *(Server)* rôle **File Server** pour centraliser la gestion des partages.

**✅ Vérification** — Depuis un client, `\\serveur\partage` s'ouvre ; les droits correspondent (lecture seule vs écriture).

**⚠️ Erreurs fréquentes** — Confondre permissions **Partage** (SMB) et **NTFS** : c'est la **plus restrictive des deux** qui gagne. Oublier le pare-feu (règle « Partage de fichiers »).

*Réf. : Microsoft Learn · IT-Connect.*
