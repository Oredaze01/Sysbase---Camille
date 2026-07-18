# LIN-20-S · Cheatsheet navigation & fichiers
**Linux · Syntaxe (cheatsheet) · ☐ ☐ ☐**

**Naviguer**
- `pwd` (où suis-je) · `cd <dir>` · `cd ..` (parent) · `cd ~` (home) · `cd -` (précédent)

**Lister**
- `ls` · `ls -l` (détaillé) · `ls -a` (cachés) · `ls -lh` (tailles lisibles) · `ls -lt` (par date)

**Créer / supprimer**
- `mkdir <dir>` · `mkdir -p a/b/c` (arbo) · `touch <fichier>`
- `rm <f>` · `rm -r <dir>` · `rmdir <dir vide>`

**Copier / déplacer**
- `cp <src> <dst>` · `cp -r <dir>` · `mv <src> <dst>` (déplace ou renomme)

**Chercher**
- Fichiers : `find /chemin -name "*.log"` · `find . -type d`
- Dans le contenu : `grep "motif" <f>` · `grep -r "motif" .`

**Voir le contenu**
- `cat` · `less` (pager) · `head -n 20` · `tail -n 20` · `tail -f` (suivre)

**⚠️ Pièges** — `rm -r` irréversible. Pour `find`, le chemin vient **avant** les critères. `grep -r` pour fouiller récursivement.

*Réf. : man ls · man find · IT-Connect.*
