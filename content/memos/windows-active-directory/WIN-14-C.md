# WIN-14-C · Disques dynamiques et RAID (Windows)
**Windows / AD · Concept · ☐ ☐ ☐**

**C'est quoi ?** Sous Windows, un disque peut être **basique** (partitions classiques) ou **dynamique** (volumes gérés par Windows, permettant le RAID logiciel).

**À quoi ça sert ?** Créer des volumes couvrant plusieurs disques, avec tolérance de panne ou performance, sans carte RAID matérielle.

**Comment ça marche**
- **Disque basique** : partitions primaires / étendues classiques.
- **Disque dynamique** : volumes **simple**, **fractionné** (spanned), **agrégé par bandes** (RAID 0), **en miroir** (RAID 1), **RAID 5**.
- Géré via **Gestion des disques** (`diskmgmt.msc`) ou **DiskPart** (CLI).
- Miroir (RAID 1) = 2 disques, tolère 1 panne · RAID 5 = 3+ disques, parité.

**⚠️ Piège** — Les disques dynamiques sont **dépréciés** au profit des **Storage Spaces** (espaces de stockage) sur les versions récentes. Le RAID logiciel Windows n'égale pas un RAID matériel en perf. RAID ≠ sauvegarde.

*Réf. : Microsoft Learn · IT-Connect.*
