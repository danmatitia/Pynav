---
key: "wind"
lang: "fr"
slug: "consulter-vent-historique"
title: "Consulter le vent et son historique"
description: "Comprenez le vent apparent, le vent réel et les indications de la rose."
edition: "pro"
related: ["repeater", "charts"]
---

## Vérifier les données reçues

- **Pro** : une source de vent compatible doit transmettre les mesures à PyNav.
- L’absence de capteur ou de donnée transmise ne peut pas être compensée par l’affichage.
- Vérifiez la connexion dans le [guide des instruments](../repetiteur-nmea-iphone/) si les valeurs manquent.

## Lire la vue Vent

- Ouvrez la vue Vent et consultez la **rose** ou les données disponibles.
- **AWA / AWS** : angle et vitesse du vent apparent, ressenti sur le bateau en mouvement.
- **TWA / TWS** : angle et vitesse du vent réel, si ces données sont disponibles.
- Contrôlez l’unité de vitesse et les indications d’angle avant de comparer deux instruments.

![Vue Vent de PyNav : rose, valeurs apparent/réel et graphique](../../assets/guides/wind-history.webp)

*Dans Wind : ROSE pour la rose du vent ; CHART pour le graphique. La période sélectionnée apparaît au-dessus de la courbe.*

## Consulter l’historique

- Consultez le graphique pour observer les variations pendant la période proposée par votre version.
- Comparez une même mesure ; ne mélangez pas vent apparent et vent réel.
- Pour surveiller un seuil, créez une [alarme](../creer-gerer-alarmes/).
- L’affichage du vent dans PyNav ne garantit pas que pypilot reçoit les données nécessaires à son mode vent.
