# VIRT-03-P · VirtualBox : créer des VM en CLI
**Virtualisation · Procédure · ☐ ☐ ☐**

**Objectif** — Créer et piloter des VM en ligne de commande avec **VBoxManage**.

**Prérequis** — VirtualBox installé (`VBoxManage` dans le PATH).

**Étapes**
1. Créer + enregistrer : `VBoxManage createvm --name "VM1" --ostype Debian_64 --register`
2. RAM / CPU / réseau : `VBoxManage modifyvm "VM1" --memory 2048 --cpus 2 --nic1 nat`
3. Créer un disque : `VBoxManage createmedium disk --filename VM1.vdi --size 20000`
4. Attacher disque + ISO : via `storagectl` puis `storageattach`.
5. Démarrer : `VBoxManage startvm "VM1"` (ou `--type headless`).

**✅ Vérification** — `VBoxManage list vms` liste la VM ; elle démarre.

**⚠️ Erreurs fréquentes** — `--ostype` incorrect (lister avec `VBoxManage list ostypes`). Oublier d'attacher l'ISO d'installation. Se tromper de chemin pour le `.vdi`.

*Réf. : man VBoxManage · doc VirtualBox.*
