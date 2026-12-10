---
key: "navigation"
lang: "fr"
slug: "lire-donnees-navigation"
title: "Lire vos données de navigation"
description: "Distinguez cap, route, vitesses et informations de waypoint."
edition: "pro"
related: ["repeater", "pilot-controls"]
---

## Avant de lire les valeurs

- **Pro** : connectez la source NMEA et vérifiez la réception des données de navigation.
- Contrôlez l’unité, l’origine de la donnée et sa mise à jour.
- N’utilisez pas une valeur figée comme une mesure actuelle.

## Comprendre les indications

- **Cap** : orientation du bateau ; distinguez cap vrai et cap magnétique.
- **COG** : route suivie sur le fond ; elle peut différer du cap.
- **SOG** : vitesse sur le fond. **STW** : vitesse dans l’eau.
- **Latitude / longitude** : position reçue ; vérifiez le format des coordonnées.


![Vue Nav : cap vrai, cap magnétique, route et vitesses](../../assets/guides/navigation-values.webp)

*Dans Nav : HDG TRUE / MAG pour le cap, COG pour la route, STW / SOG pour les vitesses. Comparez les libellés, pas seulement les chiffres.*

## Lire un waypoint reçu

- **BTW** : relèvement vers le waypoint ; **DTW** : distance restante.
- **XTE** : écart à la route prévue ; consultez également l’indicateur d’arrivée lorsqu’il est disponible.
- Ces indications nécessitent les données correspondantes de votre installation : les afficher ne crée pas une route ni un waypoint.
- Les modes de navigation du pilote exigent une configuration pypilot adaptée ; voir [commander le pilote](../commander-regler-pilote/).
- Gardez vos équipements de navigation habituels et assurez la veille.
