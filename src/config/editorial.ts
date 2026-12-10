import { getCollection } from 'astro:content';
import type { Lang } from '../i18n';

export const sections = {
  fr: { docs: ['guides', 'Guides pratiques'], compatibility: ['compatibilite', 'Compatibilité'], blog: ['blog', 'Blog'] },
  en: { docs: ['guides', 'Practical guides'], compatibility: ['compatibility', 'Compatibility'], blog: ['blog', 'Blog'] },
} as const;

// Reuse existing pages across collections: a topic has one destination per language.
export const guideGroups = [
  { fr: 'Commencer', en: 'Get started', keys: ['start'] },
  { fr: 'Configurer votre installation', en: 'Set up your installation', keys: ['pypilot', 'repeater', 'boat-network', 'wifi'] },
  { fr: 'Utiliser l’application', en: 'Use the app', keys: ['pilot-controls', 'dashboard', 'alarms', 'wind', 'navigation', 'engine', 'charts'] },
  { fr: 'Résoudre un problème', en: 'Fix a connection', keys: ['connect'] },
];

type Section = keyof (typeof sections)['fr'];

export async function getEditorial() {
  const names = ['docs', 'compatibility', 'blog'] as const;
  const entries = (await Promise.all(names.map(async (section) =>
    (await getCollection(section)).map((entry) => ({ section, entry }))
  ))).flat();
  return entries.map(({ section, entry }) => ({
    section, entry,
    path: `${entry.data.lang}/${sections[entry.data.lang][section][0]}/${entry.data.slug}/`,
  }));
}

export function sectionPath(lang: Lang, section: Section) {
  return `${lang}/${sections[lang][section][0]}/`;
}
