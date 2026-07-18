# VIRT-07-P · Proxmox : ajouter un volume LVM
**Virtualisation · Procédure · ☐ ☐ ☐**

**Objectif** — Utiliser **LVM** (ou **LVM-Thin**) comme stockage Proxmox pour les disques de VM / conteneurs.

**Prérequis** — Un disque libre · accès shell · notions LVM (cf. LIN-14).

**Étapes**
1. Préparer PV + VG : `pvcreate /dev/sdb` → `vgcreate vg_vm /dev/sdb`
2. *(LVM-Thin)* créer un thin pool : `lvcreate -L 100G -T vg_vm/thinpool` (ou via l'interface).
3. Déclarer : *Datacenter → Storage → Add → LVM* (ou **LVM-Thin**), choisir le VG / pool.
4. Choisir le contenu autorisé (Disk image, Container).
5. Créer une VM / CT en utilisant ce stockage.

**✅ Vérification** — Le stockage LVM apparaît ; `vgs` / `lvs` montrent le VG / pool ; un disque de VM s'y crée.

**⚠️ Erreurs fréquentes** — Confondre **LVM** (volumes classiques) et **LVM-Thin** (surallocation + snapshots). Réutiliser un VG déjà pris par le système. Oublier de définir le contenu autorisé du stockage.

*Réf. : pve.proxmox.com · IT-Connect.*
