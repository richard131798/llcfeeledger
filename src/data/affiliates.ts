export interface AffiliatePartner {
  slug: string;
  name: string;
  badge: string;
  bestFor: string;
  serviceFee: number;
  raRenewalYearly: number;
  priceHint: string;
  desc: string;
  ctaLabel: string;
  url: string;
  enabled: boolean;
}

export const AFFILIATE_PARTNERS: AffiliatePartner[] = [
  {
    slug: 'northwest',
    name: 'Northwest Registered Agent',
    badge: 'Privacy Leader',
    bestFor: 'Anonymous WY / NM / DE + Privacy-by-Default',
    serviceFee: 39,
    raRenewalYearly: 125,
    priceHint: '$39 + state fee · 1st yr RA included',
    desc: 'Uses their physical street address on public Secretary of State filings by default, zero aggressive upsell funnels, and $125/yr flat RA renewals.',
    ctaLabel: 'File via Northwest →',
    url: 'https://www.northwestregisteredagent.com/',
    enabled: true,
  },
  {
    slug: 'zenbusiness',
    name: 'ZenBusiness',
    badge: 'Fastest Domestic',
    bestFor: 'US Domestic Filings + Automated Reminders',
    serviceFee: 0,
    raRenewalYearly: 199,
    priceHint: '$0 + state fee Starter · $199/yr RA',
    desc: 'Guided online filing wizard for US residents forming in their home state, with optional worry-free annual report compliance monitoring.',
    ctaLabel: 'Start at ZenBusiness →',
    url: 'https://www.zenbusiness.com/',
    enabled: true,
  },
  {
    slug: 'bizee',
    name: 'Bizee (Incfile)',
    badge: 'Lowest Year-1 Cash',
    bestFor: 'Budget Bootstrap + Free 1st-Yr RA',
    serviceFee: 0,
    raRenewalYearly: 119,
    priceHint: '$0 + state fee · Free 1st yr RA ($119/yr after)',
    desc: 'Minimal upfront Year-1 cash outlay ($0 service fee plus 12 months complimentary Registered Agent) for cost-sensitive domestic filings.',
    ctaLabel: 'Check Bizee $0 Filing →',
    url: 'https://bizee.com/',
    enabled: true,
  },
  {
    slug: 'stripe-atlas',
    name: 'Stripe Atlas',
    badge: 'VC & Global',
    bestFor: 'Venture Delaware C-Corp / Global Founders',
    serviceFee: 500,
    raRenewalYearly: 100,
    priceHint: '$500 flat (DE C-Corp / LLC + EIN + Docs)',
    desc: 'Purpose-built for venture-scale or international software founders who need Delaware incorporation, expedited IRS EIN, and instant Stripe/banking rails.',
    ctaLabel: 'Explore Stripe Atlas →',
    url: 'https://stripe.com/atlas',
    enabled: true,
  },
  {
    slug: 'mercury',
    name: 'Mercury Business Banking',
    badge: 'Post-EIN Banking',
    bestFor: 'Zero-Fee US LLC Operating & Treasury Account',
    serviceFee: 0,
    raRenewalYearly: 0,
    priceHint: '$0/mo checking · FDIC sweep + virtual cards',
    desc: 'Modern US business banking engineered for newly formed domestic and non-US LLCs once your Articles of Organization and IRS EIN arrive.',
    ctaLabel: 'Open Mercury Account →',
    url: 'https://mercury.com/',
    enabled: true,
  },
];

export function pickRecommendedPartner(formationCode: string, homeCode: string): AffiliatePartner {
  if (homeCode === 'INTL' && formationCode === 'DE') return AFFILIATE_PARTNERS[3]; // Stripe Atlas
  if (['WY', 'NM', 'DE', 'NV'].includes(formationCode) || homeCode === 'INTL') return AFFILIATE_PARTNERS[0]; // Northwest
  return AFFILIATE_PARTNERS[2]; // Bizee $0 + 1st yr RA for standard domestic
}
