# MSG-01-C · Bases du courrier électronique (SMTP / IMAP / POP)
**Messagerie · Concept · ☐ ☐ ☐**

**C'est quoi ?** Les protocoles qui font marcher l'email : **SMTP** pour **envoyer / acheminer**, **IMAP** et **POP** pour **relever** (lire) les messages.

**À quoi ça sert ?** Comprendre le trajet d'un mail et configurer correctement un client ou un serveur.

**Comment ça marche**
- **SMTP** (ports 25 / 587) : transporte le mail vers le serveur, puis de serveur à serveur.
- **POP** (110 / 995) : télécharge les mails sur l'appareil et les **supprime** du serveur (par défaut).
- **IMAP** (143 / 993) : **synchronise** ; les mails restent sur le serveur (multi-appareils).
- **MX** : l'enregistrement DNS qui désigne le serveur mail d'un domaine.
- Sécurité : STARTTLS / SSL + **SPF / DKIM / DMARC** contre l'usurpation.

**⚠️ Piège** — **POP** = 1 appareil (supprime du serveur) · **IMAP** = multi-appareils (synchro). SMTP **envoie**, IMAP/POP **relèvent** : rôles distincts.

*Réf. : RFC 5321 / 3501 · IT-Connect.*
