# MSG-02-P · Serveur iRedMail + client Thunderbird
**Messagerie · Procédure · ☐ ☐ ☐**

**Objectif** — Installer un serveur mail complet avec **iRedMail** et le tester avec **Thunderbird**.

**Prérequis** — Debian dédié avec **FQDN** · **DNS** (MX + A) configuré · ports mail ouverts.

**Étapes**
1. Régler le hostname / FQDN et le DNS (MX pointant vers le serveur).
2. Lancer le script **iRedMail** (installe Postfix, Dovecot, base, antispam, webmail).
3. Suivre l'assistant : domaine mail, mot de passe admin, composants.
4. Créer un compte via l'admin **iRedAdmin**.
5. Configurer **Thunderbird** : IMAP (993) + SMTP (587) + identifiants.

**✅ Vérification** — Thunderbird se connecte ; envoi / réception d'un mail de test OK (interne puis externe).

**⚠️ Erreurs fréquentes** — **MX / DNS** absents → pas de réception externe. FQDN incohérent. Port 25 souvent filtré par le FAI. Certificat auto-signé → avertissement.

*Réf. : doc iRedMail · IT-Connect.*
