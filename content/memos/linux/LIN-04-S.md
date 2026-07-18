# LIN-04-S · Éditeur nano (essentiel)
**Linux · Syntaxe · ☐ ☐ ☐**

**Objectif** — Éditer un fichier texte en console avec **nano** (simple, raccourcis affichés en bas de l'écran).

**Prérequis** — Un terminal (`nano` est souvent préinstallé, sinon `apt install nano`).

**Notions & commandes**
- Ouvrir : `nano <fichier>` (crée le fichier s'il n'existe pas).
- On tape **directement** (pas de mode comme vim). En bas, `^` = touche **Ctrl**.
- Enregistrer : `Ctrl+O` (Write Out) → valider le nom avec `Entrée`.
- Quitter : `Ctrl+X` (propose d'enregistrer si modifications).
- Couper / coller une ligne : `Ctrl+K` / `Ctrl+U`.
- Rechercher : `Ctrl+W` puis le motif.
- Aller à une ligne : `Ctrl+_` puis le numéro.

**✅ Vérification** — Après `Ctrl+O` puis `Ctrl+X`, le fichier contient les modifications (`cat <fichier>`).

**⚠️ Erreurs fréquentes** — Confondre `Ctrl+O` (enregistrer) et `Ctrl+X` (quitter). Oublier de valider le nom après `Ctrl+O`. **Si vim s'ouvre par surprise** (`visudo`, `crontab -e`, `git`…) : `Échap` puis `:q!` `Entrée` pour sortir sans rien casser.

*Réf. : man nano · IT-Connect.*
