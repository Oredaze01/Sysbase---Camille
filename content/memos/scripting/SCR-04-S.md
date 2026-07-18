# SCR-04-S · Personnaliser son shell (.bashrc)
**Scripting · Syntaxe · ☐ ☐ ☐**

**Objectif** — Personnaliser son environnement shell via `~/.bashrc` (alias, variables, prompt).

**Prérequis** — Un éditeur · accès à `~/.bashrc`.

**Éléments à configurer**
- **Alias** : `alias ll='ls -lh'` · `alias ..='cd ..'`
- **Variables d'env** : `export PATH="$PATH:/mon/chemin"` · `export EDITOR=nano`
- **Prompt** : personnaliser `PS1`.
- **Fonctions** utilitaires réutilisables.
- Appliquer sans se reconnecter : `source ~/.bashrc`.

**✅ Vérification** — Après `source ~/.bashrc`, les alias et variables sont actifs.

**⚠️ Erreurs fréquentes** — Modifier `.bashrc` puis oublier de `source` (ou rouvrir un terminal). Erreur de syntaxe → message à chaque ouverture. Ne pas confondre `.bashrc` (shell interactif) et `.bash_profile` (shell de login).

*Réf. : man bash · IT-Connect.*
