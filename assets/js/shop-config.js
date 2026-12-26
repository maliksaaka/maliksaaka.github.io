// Shop settings for the AI course guides. Edit one value, nothing else changes.
window.SHOP_CONFIG = {
  // Preview mode. true = Buy buttons show an inline preview note and never navigate.
  // false = Buy buttons go to the checkout links below.
  preview: false,

  // Nothing is unreleased at launch. This only applies to a product set to status: 'unreleased'.
  // What guides that are not released yet show: 'coming-soon' | 'waitlist' | 'preorder'.
  // A product can override this with its own "mode" value.
  unreleasedMode: 'coming-soon',

  // Full 5-Guide Bundle price in dollars. Change 59 here to swap it everywhere.
  bundlePrice: 59,

  products: [
    { id: 'guide-1', title: 'Your AI Chief of Staff',            price: 19, status: 'available', pages: 38, checkoutUrl: 'https://buy.stripe.com/bJedRa3tH4fNeBgdUq5J605' },
    { id: 'guide-2', title: 'The Zero-Slop Content Studio',      price: 24, status: 'available', pages: 38, checkoutUrl: 'https://buy.stripe.com/7sY9AU3tHfYvgJo5nU5J606', waitlistUrl: '' },
    { id: 'guide-3', title: 'Ship Without a Dev Team',           price: 29, status: 'available', pages: 26, checkoutUrl: 'https://buy.stripe.com/4gMaEY1lzh2z1Ou17E5J607', waitlistUrl: '' },
    { id: 'guide-4', title: 'The AI Usage and Stack Playbook',   price: 19, status: 'available', pages: 25, checkoutUrl: 'https://buy.stripe.com/dRm3cwe8l6nV50GcQm5J608', waitlistUrl: '' },
    { id: 'guide-5', title: 'The SAAK(AI) Method',               price: 29, status: 'available', pages: 31, checkoutUrl: 'https://buy.stripe.com/5kQ28sfcp4fNal08A65J609', waitlistUrl: '' },
    { id: 'bundle',  title: 'Full 5-Guide Bundle',               price: null,  status: 'available', checkoutUrl: 'https://buy.stripe.com/eVqfZi3tHaEb1OubMi5J60a', waitlistUrl: '' }
  ]
};
