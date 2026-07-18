# DEP-02-P · Installation du rôle WDS
**Déploiement · Procédure · ☐ ☐ ☐**

**Objectif** — Installer et configurer le rôle **WDS** pour déployer des images par le réseau.

**Prérequis** — Windows Server (souvent en domaine) · DHCP sur le réseau · espace disque pour les images · droits admin.

**Étapes**
1. *Server Manager* → **Add Roles** → **Windows Deployment Services** → installer.
2. Configurer le serveur WDS (dossier *RemoteInstall*, mode de réponse aux clients).
3. Ajouter les images : **boot** (`boot.wim`) et **installation** (`install.wim`) depuis l'ISO Windows.
4. Régler le PXE : répondre à tous les clients, ou seulement aux connus.

**✅ Vérification** — Le service WDS est démarré ; un client PXE reçoit le menu de démarrage réseau.

**⚠️ Erreurs fréquentes** — DHCP et WDS sur des serveurs distincts → régler les **options DHCP 66/67** (ou IP Helper). Oublier d'ajouter l'image de **boot**. VLAN qui ne laisse pas passer le PXE.

*Réf. : Microsoft Learn · IT-Connect.*
