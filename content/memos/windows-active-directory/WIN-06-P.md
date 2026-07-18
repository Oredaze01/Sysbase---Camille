# WIN-06-P · Joindre un poste au domaine
**Windows / AD · Procédure · ☐ ☐ ☐**

**Objectif** — Rattacher un poste client à un domaine AD pour qu'il utilise les comptes et les stratégies du domaine.

**Prérequis** — DC opérationnel · le client a pour **DNS l'IP du DC** · compte autorisé à joindre · réseau OK.

**Étapes**
1. Sur le client : régler le **DNS** de la carte réseau sur l'IP du DC.
2. *Paramètres → Système → Renommer ce PC (avancé)* → **Modifier** → **Domaine** → `entreprise.local`.
3. S'authentifier avec un compte du domaine habilité.
4. Message de bienvenue → **redémarrer**.
5. À l'ouverture : « Autre utilisateur » → `DOMAINE\user`.

**✅ Vérification** — L'ordinateur apparaît dans **ADUC** (conteneur *Computers*) ; `systeminfo | findstr /i domain` montre le domaine ; session avec un compte AD OK.

**⚠️ Erreurs fréquentes** — DNS du client sur la box au lieu du DC → jonction impossible. Horloge décalée (> 5 min) → Kerberos échoue. Compte sans droit de jonction.

*Réf. : Microsoft Learn · IT-Connect.*
