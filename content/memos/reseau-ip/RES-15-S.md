# RES-15-S · Requêter le DNS (dig)
**Réseau IP · Syntaxe · ☐ ☐ ☐**

**Objectif** — Interroger un serveur DNS pour diagnostiquer la résolution de noms.

**Prérequis** — Paquet installé : `apt install dnsutils` (fournit `dig`).

**Commandes courantes**
- `dig exemple.fr` → enregistrement **A** (IPv4).
- `dig exemple.fr MX` / `AAAA` / `NS` → mail / IPv6 / serveurs de noms.
- `dig @8.8.8.8 exemple.fr` → interroger **un serveur précis**.
- `dig -x 8.8.8.8` → résolution **inverse** (IP→nom, PTR).
- `dig +short exemple.fr` → réponse épurée (juste l'IP).
- `dig +trace exemple.fr` → suit la résolution **depuis la racine**.

**✅ Lecture / vérification** — La **ANSWER SECTION** contient la réponse ; `status: NOERROR` = OK, `NXDOMAIN` = nom inexistant.

**⚠️ Erreurs fréquentes** — Sans `@serveur`, `dig` utilise le résolveur de `/etc/resolv.conf` : pour tester un serveur donné, forcer `@ip`. Ne pas confondre sortie complète et `+short`.

*Réf. : man dig · IT-Connect.*
