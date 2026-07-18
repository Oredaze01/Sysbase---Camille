# LIN-11-D · Récupérer un OS cassé
**Linux · Diagnostic · ☐ ☐ ☐**

**Symptôme** — La machine ne démarre plus normalement : écran GRUB, *emergency mode*, boucle de boot, ou invite de récupération.

**Vérifier dans l'ordre**
1. Le menu **GRUB** apparaît-il ? Sinon → bootloader / disque.
2. Tenter un **noyau précédent** ou le **mode recovery** dans GRUB.
3. Passage en *emergency / rescue mode* ? → souvent `/etc/fstab` erroné ou disque absent.
4. Rien ne monte → booter sur un **live USB** pour accéder au disque.

**Commandes de test**
- Erreurs du dernier boot : `journalctl -xb`
- Tester fstab / voir les UUID : `mount -a` · `blkid`
- Réparer un FS démonté : `fsck /dev/sdaX`
- Via live USB : `chroot` sur `/` puis `update-grub` / `grub-install`

**Cause probable → action**
- fstab faux → corriger `/etc/fstab` (comparer avec `blkid`).
- GRUB endommagé → réinstaller via chroot.
- FS corrompu → `fsck`.
- Mot de passe root oublié → recovery, remonter `/` en écriture, `passwd`.

**⚠️** — Toujours **sauvegarder** avant de toucher à fstab / GRUB, et noter l'erreur exacte affichée.

*Réf. : doc Debian · man fsck · IT-Connect.*
