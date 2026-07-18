# LIN-18-P · LVM : réduire sans corrompre le FS
**Linux · Procédure · ☐ ☐ ☐**

**Objectif** — Réduire un volume logique LVM **sans perdre de données** (opération à risque : l'ordre est impératif).

**Prérequis** — **Sauvegarde faite** · FS réductible (`ext4` oui, **`xfs` non**) · droits root.

**Étapes (ordre critique)**
1. **Sauvegarder** les données (filet de sécurité).
2. Démonter : `umount /mnt/app`
3. Vérifier le FS : `e2fsck -f /dev/vg_data/lv_app`
4. Réduire le **FS d'abord** : `resize2fs /dev/vg_data/lv_app 8G`
5. Réduire le **LV ensuite** (même taille) : `lvreduce -L 8G /dev/vg_data/lv_app`
6. Remonter : `mount /mnt/app`

**✅ Vérification** — `lvs` et `df -h` montrent la nouvelle taille ; les données sont intactes.

**⚠️ Erreurs fréquentes** — **Ordre inversé = corruption** : on réduit le **FS avant** le LV (l'inverse de l'agrandissement). LV plus petit que le FS → perte de données. `xfs` ne se réduit pas. Sûr : `lvreduce -r -L 8G …` gère FS + LV dans le bon ordre.

*Réf. : man lvreduce · man resize2fs · IT-Connect.*
