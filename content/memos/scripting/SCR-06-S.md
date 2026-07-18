# SCR-06-S · PowerShell : arborescence et fichiers
**Scripting · Syntaxe · ☐ ☐ ☐**

**Objectif** — Naviguer et manipuler fichiers / dossiers en PowerShell.

**Prérequis** — Une console PowerShell.

**Commandes**
- Se repérer : `Get-Location` (pwd) · `Set-Location <chemin>` (cd).
- Lister : `Get-ChildItem` (ls / dir) · `-Recurse` (récursif).
- Créer : `New-Item -ItemType Directory -Name dossier` · `New-Item fichier.txt`.
- Copier / déplacer / supprimer : `Copy-Item` · `Move-Item` · `Remove-Item`.
- Lire : `Get-Content fichier.txt` · Écrire : `Set-Content` / `Add-Content`.

**✅ Vérification** — `Get-ChildItem` reflète les opérations ; le fichier contient le bon contenu.

**⚠️ Erreurs fréquentes** — `Remove-Item -Recurse` supprime tout (irréversible). Les alias (`ls`, `cp`) n'ont pas les mêmes options qu'en Linux. Chemins avec espaces → guillemets.

*Réf. : Microsoft Learn · IT-Connect.*
