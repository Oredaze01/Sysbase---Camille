# LIN-15-P · LVM : créer le volume
**Linux · Procédure · ☐ ☐ ☐**

**Objectif** — Créer un volume logique (LV) LVM à partir d'un ou plusieurs disques.

**Prérequis** — Un ou plusieurs disques / partitions libres (`/dev/sdb`…) · droits root · `lvm2` installé.

**Étapes**
1. Initialiser le(s) disque(s) en **PV** : `pvcreate /dev/sdb`
2. Créer un **VG** qui agrège les PV : `vgcreate vg_data /dev/sdb`
3. Créer un **LV** dans le VG : `lvcreate -L 10G -n lv_app vg_data` (ou `-l 100%FREE`)
4. Le volume apparaît sous `/dev/vg_data/lv_app` (= `/dev/mapper/vg_data-lv_app`).

**✅ Vérification** — `pvs`, `vgs`, `lvs` affichent PV / VG / LV ; le device `/dev/vg_data/lv_app` existe.

**⚠️ Erreurs fréquentes** — Lancer `pvcreate` sur un disque **contenant des données** (écrase). Confondre `-L` (taille absolue, ex. `10G`) et `-l` (extents / pourcentage). Le LV doit ensuite être **formaté puis monté** (fiche suivante).

*Réf. : man lvcreate · IT-Connect.*
