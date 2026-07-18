# VIRT-13-S · Cheatsheet Proxmox CLI (qm, pct)
**Virtualisation · Syntaxe (cheatsheet) · ☐ ☐ ☐**

**VM — `qm`** *(KVM)*
- Lister : `qm list`
- Démarrer / arrêter : `qm start <vmid>` · `qm shutdown <vmid>` (propre) · `qm stop <vmid>` (brutal)
- Config : `qm config <vmid>` · `qm set <vmid> --memory 4096`
- Cloner : `qm clone <vmid> <newid>`

**Conteneurs LXC — `pct`**
- Lister : `pct list`
- Démarrer / arrêter : `pct start <ctid>` · `pct stop <ctid>`
- Entrer : `pct enter <ctid>` · Config : `pct config <ctid>`

**Stockage / cluster**
- Stockages : `pvesm status`
- État du cluster : `pvecm status`

**⚠️ Pièges** — **qm** = VM (KVM), **pct** = conteneurs (LXC), ne pas mélanger. `<vmid>` / `<ctid>` = l'ID numérique. `stop` = brutal, `shutdown` = propre (ACPI).

*Réf. : pve.proxmox.com · man qm · man pct.*
