# TEL-01-C · La ToIP / VoIP (concepts)
**ToIP · Concept · ☐ ☐ ☐**

**C'est quoi ?** La **VoIP** (Voice over IP) transporte la voix sur un réseau IP ; la **ToIP** (Telephony over IP) désigne la téléphonie d'entreprise bâtie entièrement sur IP.

**À quoi ça sert ?** Remplacer la téléphonie analogique / RTC par le réseau data : une seule infrastructure, coûts réduits, fonctions avancées.

**Comment ça marche**
- **SIP** (Session Initiation Protocol) : établit et gère les appels (**signalisation**).
- **RTP** (Real-time Transport Protocol) : transporte le **flux audio** une fois l'appel établi.
- **Codecs** : compressent la voix (G.711 qualité · G.729 économe en bande passante).
- **IPBX** : le standard téléphonique logiciel (ex. Asterisk) qui gère postes et appels.
- **Trunk SIP** : lien vers l'opérateur pour joindre l'extérieur (RTC).

**⚠️ Piège** — La voix est **sensible à la latence / gigue** → prévoir de la **QoS** (priorité au trafic voix). SIP = signalisation, RTP = la voix (deux flux distincts).

*Réf. : RFC 3261 · IT-Connect.*
