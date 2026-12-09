# Modifier le site PyNav

État du guide : 7 décembre 2026. Le dépôt GitHub est la source de référence.

## Ouvrir et vérifier le projet

Avec Node.js 22 installé, ouvrir le dossier du dépôt, puis :

```sh
npm ci
npm run dev
npm run build
npm run preview
```

En configuration actuelle, les pages sont sous `http://localhost:4321/Pynav/fr/` et `/Pynav/en/`. Ne pas supprimer le préfixe `/Pynav/` des liens : utiliser `pathFor()` dans les composants. La compilation doit réussir avant publication.

## Où modifier quoi ?

| Élément | Source |
| --- | --- |
| Textes de l’accueil, offres et FAQ | `src/i18n/fr.ts` et `src/i18n/en.ts` |
| Montant de référence de Pro et devise | `src/config/pricing.mjs` : `proPrice` |
| Liens officiels des stores, identifiant App Store, éditeur et support | `src/config/site.ts` |
| Articles, guides et compatibilité | `src/content/blog/`, `docs/`, `compatibility/` |
| Organisation des guides et correspondances de sections | `src/config/editorial.ts` |
| Structure de l’accueil, textes de présentation FR/EN et vidéo | `src/components/HomePage.astro` |
| Navigation | `src/components/Header.astro` |
| Captures et logo de l’application | `src/assets/app-store/` |
| Vidéo de présentation et poster | `public/videos/` |
| Couleurs et police | `src/styles/variables.css` |
| Design maritime et adaptation mobile | `src/styles/maritime.css` (les styles éditoriaux restent dans `global.css`) |
| SEO, canonical, hreflang, partage social | `src/components/SEO.astro` |
| Bannière Safari et icônes optimisées | `src/layouts/BaseLayout.astro` |

Le design utilise DM Sans et Manrope, hébergées dans `src/assets/fonts/` avec leurs licences dans `docs/fonts/`. Aucune requête vers Google Fonts n’est nécessaire. Les captures passent par `astro:assets` pour générer les formats adaptés. La petite favicon et l’icône Apple sont générées depuis le logo, sans changer l’icône de l’en-tête.

## Prix : une seule valeur à changer

Modifier `proPrice.amount` dans `src/config/pricing.mjs`. `formatProPrice('fr')` et `formatProPrice('en')` formatent automatiquement le montant. Le tarif affiché par le store reste celui applicable.

Dans le corps d’un article Markdown, écrire `{{proPrice}}` à la place du montant. Le plugin `src/plugins/remark-pricing.mjs` le remplace à la compilation selon `lang: fr` ou `lang: en`. Utiliser cette notation dans le texte, pas dans les titres ou descriptions du frontmatter, les blocs de code ou les URL.

## Modifier les fonctionnalités et la FAQ

Le pilote gratuit et le dashboard Pro sont présentés dans deux sections alternées sur l’accueil. Les fonctions détaillées viennent de `pricing.free.items` et `pricing.pro.items`. Le prix utilise toujours `formatProPrice()`. Les questions sont dans `faq.items`. Reporter chaque changement dans les deux langues. Les anciennes clés `features.items` ne sont plus utilisées.

## Ajouter un article ou un guide

Créer un fichier `.md` dans la collection concernée, en copiant le frontmatter d’un contenu existant : `key`, `lang`, `slug`, `title`, `description`, `related`. Les traductions partagent la même `key`. Les pages sont produites par `src/pages/[lang]/[...slug].astro`. Pour une page de compatibilité, renseigner également `status` et ne pas annoncer un matériel testé sans essai réel.

Une troisième langue exige aussi d’adapter le schéma des collections, les chemins et les composants : la copie d’un fichier de traduction ne suffit pas.

## Publication et contrôles

Après revue des changements et compilation, pousser sur `main` : GitHub Actions construit et déploie sur GitHub Pages. Vérifier la réussite dans l’onglet Actions, puis les pages FR/EN sur mobile et ordinateur. Les badges des offres restent côte à côte sur téléphone.

La bannière App Store est fournie par Safari sur les appareils compatibles ; elle ne se vérifie pas dans Chrome sur ordinateur. Son affichage reste contrôlé par Safari.

Pour le futur domaine `www`, suivre le README et `docs/SEO_ACQUISITION.md`. Ne pas inventer le domaine tant qu’il n’est pas réservé.

## Stores et QR codes

`DownloadButtons.astro` affiche par défaut uniquement les logos Apple et Google Play : deux icônes de 28 × 28 px dans des boutons carrés de même taille. Chaque lien possède un libellé accessible et ouvre la fiche officielle de PyNav.

Les deux QR codes sont réservés au bloc final de l’accueil, avec `qrCodes qrOnly`. Ils sont générés à la compilation depuis les liens de `src/config/site.ts`, sans requête vers un service externe. Ils restent également cliquables sur téléphone. Aucun QR code n’est affiché dans le hero ni sur les pages éditoriales.

Les SVG des logos proviennent de Simple Icons ; la licence est conservée dans `docs/icons/`.

## Design maritime

L’accueil reprend le design validé : photo plein écran, capture réelle, présentation alternée du pilote et du dashboard, FAQ, guides et téléchargements. L’accueil affiche les deux logos des stores directement sous son titre ; la vidéo reste accessible sous « Voir PyNav en vidéo ». Les anciennes ancres `fonctionnalites`, `tarifs`, `compatibilite`, `faq` et `telecharger` sont conservées. Le menu et le pied de page sont communs aux pages éditoriales et au contact.

## Pages internes

`PageIntro.astro` fournit l’introduction commune aux guides, au blog, aux pages de compatibilité, à la FAQ, au contact et à la page 404. La classe `page-content` du layout permet d’harmoniser leurs titres, grilles, liens, tableaux, accordéons et formulaires dans `maritime.css`, sans changer leurs contenus ou leurs URL.
