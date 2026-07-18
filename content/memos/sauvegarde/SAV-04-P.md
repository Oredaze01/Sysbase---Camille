# SAV-04-P · Bareos : appliquer une politique de sauvegarde
**Sauvegarde · Procédure · ☐ ☐ ☐**

**Objectif** — Définir et planifier une politique de sauvegarde dans Bareos (quoi, quand, quel type, rétention).

**Prérequis** — Bareos installé (DIR + SD + catalogue) · File Daemon sur les clients · accès bconsole.

**Étapes**
1. Définir un **FileSet** : les répertoires à sauvegarder (et exclusions).
2. Définir un **Schedule** : ex. *Full* le dimanche, *Incremental* en semaine.
3. Créer un **Job** : client (FD) + FileSet + Schedule + Storage + Pool.
4. Configurer le **Pool** et la **rétention** (durée de conservation des volumes).
5. `reload` dans bconsole, puis job de test avec `run`.

**✅ Vérification** — `status director` / `list jobs` montrent les jobs ; un `run` aboutit ; une **restauration test** fonctionne.

**⚠️ Erreurs fréquentes** — Politique sans **restauration testée** = fausse sécurité. Rétention trop courte → sauvegardes perdues. Oublier le `reload` après modif. Enchaînement Full / Incremental / Differential mal pensé.

*Réf. : doc Bareos · IT-Connect.*
