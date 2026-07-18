# Mémos (fiches de révision TSSR)

Fiches de révision affichées via le bouton « Mémos ». Un sous-dossier par
**domaine** (nom complet), des fichiers nommés par **code** (`RES-01-C.md`).

## Où déposer chaque fiche

Le domaine est déduit du **préfixe du nom de fichier** (`RES-…` → Réseau IP), donc
range chaque fiche dans le dossier correspondant à son préfixe :

| Ton classeur | Dossier ici | Menu affiché |
|--------------|-------------|--------------|
| `RES/`  | `reseau-ip/`               | Réseau IP |
| `SEC/`  | `securite-des-acces/`      | Sécurité des accès |
| `LIN/`  | `linux/`                   | Linux |
| `WIN/`  | `windows-active-directory/`| Windows / Active Directory |
| `SUP/`  | `support-exploitation/`    | Support / exploitation |
| `SAV/`  | `sauvegarde/`              | Sauvegarde |
| `DEP/`  | `deploiement-des-postes/`  | Déploiement des postes |
| `VIRT/` | `virtualisation/`          | Virtualisation |
| `SCR/`  | `scripting/`               | Scripting |
| `MSG/`  | `messagerie/`              | Messagerie |
| `TEL/`  | `telephonie-toip/`         | Téléphonie / ToIP |

## Déduction automatique (aucun frontmatter requis)

À partir du **nom de fichier** `PREFIXE-NN-TYPE.md` et du **premier titre H1** :

- **Code** : `RES-01-C` (nom du fichier).
- **Domaine** : le préfixe (`RES` → « Réseau IP »).
- **Numéro** : ordre dans le sommaire (`01`, `02`, …).
- **Type** : lettre finale — `C` concept · `S` syntaxe · `P` procédure · `D` diagnostic.
- **Titre** : la partie du H1 après le « · »
  (`# RES-01-C · Système binaire…` → « Système binaire… »).

Tu n'as **rien à modifier** dans tes fiches. Les fiches « Cheatsheet … » (les `-S`)
restent ici dans les Mémos ; le bouton « Cheatsheets » utilisera un dossier séparé
(`content/cheatsheets/`) pour des versions plus complètes.

## PDF (optionnel)

PDF d'un domaine en téléchargement : dépose-le dans `public/memos-pdf/<slug>.pdf`
(ex. `public/memos-pdf/reseau-ip.pdf`).
