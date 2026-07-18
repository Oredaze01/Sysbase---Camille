# RES-23-S · Cheatsheet réseau Linux
**Réseau IP · Syntaxe (cheatsheet) · ☐ ☐ ☐**

**Afficher**
- IP / interfaces : `ip addr` (`ip a`)
- Table de routage : `ip route` (`ip r`)
- État des liens : `ip link`
- Ports en écoute / connexions : `ss -tuln`
- Cache ARP (voisins) : `ip neigh`

**Configurer (à chaud, non persistant)**
- Ajouter une IP : `ip addr add 192.168.1.10/24 dev eth0`
- Monter / couper une interface : `ip link set eth0 up|down`
- Ajouter une route : `ip route add 10.0.0.0/24 via 192.168.1.1`
- Route par défaut : `ip route add default via 192.168.1.1`

**Tester / diagnostiquer**
- Connectivité : `ping <ip>`
- Chemin réseau : `traceroute <hôte>` / `tracepath <hôte>`

**⚠️ Pièges** — `ip addr add` est **volatile** (perdu au reboot → config dans `/etc/network/interfaces` ou Netplan). `ifconfig` / `route` / `netstat` sont obsolètes → préférer `ip` et `ss`.

*Réf. : man ip · man ss · IT-Connect.*
