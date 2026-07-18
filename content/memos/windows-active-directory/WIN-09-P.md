# WIN-09-P · GPO : créer et appliquer
**Windows / AD · Procédure · ☐ ☐ ☐**

**Objectif** — Créer une GPO, y définir un paramètre, et la lier à une OU pour l'appliquer.

**Prérequis** — DC avec GPMC · une OU contenant les objets cibles · droits admin.

**Étapes**
1. Ouvrir la **GPMC** (`gpmc.msc`).
2. Clic droit sur l'**OU** cible → **Create a GPO… and Link it here** → nommer.
3. Clic droit sur la GPO → **Edit** → Configuration ordinateur / utilisateur → régler le paramètre.
4. Fermer l'éditeur (la GPO est active car liée).
5. Sur un client : `gpupdate /force` pour l'appliquer sans attendre.

**✅ Vérification** — `gpresult /r` (côté client) liste la GPO comme appliquée ; le paramètre est effectif.

**⚠️ Erreurs fréquentes** — Créer la GPO sans la **lier**. Mauvais volet (ordinateur vs utilisateur). Attendre l'actualisation auto (~90 min) au lieu de `gpupdate /force`. Objets hors de l'OU liée.

*Réf. : Microsoft Learn · IT-Connect.*
