# État du site et informations restant à valider

Mise à jour : 7 décembre 2026.

## Déjà en place

- Site Astro FR/EN publié sur GitHub Pages, avec guides, compatibilité, blog, FAQ et contact.
- Liens App Store et Google Play dans `src/config/site.ts`.
- Captures réelles, logo, vidéo, images optimisées et image de partage.
- Commande pypilot gratuite et dashboard NMEA Pro présentés séparément, avec leurs prérequis.
- Pro présenté comme un achat intégré unique à vie, sans abonnement. Son montant de référence App Store France est centralisé dans `src/config/pricing.mjs` ; le tarif applicable reste celui du store.
- Coordonnées publiques de CL Consulting SASU et e-mail de support configurés.
- Lien vers la politique de confidentialité de l’application ; ce lien ne constitue pas une page de mentions légales du site.
- SEO, hreflang, sitemap, favicon réduite, icône Apple et balise de bannière App Store.

## À vérifier avec le développeur avant toute nouvelle promesse

- Fonctionnalités effectivement disponibles dans chaque version, et différences éventuelles entre iOS et Android.
- Protocoles et formats précis, profils des passerelles, transports TCP/UDP et données réellement reçues.
- Versions minimales des systèmes et comportement lors d’une coupure du réseau.
- Prix et conditions affichés dans chaque store et pays lors d’un changement commercial.
- Modèles exacts de passerelles réellement testés et conditions de l’essai. Le site ne publie pas de liste de modèles validés à ce jour.

## À compléter

- Réservation du domaine dédié, accès DNS et hébergement ; aucune adresse finale n’est encore validée.
- Informations officielles nécessaires aux mentions légales : identité complète, siège, directeur de publication et hébergeur. Ne pas les inventer.
- Politique de confidentialité du site selon les services réellement utilisés ; vérifier une version anglaise officielle pour l’application.
- Adresse de support au futur domaine, si souhaitée.
- Configuration et validation d’une mesure des téléchargements/clics, si retenue. Les attributs `data-store` et `data-placement` seuls ne collectent rien.

## Contrôles de publication

Compiler le site, vérifier les liens et chemins sous `/Pynav/`, les versions FR/EN, le mobile, les offres et le formulaire de contact. Vérifier la bannière native sur un appareil iOS/Safari réel. La réussite du build ne garantit pas les Core Web Vitals en conditions réelles.
