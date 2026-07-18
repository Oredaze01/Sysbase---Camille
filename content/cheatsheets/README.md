# Cheatsheets

Ce dossier contient les **grandes cheatsheets** affichées via le bouton
« Cheatsheets » du site. Ici, **un fichier = une cheatsheet = un sujet complet**
(contrairement aux Mémos qui sont découpés en petites fiches).

## Comment ajouter une cheatsheet

Dépose un fichier `.md` par sujet, directement dans ce dossier :

```
cheatsheets/
  bash.md
  powershell.md
  glpi.md
  freepbx.md
  active-directory.md
  ...
```

## Format

Frontmatter en tête, idéalement titre + une courte description :

```markdown
---
title: "Bash — cheatsheet"
description: "Commandes, redirections, boucles et raccourcis Bash essentiels."
---

# Bash

## Navigation
...
```

> Sans frontmatter, le premier titre `# H1` sert de titre automatiquement.
> Les cheatsheets étant longues, un sommaire interne (liste des sections) et un
> bouton « ↑ Haut de page » sont ajoutés automatiquement à l'affichage.
