import { formatProPrice } from '../config/pricing.mjs';

// Substitution au build, sans JavaScript côté visiteur et sans HTML injecté.
export default function remarkPricing() {
  return (tree, file) => {
    const lang = file.data.astro?.frontmatter?.lang;
    function walk(node) {
      if (node.type === 'text' && node.value.includes('{{proPrice}}')) {
        if (lang !== 'fr' && lang !== 'en') throw new Error('Un prix exige un article avec lang: fr ou en.');
        node.value = node.value.replaceAll('{{proPrice}}', formatProPrice(lang));
      }
      node.children?.forEach(walk);
    }
    walk(tree);
  };
}
