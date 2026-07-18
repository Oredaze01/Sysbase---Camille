# LIN-25-P · Configurer une IP fixe (Debian / Netplan)
**Linux · Procédure · ☐ ☐ ☐**

**Objectif** — Attribuer une IP fixe à une interface, de façon persistante.

**Prérequis** — Droits root · IP / masque / passerelle / DNS connus · nom de l'interface (`ip a`).

**Debian — `/etc/network/interfaces`**
```
auto ens33
iface ens33 inet static
  address 192.168.1.10/24
  gateway 192.168.1.1
  dns-nameservers 192.168.1.1
```
Appliquer : `systemctl restart networking`

**Ubuntu — Netplan (`/etc/netplan/*.yaml`)** : définir `addresses`, `routes` (gateway), `nameservers`, puis `netplan apply`.

**✅ Vérification** — `ip a` montre l'IP ; ping passerelle + DNS OK.

**⚠️ Erreurs fréquentes** — Netplan **sensible à l'indentation** (YAML). Nom d'interface erroné (`ens33` vs `eth0`). Passerelle / DNS oubliés → pas d'Internet. Conflit avec NetworkManager.

*Réf. : man interfaces · doc Netplan · IT-Connect.*
