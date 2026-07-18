# LIN-12-P · Systèmes de fichiers (formater / monter)
**Linux · Procédure · ☐ ☐ ☐**

**Objectif** — Préparer un disque : (partitionner), formater avec un système de fichiers, puis monter.

**Prérequis** — Un disque libre (`/dev/sdb`) · droits root.

**Étapes**
1. Identifier le disque : `lsblk` · `fdisk -l`
2. *(Option)* partitionner : `fdisk /dev/sdb` (ou `cfdisk`).
3. Formater : `mkfs.ext4 /dev/sdb1` (types courants : `ext4`, `xfs`, `vfat`).
4. Créer le point de montage : `mkdir /mnt/data`
5. Monter : `mount /dev/sdb1 /mnt/data` · persistant → `/etc/fstab` avec l'UUID (`blkid`).

**✅ Vérification** — `df -h` / `lsblk` montrent le montage ; l'écriture dans `/mnt/data` fonctionne.

**⚠️ Erreurs fréquentes** — Formater le **mauvais disque** (vérifier avec `lsblk` !). fstab erroné → blocage au boot (tester `mount -a` avant reboot). Monter sur un dossier **non vide** masque son contenu.

*Réf. : man mkfs · man fstab · IT-Connect.*
