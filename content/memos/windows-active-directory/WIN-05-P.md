# WIN-05-P · AD : installation en PowerShell sur Server Core
**Windows / AD · Procédure · ☐ ☐ ☐**

**Objectif** — Installer et promouvoir un contrôleur de domaine en ligne de commande (PowerShell), typiquement sur **Server Core** (sans interface graphique).

**Prérequis** — Windows Server Core · **IP fixe** · nom de machine défini · droits admin.

**Étapes**
1. Installer le rôle : `Install-WindowsFeature AD-Domain-Services -IncludeManagementTools`
2. Promouvoir en nouvelle forêt : `Install-ADDSForest -DomainName "entreprise.local" -InstallDNS`
3. Saisir le mot de passe **DSRM** demandé.
4. Le serveur **redémarre** automatiquement.

**✅ Vérification** — `Get-ADDomain` renvoie les infos du domaine ; les services `NTDS` et `ADWS` sont démarrés.

**⚠️ Erreurs fréquentes** — Oublier `-InstallDNS`. IP dynamique. Confondre `Install-WindowsFeature` (le rôle) et `Install-ADDSForest` (la promotion). Sur Server Core, **tout** passe par PowerShell (pas de GUI).

*Réf. : Microsoft Learn · IT-Connect.*
