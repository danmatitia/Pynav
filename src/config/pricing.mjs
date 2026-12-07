// Prix de référence App Store France. Le store affiche le tarif applicable.
export const proPrice = { amount: 12.99, currency: 'EUR' };

export function formatProPrice(lang = 'fr') {
  return new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-IE', {
    style: 'currency', currency: proPrice.currency,
  }).format(proPrice.amount);
}
