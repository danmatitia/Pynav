import { formatProPrice } from '../config/pricing.mjs';
// TEXTES FRANÇAIS : modifiez ici n'importe quelle phrase du site.
// Chaque clé existe aussi dans en.ts (TypeScript vous prévient s'il en manque une).
const fr = {
  htmlLang: 'fr',
  meta: {
    title: 'PyNav – Application marine : tableau de bord NMEA et télécommande pypilot',
    description: `PyNav affiche vos instruments de bord NMEA sur iPhone, iPad et Android et commande votre pypilot. Application gratuite, version Pro à ${formatProPrice('fr')} à vie, sans abonnement.`,
  },
  nav: { features: 'Fonctionnalités et tarifs', compat: 'Compatibilité', pricing: 'Gratuit et Pro', faq: 'FAQ', menu: 'Menu', main: 'Navigation principale', skip: 'Aller au contenu', langLabel: 'Langue' },
  buttons: { appStore: 'Télécharger sur l’App Store', googlePlay: 'Télécharger sur Google Play', googlePlaySoon: 'Bientôt sur Google Play' },
  hero: {
    title: 'Votre pypilot et vos instruments, dans votre poche.',
    subtitle: 'Commandez votre pilote pypilot et consultez les instruments de votre bateau depuis votre téléphone ou votre tablette.',
  },
  usages: {
    items: [
      { title: 'Pilote automatique pypilot', text: 'Gardez le cap cible, les modes et les réglages de votre pilote à portée de main.' },
      { title: 'Dashboard NMEA', text: 'Composez votre tableau de bord avec le vent, la vitesse, la profondeur et les données moteur. Toutes les fonctions gratuites restent incluses.' },
    ],
  },
  compat: {
    title: 'Compatibilité et prérequis',
    protocols: ['NMEA 0183', 'NMEA 2000 Raw', 'pypilot TCP'],
  },
  pricing: {
    title: 'Choisissez ce qui vous est utile à bord',
    free: {"title": "Version gratuite", "text": "Télécommande pypilot", "items": ["Activation et désactivation du pilote", "Modes compas, vent, GPS et navigation", "Lecture du cap et saisie du cap cible", "Angle de barre et données IMU", "Réglage des gains PID et profils pilote", "Calibration du compas et de la barre", "Paramètres de virement et statistiques du servomoteur", "Connexion Wi-Fi à pypilot"], "detail": "Installation pypilot requise. Données pypilot uniquement."},
    pro: {"title": `Version Pro — ${formatProPrice('fr')} à vie`, "text": "Toutes les fonctions gratuites, plus les instruments NMEA", "items": ["Lecture des instruments NMEA externes", "Tableau de bord personnalisable", "Vent apparent et réel avec historique", "Navigation GPS et waypoints", "Profondeur et pression atmosphérique", "Instruments moteur et jauges de réservoirs", "Graphiques personnalisés", "Alarmes avec son, vibration et bannière"], "detail": "Passerelle NMEA réseau compatible requise. Utilisable avec ou sans pypilot."},
    note: 'Pro s’active dans l’application après installation. Prix de référence : App Store France. Le tarif affiché par votre store fait foi.',
  },
  faq: {
    title: 'Questions fréquentes',
    items: [
      { q: 'PyNav est-il gratuit ?', a: `Le téléchargement est gratuit, tout comme la commande d’un pilote pypilot déjà installé et configuré sur votre bateau. Pour connecter le dashboard aux instruments du bateau et afficher le vent, la vitesse, la profondeur ou les données moteur, il faut la version Pro et une passerelle NMEA compatible. Pro coûte ${formatProPrice('fr')} en achat unique à vie, sans abonnement. Les données affichées dépendent de vos capteurs.` },
      { q: 'Faut-il pypilot pour utiliser PyNav ?', a: 'Non. Vous pouvez utiliser PyNav comme tableau de bord NMEA sans pypilot, ou comme télécommande pypilot.' },
      { q: 'Faut-il Internet à bord ?', a: 'Non. À bord, PyNav échange avec pypilot et vos instruments sur le réseau Wi-Fi local du bateau, sans connexion Internet. Internet sert notamment à télécharger l’application et à vérifier l’achat Pro.' },
      { q: 'Comment passer à Pro ?', a: 'Installez PyNav depuis votre store, puis activez Pro dans l’application. L’offre est un achat unique à vie, sans abonnement. Vérifiez d’abord les prérequis de votre passerelle NMEA.' },
      { q: 'Sur quels appareils fonctionne PyNav ?', a: 'PyNav est disponible sur iPhone, iPad et Android via l’App Store et Google Play.' },
      { q: 'PyNav remplace-t-il mes instruments de navigation ?', a: 'Non. PyNav ne remplace pas les équipements réglementaires de navigation. Le navigateur reste responsable de la sécurité du bateau et de la veille.' },
    ],
  },
  cta: { title: 'Emportez les données du bord.', text: 'Installez PyNav sur votre téléphone ou votre tablette pour l’utiliser à bord.' },
  footer: { safety: 'PyNav ne remplace pas les équipements réglementaires de navigation. Le navigateur conserve la responsabilité de la sécurité du bateau et de la veille.', rights: 'Tous droits réservés.', support: 'Support' },
};
export default fr;
