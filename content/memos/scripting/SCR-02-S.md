# SCR-02-S · Bash : mes premiers scripts
**Scripting · Syntaxe · ☐ ☐ ☐**

**Objectif** — Écrire un script Bash simple, structuré et exécutable.

**Prérequis** — Un éditeur (nano) · les bases du shell.

**Structure**
1. Shebang : `#!/bin/bash`
2. Lire une saisie : `read -p "Nom : " nom`
3. Afficher : `echo "Bonjour $nom"`
4. Condition : `if [ "$nom" = "root" ]; then echo "admin"; fi`
5. Rendre exécutable et lancer : `chmod +x script.sh` → `./script.sh`

**✅ Vérification** — Le script s'exécute sans erreur ; `bash -n script.sh` vérifie la syntaxe **sans** l'exécuter.

**⚠️ Erreurs fréquentes** — Oublier le shebang ou le `chmod +x`. Espaces obligatoires dans `[ ... ]`. `$?` = code retour de la dernière commande (`0` = succès).

*Réf. : man bash · IT-Connect.*
