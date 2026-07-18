# LIN-26-P · Partage de fichiers Samba / NFS
**Linux · Procédure · ☐ ☐ ☐**

**Objectif** — Partager un dossier depuis Linux : **Samba** (vers Windows) ou **NFS** (entre Linux).

**Prérequis** — Droits root · dossier à partager · réseau OK.

**Samba (compatible Windows)**
1. `apt install samba`
2. Déclarer le partage dans `/etc/samba/smb.conf` (`[partage]`, `path`, `valid users`, `writable`).
3. Créer l'utilisateur Samba : `smbpasswd -a <user>`
4. `systemctl restart smbd` → accès Windows : `\\<ip>\partage`

**NFS (entre Linux)**
1. `apt install nfs-kernel-server`
2. Exporter dans `/etc/exports` : `/srv/partage 192.168.1.0/24(rw,sync,no_subtree_check)`
3. `exportfs -ra` puis `systemctl restart nfs-kernel-server`
4. Client : `mount <ip>:/srv/partage /mnt/nfs`

**✅ Vérification** — Samba : accès depuis Windows. NFS : `showmount -e <ip>` + montage OK.

**⚠️ Erreurs fréquentes** — Pare-feu (Samba `445`, NFS `2049`). Droits du dossier. Samba : utilisateur système ≠ utilisateur Samba (`smbpasswd`). NFS : plage IP mal définie dans `exports`.

*Réf. : doc Samba · man exports · IT-Connect.*
