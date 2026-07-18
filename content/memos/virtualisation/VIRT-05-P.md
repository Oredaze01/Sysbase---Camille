# VIRT-05-P · Proxmox : mise en place de VM
**Virtualisation · Procédure · ☐ ☐ ☐**

**Objectif** — Créer une machine virtuelle (KVM) dans Proxmox.

**Prérequis** — Proxmox installé · une ISO d'OS uploadée dans un **stockage**.

**Étapes**
1. Uploader l'ISO : *storage (local) → ISO Images → Upload*.
2. **Create VM** : nom, ID.
3. **OS** : choisir l'ISO · **System** : BIOS / UEFI.
4. **Disks** (taille, stockage) · **CPU** (cœurs) · **Memory** (RAM) · **Network** (bridge `vmbr0`).
5. Finaliser → **Start** → ouvrir la **console** (noVNC) pour installer l'OS.

**✅ Vérification** — La VM démarre sur l'ISO ; la console affiche l'installateur ; après install, la VM boote seule.

**⚠️ Erreurs fréquentes** — Oublier de retirer l'ISO après install (reboot sur l'installateur). Bridge réseau absent (`vmbr0`). RAM / disque sous-dimensionnés.

*Réf. : pve.proxmox.com · IT-Connect.*
