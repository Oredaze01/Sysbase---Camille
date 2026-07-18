# LIN-14-C · LVM : concept PV / VG / LV
**Linux · Concept · ☐ ☐ ☐**

**C'est quoi ?** **LVM** (Logical Volume Manager) ajoute une couche d'abstraction entre les disques physiques et les systèmes de fichiers, pour gérer le stockage de façon **souple**.

**À quoi ça sert ?** Redimensionner, étendre ou déplacer des volumes **à chaud**, sans repartitionner — ce qu'on ne peut pas faire avec des partitions classiques.

**Comment ça marche (3 couches)**
- **PV** (Physical Volume) : un disque ou une partition initialisé pour LVM (`pvcreate`).
- **VG** (Volume Group) : un « pool » qui agrège un ou plusieurs PV (`vgcreate`).
- **LV** (Logical Volume) : découpé dans le VG, c'est **lui** qu'on formate et monte (`lvcreate`).
- Image : PV = briques · VG = tas de briques · LV = le mur qu'on construit (et qu'on peut agrandir).

**⚠️ Piège** — Un LV se **formate** (mkfs) et se **monte** comme une partition classique. Agrandir un LV n'agrandit pas tout seul le système de fichiers → il faut `resize2fs` / `xfs_growfs` derrière.

*Réf. : man lvm · IT-Connect.*
