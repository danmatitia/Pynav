---
key: "repeater"
lang: "fr"
slug: "repetiteur-nmea-iphone"
title: "Afficher vos instruments sur votre téléphone"
description: "Configurez le dashboard PyNav Pro à partir des données NMEA de votre bateau."
related: ["wifi", "connect"]
---

## Préparer la connexion NMEA

Le dashboard nécessite **PyNav Pro**, des capteurs à bord et une passerelle ou un serveur réseau compatible. Vous pouvez l’utiliser sans pypilot.

Avant de configurer l’application, relevez dans le manuel de votre source : le format de sortie, le transport TCP ou UDP, l’adresse et le port. Si vous devez choisir du matériel, consultez d’abord le [guide des passerelles](../../compatibilite/nmea-2000-wifi/).

## Afficher une première donnée

1. Connectez votre téléphone ou votre tablette au Wi-Fi qui donne accès à la source NMEA.
2. Dans PyNav, renseignez la connexion NMEA avec les paramètres relevés. Les intitulés peuvent varier selon la version de l’application.
3. Dans le dashboard Pro, choisissez une donnée déjà visible sur un instrument du bateau, par exemple la vitesse sur le fond.
4. Comparez la valeur et l’unité. Vérifiez la mise à jour lorsque la mesure source évolue.

**Résultat attendu :** une donnée connue s’affiche de façon cohérente. Un cadran vide ? Passez directement au [dépannage](../verifier-connexion-pypilot/).

![Capture réelle du dashboard PyNav avec vent, vitesse sur le fond, route et profondeur](../../assets/app-store/dashboard.webp)

*Écran issu de la fiche App Store. Les données disponibles dépendent de votre installation.*

## Composer un écran utile

Commencez par les quelques mesures que vous consultez souvent. Ajoutez ensuite les autres cadrans selon les données réellement transmises : vent, profondeur, navigation, moteur ou jauges.

Comparez toujours la même mesure : la vitesse sur le fond et la vitesse dans l’eau sont deux informations différentes. Vérifiez aussi l’unité affichée.

## Vérifier l’usage depuis le cockpit

À votre place habituelle, contrôlez que les mesures continuent de se mettre à jour. La connexion locale fonctionne dans la portée du Wi-Fi du bord ; elle ne permet pas à elle seule une consultation à distance depuis chez vous.

## Découvrir les instruments Pro

Vérifiez votre source et ses paramètres avant de débloquer Pro dans l’application. L’offre actuelle est un achat intégré unique à vie, sans abonnement ; le prix applicable est affiché par votre store.
