# LIN-24-S · Cheatsheet LVM
**Linux · Syntaxe (cheatsheet) · ☐ ☐ ☐**

**Afficher**
- Résumés : `pvs` · `vgs` · `lvs`
- Détail : `pvdisplay` · `vgdisplay` · `lvdisplay`

**PV (disques)**
- `pvcreate /dev/sdb` · `pvremove /dev/sdb`

**VG (groupe)**
- `vgcreate vg /dev/sdb` · `vgextend vg /dev/sdc` · `vgremove vg`

**LV (volume)**
- `lvcreate -L 10G -n lv vg` · `lvcreate -l 100%FREE -n lv vg` · `lvremove /dev/vg/lv`

**Redimensionner**
- Agrandir : `lvextend -r -L +5G /dev/vg/lv` (`-r` = FS aussi)
- Réduire : `lvreduce -r -L 8G /dev/vg/lv`
- Snapshot : `lvcreate -L 2G -s -n snap /dev/vg/lv`

**⚠️ Pièges** — `-r` redimensionne le FS avec le LV. Agrandir → FS **après** ; réduire → FS **avant**. Toujours sauvegarder avant une réduction.

*Réf. : man lvm · man lvcreate · IT-Connect.*
