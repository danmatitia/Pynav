// TEXTES FRANÇAIS : modifiez ici n'importe quelle phrase du site.
// Chaque clé existe aussi dans en.ts (TypeScript vous prévient s'il en manque une).
const fr = {
  htmlLang: 'fr',
  meta: {
    title: 'PyNav – Application marine : tableau de bord NMEA et télécommande pypilot',
    description: 'PyNav affiche vos instruments de bord NMEA sur iPhone, iPad et Android et commande votre pypilot. Application gratuite, version Pro à 8,99 € à vie, sans abonnement.',
  },
  nav: { usages: 'Usages', features: 'Fonctionnalités', compat: 'Compatibilité', pricing: 'Gratuit et Pro', faq: 'FAQ', menu: 'Menu', main: 'Navigation principale', skip: 'Aller au contenu', langLabel: 'Langue' },
  buttons: { appStore: 'Télécharger sur l’App Store', googlePlay: 'Télécharger sur Google Play', googlePlaySoon: 'Bientôt sur Google Play' },
  hero: {
    title: 'Votre pypilot et vos instruments, dans votre poche.',
    subtitle: 'Commandez votre pypilot gratuitement. Avec Pro, consultez le vent, la vitesse et la profondeur transmis par votre installation NMEA.',
    placeholder: 'Visuel provisoire : capture d’écran de l’application à venir',
  },
  usages: {
    items: [
      { title: 'Pilote automatique pypilot', text: 'Commandez votre pypilot depuis votre téléphone ou votre tablette : cap cible, modes de pilotage et réglages. La commande pypilot est incluse dans la version gratuite.' },
      { title: 'Dashboard NMEA', text: 'Retrouvez le vent, la vitesse, la profondeur et les données moteur sur un tableau de bord personnalisable. Disponible avec PyNav Pro et une installation NMEA compatible, avec ou sans pypilot.' },
    ],
  },
  features: {
    title: 'Ce que PyNav affiche et commande',
    items: [
      { title: 'Données de vent', text: 'Consultez les données de vent de votre installation.' },
      { title: 'Vitesse et navigation', text: 'Suivez vos données de vitesse et de navigation.' },
      { title: 'Moteur et jauges', text: 'Des instruments moteur et des jauges pour garder un œil sur la mécanique.' },
      { title: 'Alarmes configurables', text: 'Définissez des alarmes adaptées à votre bateau et à votre façon de naviguer.' },
    ],
  },
  compat: {
    title: 'Compatibilité et prérequis',
    text: 'PyNav se connecte à votre installation par le réseau, via une passerelle NMEA appropriée ou pypilot. Le téléchargement est disponible sur iPhone, iPad et Android.',
    protocols: ['NMEA 0183', 'NMEA 2000 Raw', 'pypilot TCP'],
    limits: 'La compatibilité dépend de votre matériel et de votre réseau. PyNav n’est pas garanti avec tous les équipements NMEA.',
  },
  pricing: {
    title: 'Choisissez ce qui vous est utile à bord',
    free: {"title": "Version gratuite", "text": "Télécommande pypilot", "items": ["Activation et désactivation du pilote", "Modes compas, vent, GPS et navigation", "Lecture du cap et saisie du cap cible", "Angle de barre et données IMU", "Réglage des gains PID et profils pilote", "Calibration du compas et de la barre", "Paramètres de virement et statistiques du servomoteur", "Connexion Wi-Fi à pypilot"], "detail": "Installation pypilot requise. Données pypilot uniquement."},
    pro: {"title": "Version Pro — 8,99 € à vie", "text": "Toutes les fonctions gratuites, plus les instruments NMEA", "items": ["Lecture des instruments NMEA externes", "Tableau de bord personnalisable", "Vent apparent et réel avec historique", "Navigation GPS et waypoints", "Profondeur et pression atmosphérique", "Instruments moteur et jauges de réservoirs", "Graphiques personnalisés", "Alarmes avec son, vibration et bannière"], "detail": "Passerelle NMEA réseau compatible requise. Utilisable avec ou sans pypilot."},
    note: 'Pro s’active dans l’application après installation. Prix de référence : App Store France. Le tarif affiché par votre store fait foi.',
  },
  faq: {
    title: 'Questions fréquentes',
    items: [
      { q: 'PyNav est-il gratuit ?', a: 'Oui, l’application se télécharge gratuitement. La version Pro coûte 8,99 € en achat intégré unique pour un accès à vie, sans abonnement.' },
      { q: 'Faut-il pypilot pour utiliser PyNav ?', a: 'Non. Vous pouvez utiliser PyNav comme tableau de bord NMEA sans pypilot, ou comme télécommande pypilot.' },
      { q: 'Faut-il Internet à bord ?', a: 'Les échanges avec pypilot et les instruments se font sur le réseau local du bateau. Internet sert notamment à télécharger l’application et à vérifier l’achat Pro.' },
      { q: 'Comment passer à Pro ?', a: 'Installez PyNav depuis votre store, puis activez Pro dans l’application. L’offre est un achat unique à vie, sans abonnement. Vérifiez d’abord les prérequis de votre passerelle NMEA.' },
      { q: 'Sur quels appareils fonctionne PyNav ?', a: 'PyNav est disponible sur iPhone, iPad et Android via l’App Store et Google Play.' },
      { q: 'PyNav remplace-t-il mes instruments de navigation ?', a: 'Non. PyNav ne remplace pas les équipements réglementaires de navigation. Le navigateur reste responsable de la sécurité du bateau et de la veille.' },
    ],
  },
  cta: { title: 'Emportez les données du bord.', text: 'Installez PyNav sur votre téléphone ou votre tablette. Activez Pro dans l’application si votre installation est compatible.' },
  footer: { safety: 'PyNav ne remplace pas les équipements réglementaires de navigation. Le navigateur conserve la responsabilité de la sécurité du bateau et de la veille.', rights: 'Tous droits réservés.', support: 'Support' },
};
export default fr;
