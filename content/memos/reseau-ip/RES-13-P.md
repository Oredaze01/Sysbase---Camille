# RES-13-P · DNS sur Windows Server
**Réseau IP · Procédure · ☐ ☐ ☐**

**Objectif** — Installer le rôle DNS et créer une zone qui résout les noms du réseau.

**Prérequis** — Serveur à **IP fixe** · droits admin · souvent installé avec le rôle ADDS.

**Étapes**
1. *Server Manager* → **Add Roles** → **DNS Server** → installer. *(CLI : `Install-WindowsFeature DNS -IncludeManagementTools`.)*
2. Console **DNS** → **Forward Lookup Zones** → *New Zone* → zone principale (`exemple.local`).
3. *(Option)* **Reverse Lookup Zone** pour la résolution inverse (PTR).
4. Ajouter les enregistrements : **A** (hôte→IP), **CNAME** (alias), **MX** (mail).
5. **Forwarders** (redirecteurs) vers un DNS public / FAI pour résoudre l'externe.

**✅ Vérification** — `nslookup <nom> <ip_du_serveur_dns>` renvoie la bonne IP ; le ping par nom fonctionne.

**⚠️ Erreurs fréquentes** — Clients ne pointant pas vers ce DNS (→ option DHCP `006`). Pas de forwarder → résolution Internet KO. Zone reverse oubliée.

*Réf. : Microsoft Learn · IT-Connect.*
