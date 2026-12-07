// ============================================================
// RÉGLAGES GLOBAUX : un lien ou une info change ICI, une seule fois.
// ============================================================
export const site = {
  name: 'PyNav',
  defaultLang: 'fr',
  appStoreId: '6779253057',
  downloads: {
    appStore: 'https://apps.apple.com/fr/app/pynav/id6779253057',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.clconsulting.pyNav',
  },
  // Coordonnées publiques de l’éditeur, vérifiées sur les stores.
  supportEmail: 'colin.larrue.pro@gmail.com',
  publisher: 'CL Consulting SASU',
  appPrivacy: 'https://clarrue.github.io/pyNav-legal/privacy-fr.html',
  social: {} as Record<string, string>, // ex. { youtube: 'https://...' }
};
