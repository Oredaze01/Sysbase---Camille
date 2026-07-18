# TEL-03-P · FreePBX : installation
**ToIP · Procédure · ☐ ☐ ☐**

**Objectif** — Installer **FreePBX** (interface web de gestion d'Asterisk) pour administrer la ToIP sans éditer les fichiers.

**Prérequis** — Serveur dédié (ISO FreePBX Distro, ou install sur Linux) · IP fixe.

**Étapes**
1. Booter sur l'**ISO FreePBX Distro** (embarque Asterisk + FreePBX) ou installer les composants.
2. Suivre l'installation : disque, réseau, mot de passe root.
3. Au 1er accès web, définir le **compte admin** FreePBX.
4. Appliquer les **mises à jour** de modules.
5. Vérifier l'état d'Asterisk depuis le dashboard.

**✅ Vérification** — L'interface web FreePBX se charge ; le dashboard montre Asterisk actif.

**⚠️ Erreurs fréquentes** — IP non fixe → les postes perdent le serveur. Sauter les mises à jour de modules. Pare-feu bloquant SIP (5060) / RTP.

*Réf. : doc FreePBX · IT-Connect.*
