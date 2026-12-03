---
key: "wifi"
lang: "fr"
slug: "nmea-2000-wifi"
title: "Quelle passerelle utiliser avec PyNav ?"
description: "Vérifiez les formats de sortie de votre passerelle avant de choisir un profil PyNav."
related: ["repeater", "formats"]
status: "protocol"
---

## Du capteur à l’application

Suivez le trajet de la donnée. Le capteur envoie un message au réseau NMEA 2000. La passerelle publie ensuite un flux sur le réseau IP. PyNav lit ce que la passerelle publie. La mention « NMEA 2000 Wi-Fi » sur la boîte ne suffit donc pas à identifier le flux reçu par l’app.

## Vérifier le format et le transport

Dans le manuel du modèle exact, cherchez la sortie réseau. Relevez le format, l’adresse, le port et le transport. Un flux traduit en phrases NMEA 0183 peut exposer un ensemble de données différent d’un flux NMEA 2000 brut. Vérifiez également les données que la passerelle transmet et celles que PyNav peut afficher.

## Comparer deux passerelles

Le [manuel Yacht Devices YDWG-02](https://www.yachtd.com/downloads/ydwg02.pdf) et le [guide Digital Yacht NavLink2](https://digitalyacht.support/product/navlink2/) permettent d’identifier les modes réseau de chaque modèle. Ces deux références sont des pistes d’essai. Aucune validation PyNav par modèle n’est documentée ici.

## Avant un achat

Demandez au fabricant le format exact de la sortie réseau, le transport et les données transmises par le modèle et son firmware. Vérifiez que le profil correspondant existe dans votre version de PyNav.

**Aucun modèle n’est présenté ici comme testé avec PyNav.** Un protocole commun est un premier critère, pas le compte rendu d’un essai. Les modèles ci-dessus sont des pistes à vérifier, pas une recommandation d’achat validée.

Vous possédez déjà une passerelle ? Passez au [guide du dashboard](../../guides/repetiteur-nmea-iphone/) pour configurer l’application. Pour comprendre la différence entre les flux, consultez [NMEA 0183 ou NMEA 2000](../../blog/nmea-0183-ou-2000/).
