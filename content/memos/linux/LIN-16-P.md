# LIN-16-P · LVM : formater et monter
**Linux · Procédure · ☐ ☐ ☐**

**Objectif** — Formater un volume logique LVM et le monter, de façon persistante.

**Prérequis** — Un LV créé (ex. `/dev/vg_data/lv_app`) · droits root.

**Étapes**
1. Formater le LV : `mkfs.ext4 /dev/vg_data/lv_app` (ou `xfs`).
2. Créer le point de montage : `mkdir /mnt/app`
3. Monter (temporaire) : `mount /dev/vg_data/lv_app /mnt/app`
4. Rendre persistant : ligne dans `/etc/fstab` avec l'UUID (`blkid`) ou le chemin du LV.
5. Tester la config : `mount -a` (aucune erreur).

**✅ Vérification** — `df -h` montre le volume monté sur `/mnt/app` ; après reboot, il est toujours monté.

**⚠️ Erreurs fréquentes** — Erreur dans `/etc/fstab` → le système peut refuser de booter (tester `mount -a` **avant** reboot). Formater le mauvais device. Oublier de créer le point de montage.

*Réf. : man mkfs · man fstab · IT-Connect.*
