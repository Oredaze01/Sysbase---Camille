# VIRT-04-P · Proxmox : installation
**Virtualisation · Procédure · ☐ ☐ ☐**

**Objectif** — Installer **Proxmox VE** (hyperviseur de **type 1**, bare-metal, directement sur le matériel) sur un serveur.

**Prérequis** — Serveur avec virtualisation activée · ISO Proxmox VE · IP fixe prévue.

**Étapes**
1. Booter sur l'ISO Proxmox VE → installateur graphique.
2. Accepter, choisir le disque cible, définir pays / clavier / fuseau.
3. Mot de passe **root** + email, puis **réseau** : IP fixe, passerelle, DNS, FQDN.
4. Installer, redémarrer, **retirer l'ISO**.
5. Accéder à l'interface web : `https://<ip>:8006` (login root / PAM).

**✅ Vérification** — L'interface web répond sur le port **8006** ; le nœud apparaît « online ».

**⚠️ Erreurs fréquentes** — Virtualisation désactivée (VT-x / AMD-V). Oublier de retirer l'ISO → reboot en boucle sur l'installateur. FQDN / IP erronés (pénible à changer ensuite). Certificat auto-signé → avertissement navigateur (normal).

*Réf. : pve.proxmox.com · IT-Connect.*
