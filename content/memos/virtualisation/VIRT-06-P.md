# VIRT-06-P · Proxmox : ajouter et monter un disque
**Virtualisation · Procédure · ☐ ☐ ☐**

**Objectif** — Ajouter un disque physique au nœud Proxmox et l'utiliser comme stockage.

**Prérequis** — Un disque supplémentaire installé · accès shell (SSH) au nœud · droits root.

**Étapes**
1. Repérer le disque : `lsblk` / `fdisk -l`
2. *(Option)* partitionner : `fdisk /dev/sdb`
3. Formater : `mkfs.ext4 /dev/sdb1`
4. Monter : `mkdir /mnt/disk2` → `mount /dev/sdb1 /mnt/disk2` ; persister via `/etc/fstab` (UUID `blkid`).
5. Déclarer le stockage : *Datacenter → Storage → Add → Directory* (chemin `/mnt/disk2`).

**✅ Vérification** — Le stockage apparaît dans l'interface ; on peut y créer des disques de VM ou stocker des ISO.

**⚠️ Erreurs fréquentes** — fstab erroné → nœud qui boote mal (tester `mount -a`). Type de contenu du stockage mal choisi (images / ISO / backups). Formater le mauvais disque.

*Réf. : pve.proxmox.com · IT-Connect.*
