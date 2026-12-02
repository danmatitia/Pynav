---
key: "boat-network"
lang: "fr"
slug: "reseau-bord-pypilot-passerelle-pynav"
title: "Un seul réseau pour tout connecter"
description: "Reliez pypilot, votre passerelle NMEA et PyNav au réseau du bord. Une méthode pas à pas pour retrouver vos appareils et vérifier leurs connexions."
related: ["instruments-phone", "wifi", "connect"]
---

*Par l’équipe PyNav · 2 décembre 2026 · Environ 5 minutes de lecture*

Le téléphone reçoit les instruments lorsqu’il rejoint le Wi-Fi de la passerelle. Mais pour retrouver pypilot, il faut changer de réseau. Cette gymnastique peut vite compliquer une installation pourtant bien équipée.

**Un réseau de bord commun permet au téléphone, à la passerelle et à pypilot de se joindre sans changer de Wi-Fi.** Vous gardez accès aux différentes connexions depuis PyNav, à condition de configurer les adresses et les services correspondants.

## Trois appareils, un même point de rencontre

Le routeur crée le réseau local. La passerelle y transmet les données des instruments. Pypilot y expose ses services. Le téléphone rejoint ce même réseau pour communiquer avec chacun.

<div class="network-diagram" role="group" aria-label="Schéma du réseau local du bateau">
  <p><strong>Instruments du bateau</strong><br />↓ liaison NMEA<br /><strong>Passerelle NMEA / Wi-Fi</strong></p>
  <p class="network-diagram__hub">↕<br /><strong>Réseau local du bord</strong><br />Routeur ou point d’accès configuré<br />↕</p>
  <div class="network-diagram__devices"><p><strong>pypilot</strong><br />Calculateur du pilote</p><p><strong>PyNav</strong><br />Téléphone ou tablette</p></div>
</div>

*Le schéma représente l’accès réseau. La circulation des données NMEA vers pypilot dépend ensuite des connexions logicielles configurées.*

Le réseau peut fonctionner sans accès Internet. Une carte SIM ou une connexion satellite n’est pas nécessaire aux échanges locaux. Si votre installation dispose déjà d’un point d’accès capable d’accueillir tous les équipements, vérifiez ses possibilités avant d’ajouter un routeur.

## Avant de commencer, gardez un accès de secours

Effectuez ces réglages à quai, pilote en veille. Photographiez ou sauvegardez les paramètres actuels et identifiez la procédure permettant de rétablir l’accès à chaque appareil. Conservez votre commande habituelle du pilote accessible.

Préparez quatre informations :

- le nom et le mot de passe du réseau à rejoindre ;
- le modèle et le firmware de la passerelle ;
- l’installation pypilot utilisée, tinypilot ou OpenPlotter ;
- les adresses et les ports actuellement configurés.

**Le mode Client ou Station doit être disponible sur les équipements Wi-Fi à raccorder.** Les menus dépendent du modèle et de la version. Si un appareil ne propose pas ce mode, choisissez une autre topologie documentée pour votre matériel.

## Étape 1 — Préparez le réseau du bord

Sur le routeur, choisissez un nom Wi-Fi reconnaissable et un mot de passe solide. Activez le service DHCP, qui attribue une adresse IP aux appareils.

Utilisez un réseau qui permet les communications entre équipements. Un réseau invité avec isolation des clients peut empêcher le téléphone de joindre la passerelle, même si les deux affichent le même nom Wi-Fi.

**Votre vérification :** le téléphone apparaît dans la liste des appareils du routeur, et vous pouvez ouvrir l’interface d’administration de celui-ci.

## Étape 2 — Faites rejoindre ce réseau à la passerelle

Connectez-vous d’abord à la passerelle selon son manuel. Dans les paramètres Wi-Fi, sélectionnez le mode Client, Station ou STA, puis renseignez le réseau du bord et son mot de passe.

Le fabricant Digital Yacht décrit cette démarche pour le NavLink2. Après son passage en mode Station, le routeur lui attribue une nouvelle adresse, à retrouver dans la liste des appareils connectés. Cette procédure concerne ce modèle et doit être adaptée au vôtre. [Documentation NavLink2](https://digitalyacht.support/product/navlink2/).

**Votre vérification :** reconnectez le téléphone au réseau du bord, retrouvez la nouvelle adresse de la passerelle et ouvrez son interface. Notez également son format de sortie et son port de données.

L’accès à sa page de configuration valide un premier chemin réseau. La réception des instruments reste à tester dans PyNav.

## Étape 3 — Raccordez pypilot au même réseau

Utilisez les réglages réseau correspondant à votre installation. Le manuel pypilot décrit la configuration Wi-Fi de tinypilot. Si pypilot tourne sur OpenPlotter, utilisez la documentation et les paramètres réseau de cette installation. [Manuel pypilot](https://www.pypilot.org/doc/pypilot_user_manual/) · [Documentation OpenPlotter](https://openplotter.readthedocs.io/latest/pypilot/pypilot_app.html).

Relevez l’adresse attribuée au calculateur. Un branchement Ethernet peut aussi convenir lorsque le matériel et la configuration le permettent.

**Votre vérification :** depuis le téléphone connecté au réseau du bord, ouvrez l’interface Web de pypilot si elle est activée. Comparez l’état affiché avec votre commande habituelle, en laissant le pilote en veille.

## Étape 4 — Réglez les deux connexions dans PyNav

Connectez le téléphone au réseau commun. Dans PyNav, renseignez séparément les paramètres de pypilot et ceux de la source NMEA, selon les fonctions utilisées.

Pour chaque connexion, vérifiez l’hôte, le port et le protocole attendu. L’hôte désigne l’appareil à joindre. Les valeurs proposées par défaut ne correspondent pas forcément à votre réseau, surtout après un changement de mode Wi-Fi.

Sur OpenMarine, **hopkinslaw** décrit le 21 juin 2026 avoir résolu sa connexion pypilot en modifiant l’adresse et le port dans les réglages de PyNav, puis en déconnectant et reconnectant l’app. Ce retour concerne sa configuration et la version de l’époque. [Lire les messages 2 à 5](https://forum.openmarine.net/showthread.php?tid=6970).

**Votre vérification :** contrôlez d’abord la lecture de l’état pypilot, puis, dans Pro, comparez une donnée NMEA avec un instrument du bateau. Réussir l’un de ces tests ne valide pas automatiquement l’autre.

## Étape 5 — Stabilisez les adresses et testez à votre place habituelle

Lorsque tout fonctionne, réservez dans le routeur les adresses DHCP de la passerelle et de pypilot. Cette fonction permet de leur réattribuer les mêmes adresses. Une réservation DHCP évite d’avoir à définir manuellement une adresse fixe dans chaque équipement.

Redémarrez ensuite les équipements dans une situation maîtrisée et confirmez que les connexions reviennent. Vérifiez la réception depuis les endroits où vous utilisez habituellement votre téléphone ou votre tablette.

**Votre vérification :** les appareils retrouvent leurs adresses et les valeurs continuent à évoluer dans la portée du Wi-Fi.

## Si un équipement reste invisible

| Symptôme | Premier contrôle |
|---|---|
| La passerelle n’apparaît pas sur le routeur | Mode Client/Station, nom du Wi-Fi et mot de passe |
| Son interface Web est inaccessible | Nouvelle adresse IP et isolation des appareils |
| L’interface Web s’ouvre, mais les cadrans restent vides | Format de sortie, port, TCP/UDP et données réellement émises |
| PyNav n’accède pas aux équipements sur iPhone/iPad | Autorisation « Réseau local » pour l’application, lorsqu’elle est demandée |
| La connexion disparaît en changeant de place | Couverture Wi-Fi et obstacles entre le téléphone et le point d’accès |

Le manuel Yacht Devices distingue lui aussi le réseau créé par une passerelle du raccordement à un réseau existant. Ce principe aide à choisir une topologie, sans établir à lui seul la compatibilité d’un modèle avec PyNav. [Manuel YDWG-02, paramètres Wi-Fi](https://www.yachtd.com/downloads/ydwg02.pdf).

## Et les modes vent, GPS et navigation de pypilot ?

Le réseau commun rend les équipements joignables. Il faut ensuite que les données nécessaires arrivent réellement au pilote.

Dans le fil PyNav d’OpenMarine, l’auteur explique que Pro peut relayer des données NMEA vers pypilot sur un réseau partagé. Cette fonction exige un flux et une configuration pris en charge. La présence d’un routeur ne suffit donc pas à valider les modes du pilote. [Explication de l’auteur, message 5](https://forum.openmarine.net/showthread.php?tid=6970).

Avant d’utiliser un mode, vérifiez dans pypilot la réception et la cohérence de ses données sources. Une donnée de vent visible dans PyNav ne prouve pas encore qu’elle est reçue par le pilote.

## Retrouvez votre pilote et vos instruments depuis PyNav

Votre réseau est prêt ? **Téléchargez PyNav gratuitement pour commencer par la connexion pypilot.** Pour afficher les instruments NMEA externes d’une installation compatible, Pro est actuellement proposé à **8,99 € en achat intégré unique à vie, sans abonnement**. Le tarif applicable est celui indiqué par votre store.

Gardez le contrôle de votre installation et retrouvez les données utiles sur l’écran que vous emportez dans le cockpit.
