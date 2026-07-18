# RES-10-P · DHCP sur Windows Server
**Réseau IP · Procédure · ☐ ☐ ☐**

**Objectif** — Installer le rôle DHCP sur Windows Server et distribuer une config IP à un sous-réseau.

**Prérequis** — Serveur à **IP fixe** · droits admin · en domaine, compte habilité à autoriser le serveur dans l'AD.

**Étapes**
1. *Server Manager* → **Add Roles and Features** → cocher **DHCP Server** → installer. *(CLI : `Install-WindowsFeature DHCP -IncludeManagementTools`.)*
2. Post-déploiement → **Complete DHCP Configuration** (autorise le serveur dans l'AD).
3. Console **DHCP** → clic droit *IPv4* → **New Scope** : nom, plage début-fin, masque.
4. Renseigner exclusions et durée de bail, puis les **options** : `003` routeur · `006` DNS · `015` domaine.
5. **Activer** l'étendue.

**✅ Vérification** — Côté client : `ipconfig /all` montre une IP de la plage + le serveur DHCP. Console → **Address Leases** liste le bail attribué.

**⚠️ Erreurs fréquentes** — Serveur non **autorisé** dans l'AD → ne distribue rien. Options 003/006 oubliées → client sans passerelle ni DNS. Étendue laissée non activée.

*Réf. : Microsoft Learn · IT-Connect.*
