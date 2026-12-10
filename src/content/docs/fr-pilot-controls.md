---
key: "pilot-controls"
lang: "fr"
slug: "commander-regler-pilote"
title: "Commander et régler votre pilote"
description: "Retrouvez les commandes, les modes et les réglages de votre pypilot."
edition: "free"
related: ["pypilot", "connect"]
---

## Avant de toucher aux commandes

- **Gratuit** : un pypilot installé, configuré et connecté est nécessaire.
- Première connexion ? Suivez le [guide de connexion](../telecommande-pypilot/).
- Gardez la commande habituelle accessible et vérifiez le cap et l’état du pilote.

## Commander le pilote

- Dans la vue pilote, repérez **engagement**, **mise en veille**, **cap cible** et **mode** avant utilisation.
- Modifiez la consigne de cap selon la manœuvre souhaitée ; contrôlez sa prise en compte sur le pilote.
- Choisissez le mode adapté aux données reçues par pypilot : compas, vent ou navigation, selon votre installation.
- Repérez l’angle de barre et les données de mouvement disponibles : gîte, tangage et roulis.

![Commande pypilot dans PyNav : cap, consigne et état du pilote](../../assets/guides/pilot-controls.webp)

*Dans Autopilot → CTRL : ENGAGE pour engager, puis STANDBY pour mettre en veille. HDG indique le cap, CMD la consigne.*

## Réglages avancés

- Retrouvez les **gains PID**, les **profils**, les calibrations compas/barre et les paramètres de virement.
- Notez les valeurs actuelles avant toute modification ; changez un paramètre à la fois.
- Consultez les statistiques du servomoteur pour les informations disponibles sur votre installation.
- Pour calibrer et régler le pilote, suivez le [manuel pypilot](https://pypilot.org/doc/pypilot_user_manual/). Aucun réglage universel ne convient à tous les bateaux.

![Réglages GAIN de PyNav avec profils et gains PID](../../assets/guides/pilot-gains.webp)

*Dans Autopilot → GAIN : retrouvez les profils et les gains. Les chiffres montrés sont ceux de la démonstration, pas des réglages recommandés.*
