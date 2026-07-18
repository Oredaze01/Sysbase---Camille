# LIN-02-S · Fichiers et dossiers (commandes de base)
**Linux · Syntaxe · ☐ ☐ ☐**

**Objectif** — Se déplacer dans l'arborescence et manipuler fichiers / dossiers en ligne de commande.

**Prérequis** — Un terminal · la notion de chemin (voir FHS).

**Notions & commandes**
- Chemins : **absolu** part de `/` (`/etc/hosts`) · **relatif** part d'où on est. Raccourcis : `.` courant, `..` parent, `~` home.
- Se repérer : `pwd` (où suis-je) · `ls -l` (lister détaillé) · `cd <chemin>` (se déplacer).
- Créer : `mkdir <dossier>` · `touch <fichier>`.
- Copier / déplacer / renommer : `cp <src> <dst>` · `mv <src> <dst>`.
- Supprimer : `rm <fichier>` · `rm -r <dossier>`.
- Voir le contenu : `cat` · `less` · `head` · `tail`.

**✅ Vérification** — `ls` montre le résultat attendu ; `pwd` confirme l'emplacement.

**⚠️ Erreurs fréquentes** — `rm -r` est **irréversible** (pas de corbeille). `mv` / `cp` écrasent la cible sans prévenir. Espaces dans un nom → guillemets ou `\ `.

*Réf. : man ls · man cp · IT-Connect.*
