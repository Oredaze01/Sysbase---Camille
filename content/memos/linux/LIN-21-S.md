# LIN-21-S · Cheatsheet permissions
**Linux · Syntaxe (cheatsheet) · ☐ ☐ ☐**

**Voir**
- `ls -l` (affiche `-rwxr-xr--` + propriétaire + groupe)

**Changer les droits (chmod)**
- Octal : `chmod 755 <f>` · `chmod 644 <f>`
- Symbolique : `chmod u+x <f>` · `chmod g-w <f>` · `chmod o=r <f>`
- Récursif : `chmod -R 755 <dir>`

**Changer propriétaire / groupe**
- `chown user <f>` · `chown user:groupe <f>` · `chgrp groupe <f>`
- Récursif : `chown -R user:groupe <dir>`

**Droits spéciaux**
- SUID : `chmod u+s <f>` · SGID : `chmod g+s <dir>` · sticky : `chmod +t <dir>`

**⚠️ Pièges** — `755` dossiers / exécutables, `644` fichiers. `chmod -R` met `x` partout (attention aux fichiers). `root` outrepasse toutes les permissions.

*Réf. : man chmod · man chown · IT-Connect.*
