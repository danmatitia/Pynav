import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkPricing from './src/plugins/remark-pricing.mjs';
import { proPrice } from './src/config/pricing.mjs';

const legacy = 'https://danmatitia.github.io';
const origin = process.env.PYNAV_SITE_URL;
if (origin && !/^https:\/\/www\.[a-z0-9.-]+\.[a-z]{2,}$/i.test(origin)) {
  throw new Error('PYNAV_SITE_URL must be an HTTPS www origin without a trailing slash.');
}

export default defineConfig({
  site: origin || legacy,
  base: origin ? '/' : '/Pynav',
  trailingSlash: 'always',
  // Include pricing in the config digest so cached articles rebuild when it changes.
  markdown: { remarkPlugins: [[remarkPricing, { price: proPrice }]] },
  // Keep the visual layout with each HTML page across atomic Pages deployments.
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap({ filter: (page) => !['/404/', '/404.html', origin ? '/' : '/Pynav/'].includes(new URL(page).pathname) })],
});
