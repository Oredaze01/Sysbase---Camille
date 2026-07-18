# RES-25-C · Cisco IOS : les modes et la navigation
**Réseau IP · Concept · ☐ ☐ ☐**

**C'est quoi ?** **IOS** (Internetwork Operating System) est le système des équipements Cisco. On le pilote en ligne de commande via des **modes** hiérarchiques, chacun avec ses droits et son invite (*prompt*).

**À quoi ça sert ?** Séparer consultation, administration et configuration → on ne configure pas depuis n'importe où, ce qui limite les erreurs.

**Comment ça marche**
- **User EXEC** `Router>` : consultation de base → `enable` pour monter.
- **Privileged EXEC** `Router#` : `show` complets, admin → `configure terminal` pour configurer.
- **Global config** `Router(config)#` : configuration de l'équipement.
- **Sous-modes** : `(config-if)#` interface · `(config-line)#` console / vty…
- Navigation : `exit` remonte d'un cran · `end` (ou Ctrl+Z) revient au privilégié · `do <cmd>` lance une commande EXEC depuis la config.

**⚠️ Piège** — La config active vit en **running-config** (RAM, volatile) → `write` pour la garder au reboot. `?` = aide, `Tab` = autocomplétion. Le **prompt indique toujours le mode**.

*Réf. : Cisco · IT-Connect.*
