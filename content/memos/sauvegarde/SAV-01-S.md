# SAV-01-S · Sauvegarder avec tar
**Sauvegarde · Syntaxe · ☐ ☐ ☐**

**Objectif** — Créer et restaurer des archives de fichiers / dossiers avec **tar**.

**Prérequis** — Un shell · droits de lecture sur les données.

**Commandes**
- Créer une archive compressée : `tar -czvf sauvegarde.tar.gz /chemin/`
- Lister le contenu : `tar -tzvf sauvegarde.tar.gz`
- Extraire : `tar -xzvf sauvegarde.tar.gz` · vers un dossier : `-C /dest`
- Options clés : `c` créer · `x` extraire · `t` lister · `z` gzip · `v` verbeux · `f` fichier.
- Exclure : `tar -czvf s.tar.gz --exclude='*.log' /chemin/`

**✅ Vérification** — `tar -tzvf` liste bien les fichiers ; une extraction test restaure les données.

**⚠️ Erreurs fréquentes** — L'option `f` doit être **juste avant** le nom du fichier. tar retire le `/` de tête par défaut (chemins relatifs à l'extraction). `z` obligatoire pour lire un `.tar.gz`.

*Réf. : man tar · IT-Connect.*
