# VIRT-14-C · Virtualisation : concepts (VM vs conteneur, type 1/2)
**Virtualisation · Concept · ☐ ☐ ☐**

**C'est quoi ?** La **virtualisation** fait tourner plusieurs environnements isolés sur un même matériel, gérés par un **hyperviseur** (VM) ou un moteur de conteneurs.

**À quoi ça sert ?** Optimiser l'usage du matériel, isoler les services, déployer vite, faciliter sauvegardes et migrations.

**Comment ça marche**
- **Hyperviseur type 1** (bare-metal) : directement sur le matériel (Proxmox, ESXi, Hyper-V) → production.
- **Hyperviseur type 2** (hosted) : au-dessus d'un OS (VirtualBox, VMware Workstation) → poste de travail, tests.
- **VM** : virtualise le **matériel** → chaque VM a son **OS complet**. Très isolée mais lourde.
- **Conteneur** : virtualise l'**OS** → partage le **noyau** de l'hôte (Docker, LXC). Léger et rapide, isolation moindre.

**⚠️ Piège** — VM = OS complet (lourd, très isolé) · conteneur = partage le noyau (léger, isolation moindre). Type 1 pour la prod, type 2 pour le poste de travail.

*Réf. : IT-Connect · doc Proxmox / Docker.*
