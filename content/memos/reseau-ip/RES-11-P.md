# RES-11-P · DHCP sur Linux Debian
**Réseau IP · Procédure · ☐ ☐ ☐**

**Objectif** — Installer et configurer un serveur DHCP sur Debian (paquet `isc-dhcp-server`).

**Prérequis** — Debian à **IP fixe** sur l'interface qui dessert le réseau · droits root · plage, passerelle et DNS connus.

**Étapes**
1. Installer : `apt install isc-dhcp-server`
2. Déclarer le sous-réseau dans `/etc/dhcp/dhcpd.conf` (exemple ci-dessous).
3. Interface d'écoute → `/etc/default/isc-dhcp-server` : `INTERFACESv4="eth0"`.
4. Redémarrer : `systemctl restart isc-dhcp-server`

Exemple `dhcpd.conf` :
```
subnet 192.168.10.0 netmask 255.255.255.0 {
  range 192.168.10.50 192.168.10.150;
  option routers 192.168.10.1;
  option domain-name-servers 192.168.10.1;
}
```

**✅ Vérification** — `systemctl status isc-dhcp-server` = **active (running)** ; baux dans `/var/lib/dhcp/dhcpd.leases` ; logs via `journalctl -u isc-dhcp-server`.

**⚠️ Erreurs fréquentes** — Point-virgule manquant dans `dhcpd.conf` → le service refuse de démarrer. Mauvaise interface d'écoute. Deux serveurs DHCP sur le même LAN → conflits.

*Réf. : man dhcpd.conf · doc Debian · IT-Connect.*
