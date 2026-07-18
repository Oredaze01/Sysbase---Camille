# LIN-13-C · RAID sous Linux
**Linux · Concept · ☐ ☐ ☐**

**C'est quoi ?** Le **RAID** (Redundant Array of Independent Disks) combine plusieurs disques en un ensemble pour la **redondance** et/ou la **performance**. Sous Linux : RAID logiciel via `mdadm`.

**À quoi ça sert ?** Tolérer la panne d'un disque (disponibilité) ou accélérer les accès, sans carte matérielle dédiée.

**Comment ça marche (niveaux)**
- **RAID 0** (striping) : données réparties sur 2+ disques → rapide, **aucune** redondance (1 disque HS = tout perdu).
- **RAID 1** (miroir) : copie identique sur 2 disques → tolère 1 panne, capacité = 1 disque.
- **RAID 5** : 3+ disques, parité répartie → tolère 1 panne, bon compromis capacité.
- **RAID 6** : double parité → tolère 2 pannes. **RAID 10** : miroir + stripe (4+ disques).
- Outil : `mdadm --create` · état : `cat /proc/mdstat`.

**⚠️ Piège** — Le RAID **n'est pas une sauvegarde** (une suppression ou corruption se réplique aussitôt). RAID 0 = zéro sécurité malgré le nom. Prévoir un disque de secours (*spare*).

*Réf. : man mdadm · IT-Connect.*
