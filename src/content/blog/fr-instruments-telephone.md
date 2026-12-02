---
key: "instruments-phone"
lang: "fr"
slug: "instruments-bateau-telephone"
title: "Votre pilote automatique et votre dashboard dans votre poche"
description: "Vent, vitesse, profondeur : gardez les données du bord à portée de main avec PyNav. Comprenez la connexion Wi-Fi et vérifiez votre installation."
related: ["boat-network", "repeater", "wifi", "connect"]
---

*Par l’équipe PyNav · 2 décembre 2026 · Environ 5 minutes de lecture*

Vous êtes installé dans le cockpit. L’écran qui affiche vos données se trouve à la table à cartes, ou à l’autre bout du poste de barre. Pour lire la vitesse, vérifier le vent ou consulter une information moteur, il faut changer de place.

**PyNav rapproche les instruments de l’endroit où vous vous trouvez.** Sur iPhone, iPad ou Android, l’application reçoit les données d’une installation NMEA compatible et les rassemble sur un tableau de bord personnalisable. Vous retrouvez vos informations dans la main, à différents endroits du bateau, tant que vous restez dans la portée du réseau Wi-Fi.

## Un écran que vous emportez avec vous

L’intérêt d’un répétiteur mobile se comprend dans les gestes du quotidien. Consulter le vent depuis sa place dans le cockpit. Garder la vitesse et le cap à portée de regard. Vérifier une donnée moteur transmise par le réseau sans rejoindre son afficheur.

Avec PyNav Pro, vous choisissez les informations utiles parmi celles que votre installation fournit. Vent, navigation, profondeur, pression, instruments moteur et jauges peuvent ainsi rejoindre un même écran. Les données disponibles dépendent des capteurs, de la passerelle et du format transmis.

![Capture réelle du tableau de bord PyNav sur iPhone, avec vent, vitesse sur le fond, route, commande pypilot, profondeur, pression et régime moteur](../../assets/app-store/dashboard.webp)

*Capture réelle publiée sur la fiche App Store de PyNav. Les valeurs illustrent l’écran présenté sur le store, elles ne constituent pas le compte rendu d’un essai réalisé pour cet article.*

Le téléphone devient un point de consultation supplémentaire. Votre installation de bord conserve son rôle, et la veille reste indispensable lorsque vous utilisez l’application.

## Comment les données arrivent-elles sur votre téléphone ?

Le principe tient en une chaîne simple.

**Capteurs du bateau → réseau NMEA → passerelle Wi-Fi → PyNav**

Les capteurs produisent les mesures. Le réseau NMEA les transporte entre les équipements. Une passerelle compatible les rend accessibles sur le réseau Wi-Fi auquel votre téléphone se connecte.

Pour consulter ces données locales, vous pouvez fonctionner sans connexion Internet. La portée du Wi-Fi détermine les endroits où l’application peut recevoir le flux. À terre, loin du bateau, cette connexion locale ne donne pas accès aux instruments.

### Faut-il acheter un routeur ?

Cela dépend de votre installation. Certaines passerelles créent directement leur propre réseau Wi-Fi. Le téléphone peut alors les rejoindre sans routeur séparé.

Pour réunir une passerelle, pypilot et le téléphone, un réseau commun peut être nécessaire. Le routeur sert alors de point de rencontre entre ces appareils. Vérifiez que chaque équipement peut rejoindre ce réseau et que les appareils sont autorisés à communiquer entre eux.

## Cinq vérifications pour réussir votre première connexion

Commencez à bord, dans une situation calme, avec vos afficheurs habituels disponibles pour comparer les données. Voici un parcours de vérification, à adapter aux menus de votre version de PyNav et au manuel de votre passerelle.

### 1. Identifiez la source des données

Relevez le modèle exact de la passerelle et cherchez dans son manuel le format de sortie, le transport TCP ou UDP, l’adresse et le port. Une connexion au réseau NMEA 2000 peut être retransmise en NMEA 0183 par la passerelle. Le profil de l’application doit correspondre au flux reçu.

**À vérifier :** vous disposez des paramètres de sortie de votre modèle, et pas de ceux d’un autre bateau.

### 2. Rejoignez le bon réseau Wi-Fi

Connectez le téléphone au Wi-Fi de la passerelle ou au réseau commun du bord. Si vous pouvez ouvrir l’interface de configuration de la passerelle depuis ce téléphone, vous avez un premier moyen de vérifier son accessibilité.

**À vérifier :** le nom du réseau sélectionné et l’accès à l’équipement. L’ouverture de son interface Web ne prouve pas encore que le flux NMEA arrive.

### 3. Renseignez la connexion dans PyNav

Utilisez les paramètres relevés pour votre installation. Ne conservez une adresse proposée par défaut que si elle correspond réellement à votre équipement.

Un retour public illustre précisément ce point. Le 21 juin 2026, sur OpenMarine, **hopkinslaw** explique avoir réussi à connecter pypilot après avoir saisi son adresse et son port dans les réglages, puis relancé la connexion. L’auteur de PyNav lui avait rappelé de rejoindre le Wi-Fi approprié. Ce retour porte sur la connexion pypilot et la version de l’époque. [Lire l’échange, messages 2 à 5](https://forum.openmarine.net/showthread.php?tid=6970).

**À vérifier :** la connexion utilise bien l’adresse et le port de votre équipement. Une connexion pypilot réussie et la réception d’instruments NMEA externes se vérifient séparément.

### 4. Comparez une première mesure

Dans Pro, commencez par une donnée déjà visible sur un instrument du bateau. Comparez sa valeur et son unité. Vérifiez aussi que vous regardez la même mesure, par exemple la vitesse sur le fond et non la vitesse dans l’eau.

**À vérifier :** les valeurs sont cohérentes et se mettent à jour lorsque la donnée source évolue. Un cadran rempli ne valide pas tous les autres capteurs.

### 5. Testez depuis votre place habituelle

Déplacez-vous jusqu’à l’endroit où vous souhaitez consulter PyNav. Contrôlez que les données continuent d’arriver et que l’écran reste lisible. Vérifiez votre alimentation et les éventuelles restrictions du téléphone avant de prolonger l’utilisation.

**À vérifier :** la connexion reste exploitable là où vous comptez utiliser l’app. Si les valeurs cessent d’évoluer, revenez près du point d’accès et vérifiez le flux.

## Ce que les premiers échanges nous apprennent

Sur le même fil OpenMarine, **Moeritsen** rapporte le 12 juillet 2026 avoir utilisé PyNav pour les réglages et la commande du pilote, tout en signalant un problème avec une image bêta de pypilot. L’auteur annonce ensuite un correctif lié à l’absence d’IMU, dans sa réponse du 27 juillet.

Ces échanges donnent une bonne méthode de préparation : noter les versions de l’application et de pypilot, préciser le matériel et décrire le résultat observé. Ils témoignent d’installations particulières. [Consulter les retours](https://forum.openmarine.net/showthread.php?tid=6970) et [la réponse du développeur](https://forum.openmarine.net/showthread.php?tid=6970&page=2).

Pour la réception NMEA sur mobile, Digital Yacht documente également le choix du Wi-Fi, du transport et des paramètres réseau de ses équipements. Ce guide aide à comprendre la chaîne de connexion ; les réglages doivent être adaptés à votre passerelle et à PyNav. [Consulter le guide fabricant](https://digitalyacht.support/tutorials/how-to-configure-apps-software/).

## Gratuit pour pypilot, Pro pour vos instruments NMEA

**La version gratuite permet de commander une installation pypilot compatible.** Vous pouvez notamment consulter son état, gérer le cap, les modes et les réglages du pilote.

**PyNav Pro ajoute l’affichage des instruments NMEA externes**, le tableau de bord personnalisable, les écrans de vent et de navigation, les instruments moteur, les jauges, les graphiques et les alarmes configurables. Cette utilisation demande une source réseau compatible et les données correspondantes.

Le tarif actuel de Pro est de **8,99 € en achat intégré unique pour un accès à vie, sans abonnement**. Le prix applicable est affiché dans votre store au moment de l’achat.

## Embarquez vos instruments avec PyNav

Vous avez déjà une passerelle NMEA/Wi-Fi ? Relevez ses paramètres, vérifiez le format de sortie et consultez notre guide de compatibilité avant de débloquer Pro.

Vous utilisez pypilot ? Téléchargez PyNav gratuitement et commencez par vérifier sa connexion et son état, pilote en veille.

**Retrouvez les données du bord là où vous en avez besoin. Téléchargez PyNav sur votre téléphone ou votre tablette.**
