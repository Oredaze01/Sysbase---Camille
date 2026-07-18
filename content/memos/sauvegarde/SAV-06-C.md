# SAV-06-C · Types de sauvegarde (complète, incrémentale, différentielle)
**Sauvegarde · Concept · ☐ ☐ ☐**

**C'est quoi ?** Les stratégies de sauvegarde selon ce qu'on copie à chaque passage : **complète**, **incrémentale**, **différentielle**.

**À quoi ça sert ?** Arbitrer entre espace de stockage, durée de sauvegarde et rapidité de restauration.

**Comment ça marche**
- **Complète (Full)** : copie **tout** à chaque fois. Restauration simple (1 archive), mais lente et volumineuse.
- **Incrémentale** : copie ce qui a changé **depuis la dernière sauvegarde** (quelle qu'elle soit). Légère, mais restauration = Full + **toutes** les incrémentales dans l'ordre.
- **Différentielle** : copie ce qui a changé **depuis la dernière Full**. Restauration = Full + **la dernière** différentielle.
- **Règle 3-2-1** : 3 copies · 2 supports différents · 1 hors site.
- **RPO** = perte de données max tolérée (→ fréquence) · **RTO** = temps max pour restaurer.

**⚠️ Piège** — Incrémentale = chaîne fragile (une archive manquante casse tout). Une sauvegarde **jamais testée** en restauration ne compte pas. Le RAID **n'est pas** une sauvegarde.

*Réf. : ANSSI · IT-Connect.*
