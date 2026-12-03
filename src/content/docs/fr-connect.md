---
key: "connect"
lang: "fr"
slug: "verifier-connexion-pypilot"
title: "PyNav ne se connecte pas : que vérifier ?"
description: "Trouvez le bon contrôle selon le symptôme : pilote introuvable, dashboard vide ou connexion interrompue."
related: ["pypilot", "repeater", "boat-network"]
---

## Commencez par le symptôme

Gardez le pilote en veille pendant les vérifications. Modifiez un seul réglage à la fois pour identifier ce qui change.

| Ce que vous observez | Ce qu’il faut vérifier |
|---|---|
| pypilot reste introuvable | Le téléphone doit pouvoir atteindre le calculateur. Vérifiez le Wi-Fi, l’hôte et le port de la connexion pypilot. Si son interface Web est activée, essayez de l’ouvrir depuis ce même téléphone. |
| Tous les cadrans NMEA sont vides | Vérifiez la connexion NMEA : source allumée, format de sortie, TCP/UDP et port. Une connexion pypilot réussie ne valide pas cette connexion distincte. |
| Un seul cadran est vide | Vérifiez que le capteur fournit la mesure et que la passerelle la transmet dans le format choisi. |
| Une valeur semble incorrecte | Comparez le même type de mesure et les mêmes unités sur les deux écrans. |
| Les valeurs se figent en vous déplaçant | Revenez près du point d’accès. Si elles reprennent, vérifiez la couverture Wi-Fi à votre place habituelle. |
| La connexion fonctionnait avant un changement de réseau | Retrouvez l’adresse actuelle de l’équipement dans le routeur, puis mettez à jour l’hôte dans PyNav si nécessaire. |

## Le Wi-Fi est connecté, mais aucun appareil ne répond

Un réseau invité peut isoler les appareils entre eux. Vérifiez que le réseau du bord permet leurs communications. Sur iPhone ou iPad, contrôlez également l’autorisation **Réseau local** de PyNav lorsqu’elle a été demandée.

Pour revoir l’organisation des équipements, utilisez le guide [Un seul réseau pour tout connecter](../../blog/reseau-bord-pypilot-passerelle-pynav/).

## Le problème persiste

Préparez ces informations avant de demander de l’aide :

- version de PyNav et système du téléphone ;
- type d’installation pypilot ou modèle et firmware de la passerelle ;
- connexion concernée et paramètres utilisés, sans mot de passe ;
- capture du symptôme et résultat des vérifications ci-dessus.

Consultez le [manuel pypilot](https://pypilot.org/doc/pypilot_user_manual/) pour les problèmes propres au pilote. Pour une passerelle, utilisez la documentation de son fabricant ; le [support NavLink2](https://digitalyacht.support/product/navlink2/) donne un exemple de vérification des connexions NMEA sur mobile.
