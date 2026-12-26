// Shop settings for the AI course guides. Edit one value, nothing else changes.
window.SHOP_CONFIG = {
  // Preview mode. true = Buy buttons show an inline preview note and never navigate.
  // false = Buy buttons go to the checkout links below.
  preview: false,

  // Nothing is unreleased at launch. This only applies to a product set to status: 'unreleased'.
  // What guides that are not released yet show: 'coming-soon' | 'waitlist' | 'preorder'.
  // A product can override this with its own "mode" value.
  unreleasedMode: 'coming-soon',

  // Full 4-Guide Bundle price in dollars. Change 69 to 59 here to swap it everywhere.
  bundlePrice: 69,

  products: [
    { id: 'guide-1', title: 'Your AI Chief of Staff',            price: 19.99, status: 'available', pages: 38, checkoutUrl: 'https://buy.stripe.com/cNi8wQ2pD27F9gW3fM5J600' },
    { id: 'guide-2', title: 'The Zero-Slop Content Studio',      price: 24.99, status: 'available', pages: 38, checkoutUrl: 'https://buy.stripe.com/7sY28s8O17rZ9gW2bI5J601', waitlistUrl: '' },
    { id: 'guide-3', title: 'Ship Without a Dev Team',           price: 29.99, status: 'available', pages: 26, checkoutUrl: 'https://buy.stripe.com/eVq7sM6FTaEbbp4g2y5J602', waitlistUrl: '' },
    { id: 'guide-4', title: 'The AI Usage and Stack Playbook',   price: 19.99, status: 'available', pages: 25, checkoutUrl: 'https://buy.stripe.com/8x29AU9S5h2zbp48A65J603', waitlistUrl: '' },
    { id: 'bundle',  title: 'Full 4-Guide Bundle',               price: null,  status: 'available', checkoutUrl: 'https://buy.stripe.com/4gM3cw0hv13BeBg03A5J604', waitlistUrl: '' }
  ]
};
