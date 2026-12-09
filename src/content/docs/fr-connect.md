---
key: "connect"
lang: "fr"
slug: "verifier-connexion-pypilot"
title: "PyNav ne se connecte pas : que vérifier ?"
description: "Trouvez le bon contrôle selon le symptôme : pilote introuvable, dashboard vide ou connexion interrompue."
related: ["pypilot", "repeater", "boat-network"]
---

## Avant les vérifications

- Gardez le pilote **en veille**.
- Modifiez **un seul réglage à la fois**.

## Choisissez votre symptôme

- **pypilot introuvable** : vérifiez le Wi-Fi, l’hôte et le port. Si l’interface Web du pilote est activée, essayez de l’ouvrir depuis ce téléphone.
- **Tous les cadrans NMEA vides** : vérifiez l’alimentation de la source, le format, TCP/UDP, l’adresse et le port. La connexion pypilot et la connexion NMEA sont distinctes.
- **Un seul cadran vide** : vérifiez que le capteur fournit la mesure et que la passerelle la transmet dans le format choisi.
- **Valeur incorrecte** : comparez la même mesure et la même unité sur les deux écrans.
- **Valeurs figées en vous déplaçant** : rapprochez-vous du point d’accès ; si elles reprennent, vérifiez la couverture Wi-Fi.
- **Panne après changement de réseau** : retrouvez l’adresse actuelle de l’équipement dans le routeur ; corrigez l’hôte dans PyNav si nécessaire.

## Wi-Fi connecté, mais aucun appareil ne répond

- Évitez un réseau invité qui isole les appareils ; autorisez leurs communications sur le réseau du bord.
- Sur iPhone/iPad, vérifiez l’autorisation **Réseau local** de PyNav lorsqu’elle a été demandée.
- Pour organiser les connexions : [Un seul réseau pour tout connecter](../../blog/reseau-bord-pypilot-passerelle-pynav/).

## Informations à joindre au support

- Version de PyNav et système du téléphone.
- Installation pypilot ou modèle et firmware de la passerelle.
- Connexion concernée et paramètres, **sans mot de passe**.
- Capture du problème et vérifications déjà effectuées.
- Références utiles : [manuel pypilot](https://pypilot.org/doc/pypilot_user_manual/) et documentation du fabricant de la passerelle, par exemple [NavLink2](https://digitalyacht.support/product/navlink2/).
