import {
  STATES,
  RA_ANNUAL_FEE,
  DATA_AUDIT_DATE,
  calculateStructure,
  rankAll51States,
  fmtUsd,
} from './states';

export interface HandbookTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface HandbookSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: HandbookTable;
}

export interface HandbookLink {
  label: string;
  href: string;
}

export interface HandbookPlaybook {
  slug: string;
  title: string;
  seoTitle: string;
  metaDesc: string;
  category: string;
  readMinutes: number;
  auditDate: string;
  kicker: string;
  openingVerdict: string;
  keyStats: { label: string; value: string; tone?: 'gold' | 'jade' | 'amber' }[];
  sections: HandbookSection[];
  whenToWalkAway: {
    heading: string;
    summary: string;
    points: string[];
  };
  vaultHref: string;
  vaultLabel: string;
  relatedLinks: HandbookLink[];
}

// Live computations from Single Source of Truth (src/data/states.ts)
const wyDom = calculateStructure('WY', 'WY', 150000, 5, false);
const wyIntl = calculateStructure('WY', 'INTL', 150000, 5, true);
const deDom = calculateStructure('DE', 'DE', 150000, 5, false);
const deIntl = calculateStructure('DE', 'INTL', 150000, 5, true);
const nmDom = calculateStructure('NM', 'NM', 150000, 5, false);
const nmIntl = calculateStructure('NM', 'INTL', 150000, 5, true);
const nvDom = calculateStructure('NV', 'NV', 150000, 5, false);
const nvIntl = calculateStructure('NV', 'INTL', 150000, 5, true);

const caDomNoRA = calculateStructure('CA', 'CA', 150000, 5, false);
const caDomRA = calculateStructure('CA', 'CA', 150000, 5, true);
const caWyTrap = calculateStructure('WY', 'CA', 150000, 5, true);
const caDeTrap = calculateStructure('DE', 'CA', 150000, 5, true);
const caNvTrap = calculateStructure('NV', 'CA', 150000, 5, true);
const ca250k = calculateStructure('CA', 'CA', 250000, 5, false);
const ca500k = calculateStructure('CA', 'CA', 500000, 5, false);
const ca1m = calculateStructure('CA', 'CA', 1000000, 5, false);
const ca5m = calculateStructure('CA', 'CA', 5000000, 5, false);

const txDomNoRA = calculateStructure('TX', 'TX', 150000, 5, false);
const txDomRA = calculateStructure('TX', 'TX', 150000, 5, true);
const txDeTrap = calculateStructure('DE', 'TX', 150000, 5, true);
const txWyTrap = calculateStructure('WY', 'TX', 150000, 5, true);

const nyDomNoRA = calculateStructure('NY', 'NY', 150000, 5, false);
const nyDomRA = calculateStructure('NY', 'NY', 150000, 5, true);
const nyDeTrap = calculateStructure('DE', 'NY', 150000, 5, true);
const nyWyTrap = calculateStructure('WY', 'NY', 150000, 5, true);
const ny50k = calculateStructure('NY', 'NY', 80000, 5, false);
const ny250k = calculateStructure('NY', 'NY', 250000, 5, false);
const ny500k = calculateStructure('NY', 'NY', 500000, 5, false);
const ny1m = calculateStructure('NY', 'NY', 1000000, 5, false);

const flDomNoRA = calculateStructure('FL', 'FL', 150000, 5, false);
const flDomRA = calculateStructure('FL', 'FL', 150000, 5, true);
const flDeTrap = calculateStructure('DE', 'FL', 150000, 5, true);
const flWyTrap = calculateStructure('WY', 'FL', 150000, 5, true);

const ilDomNoRA = calculateStructure('IL', 'IL', 150000, 5, false);
const ilDomRA = calculateStructure('IL', 'IL', 150000, 5, true);
const ilWyTrap = calculateStructure('WY', 'IL', 150000, 5, true);

const maDomNoRA = calculateStructure('MA', 'MA', 150000, 5, false);
const maDeTrap = calculateStructure('DE', 'MA', 150000, 5, true);

const ranked51 = rankAll51States(false, 100000);
const ranked51RA = rankAll51States(true, 100000);
const top12Cheapest = ranked51.slice(0, 12);
const top10Costliest = [...ranked51].reverse().slice(0, 10);

export const HANDBOOK_PLAYBOOKS: HandbookPlaybook[] = [
  {
    slug: 'foreign-qualification-trap-explained',
    title: 'The Foreign Qualification Trap: Why Out-of-State LLCs Double Your 5-Year Bill',
    seoTitle: 'Foreign Qualification Trap Explained (2026 LLC Cost Audit)',
    metaDesc: `Forming in Wyoming or Delaware while living in CA, TX, NY, or FL wastes ${fmtUsd(caWyTrap.total - caDomRA.total)}–${fmtUsd(txDeTrap.total - txDomRA.total)} over 5 years. Exact 2026 audit.`,
    category: 'Structuring Traps',
    readMinutes: 7,
    auditDate: DATA_AUDIT_DATE,
    kicker: 'Foreign Qualification Audit · 2026 Statutory Ledger',
    openingVerdict: `If you physically live in a US state and manage an active business from home, forming your LLC in Wyoming, Delaware, or Nevada does NOT eliminate your home state's taxes or registration rules. Instead, it triggers Foreign Qualification — forcing you to pay statutory filing fees, annual reports, minimum franchise taxes, and Registered Agent retainers in TWO states simultaneously. Across California, Texas, New York, Florida, and Illinois, that single mistake burns between ${fmtUsd(caWyTrap.total - caDomRA.total)} and ${fmtUsd(txDeTrap.total - txDomRA.total)} in deadweight cash over 5 years.`,
    keyStats: [
      { label: 'CA Resident in DE (5-Yr)', value: fmtUsd(caDeTrap.total), tone: 'amber' },
      { label: 'TX Foreign Qual Penalty', value: fmtUsd(STATES.TX.foreignQual), tone: 'amber' },
      { label: 'TX Domestic 5-Yr Cost', value: fmtUsd(txDomNoRA.total), tone: 'jade' },
      { label: 'NY Foreign Qual + Pub', value: fmtUsd(STATES.NY.foreignQual + STATES.NY.pubFee), tone: 'gold' },
    ],
    sections: [
      {
        heading: 'How "Doing Business" Nexus Works in 2026',
        paragraphs: [
          'Every US state draws a bright line between where an LLC is legally organized (its "domestic" state) and where the LLC actually conducts business. Under state LLC acts, when an entity formed in Wyoming or Delaware operates physically in another state, that second state classifies it as a "Foreign LLC" and mandates a Certificate of Authority (Foreign Qualification).',
          'Founders routinely assume "remote online business" means zero physical nexus. State revenue departments disagree completely. Sitting at a desk in Los Angeles, Austin, Brooklyn, or Miami — signing contracts, writing code, managing ad accounts, or taking client calls — creates physical management nexus inside your state of residence. California Revenue & Taxation Code §23101 even defines a single resident manager directing operations from a spare bedroom as "doing business in California."',
          'The consequence is strictly additive. You do not swap California or New York rules for Wyoming rules; you stack Wyoming or Delaware statutory compliance directly on top of your home state compliance. Every dollar you send to Cheyenne or Dover is pure incremental overhead.',
        ],
        bullets: [
          'You pay Formation Filing in State A PLUS Foreign Qualification in your home state (up to $750 in Texas and South Dakota, $500 in Massachusetts, $250 in New York).',
          'You pay Annual Reports and Minimum Franchise Taxes in BOTH states every year — including Delaware’s $400/yr HB 400 tax and California’s $800/yr FTB tax.',
          'You lose the right to act as your own free Registered Agent in your formation state, locking in a mandatory $125/yr ($625/5yr) commercial Registered Agent bill forever.',
          'You maintain two separate compliance calendars, doubling your exposure to late penalties ($400 in Florida, $200 + 1.5%/mo in Delaware, administrative dissolution in Wyoming).',
        ],
      },
      {
        heading: 'Exact 5-Year Foreign Trap Penalty Across 6 Major Home States',
        paragraphs: [
          'The ledger below compares domestic formation in six major US home states against the real 5-year bill of forming out-of-state in Wyoming or Delaware and qualifying back home. Every figure is computed directly from 2026 statutory fee schedules at $150,000 annual revenue with commercial Registered Agents ($125/yr per state where applicable).',
          'Look closely at the Texas and California rows. A Texas resident who listens to generic startup advice and forms a Delaware LLC pays $750 just to enter Texas — 2.5x Texas’s $300 domestic fee — while paying Delaware $400 every June 1. Over 5 years, that founder spends ' + fmtUsd(txDeTrap.total) + ' instead of ' + fmtUsd(txDomNoRA.total) + ' (self-RA) or ' + fmtUsd(txDomRA.total) + ' (commercial RA).',
        ],
        table: {
          caption: '2026 5-Year Total Cost: Home Domestic vs. Out-of-State Foreign Qualification Trap ($150k Rev)',
          headers: ['Home State', 'Domestic (Self-RA)', 'Domestic (w/ RA)', 'Foreign WY Trap (w/ RA)', 'Foreign DE Trap (w/ RA)', '5-Yr Deadweight Loss (DE)'],
          rows: [
            ['California (CA)', fmtUsd(caDomNoRA.total), fmtUsd(caDomRA.total), fmtUsd(caWyTrap.total), fmtUsd(caDeTrap.total), '+' + fmtUsd(caDeTrap.total - caDomRA.total)],
            ['Texas (TX)', fmtUsd(txDomNoRA.total), fmtUsd(txDomRA.total), fmtUsd(txWyTrap.total), fmtUsd(txDeTrap.total), '+' + fmtUsd(txDeTrap.total - txDomRA.total)],
            ['New York (NY)', fmtUsd(nyDomNoRA.total), fmtUsd(nyDomRA.total), fmtUsd(nyWyTrap.total), fmtUsd(nyDeTrap.total), '+' + fmtUsd(nyDeTrap.total - nyDomRA.total)],
            ['Florida (FL)', fmtUsd(flDomNoRA.total), fmtUsd(flDomRA.total), fmtUsd(flWyTrap.total), fmtUsd(flDeTrap.total), '+' + fmtUsd(flDeTrap.total - flDomRA.total)],
            ['Illinois (IL)', fmtUsd(ilDomNoRA.total), fmtUsd(ilDomRA.total), fmtUsd(ilWyTrap.total), fmtUsd(calculateStructure('DE', 'IL', 150000, 5, true).total), '+' + fmtUsd(calculateStructure('DE', 'IL', 150000, 5, true).total - ilDomRA.total)],
            ['Massachusetts (MA)', fmtUsd(maDomNoRA.total), fmtUsd(calculateStructure('MA', 'MA', 150000, 5, true).total), fmtUsd(calculateStructure('WY', 'MA', 150000, 5, true).total), fmtUsd(maDeTrap.total), '+' + fmtUsd(maDeTrap.total - calculateStructure('MA', 'MA', 150000, 5, true).total)],
          ],
        },
      },
      {
        heading: 'What Actually Happens If You Skip Foreign Qualification?',
        paragraphs: [
          'Some incorporation promoters whisper that you can simply form in Wyoming and ignore your home state. That gamble carries four concrete legal and financial penalties that dwarf any modest filing fee.',
          'First, you lose standing to sue in your home state’s courts. If a local client stiffs you on a $35,000 invoice or breaches a contract, an unqualified foreign LLC is barred by statute from maintaining a lawsuit until it pays back registration fees, interest, and statutory penalties.',
          'Second, your home state’s Department of Revenue discovers the entity automatically through federal tax-return data sharing. When you report Schedule C or Form 1065 pass-through income on your state personal return, your home state sees a Wyoming EIN earning income from your local address. California FTB assesses an automatic $2,000 per-year penalty for failure to qualify, on top of retroactive $800/yr franchise taxes plus interest.',
          'Third, local business banks, commercial landlords, payroll providers (Gusto, Rippling), and state workers’ comp portals verify Certificate of Authority status before onboarding you in your home state. Trying to hide an active operating business behind an unqualified out-of-state LLC collapses the moment you hire Employee #1 or sign a lease.',
        ],
      },
      {
        heading: 'The Only Three Scenarios Where Out-of-State Formation Makes Mathematical Sense',
        paragraphs: [
          'Out-of-state formation is not universally wrong — it is simply mis-sold to 90% of US domestic founders. There are exactly three situations where forming outside your state of residence is legally clean and mathematically rational:',
        ],
        bullets: [
          '1. Non-US International Founders (Zero US Physical Nexus): If you live outside the United States with no US office, warehouse, or W-2 employees, you have zero domestic state nexus. Forming in Wyoming (' + fmtUsd(wyIntl.total) + '/5yr w/ RA) or New Mexico (' + fmtUsd(nmIntl.total) + '/5yr w/ RA) avoids the Foreign Trap completely.',
          '2. Institutional Venture Capital Startups (Delaware C-Corp): If you are raising priced equity rounds from US venture funds, incorporate a Delaware C-Corp (not a Delaware LLC), accept the home-state foreign qualification fee as the cost of VC rails, and never waste money on a Delaware LLC first.',
          '3. Passive Real Estate or Holding Companies in That Specific State: Forming a Wyoming LLC to hold real estate located in Wyoming — or using a Wyoming parent holding LLC strictly for multi-state asset segregation where the legal budget already accounts for duplicate fees.',
        ],
      },
    ],
    whenToWalkAway: {
      heading: 'When to Walk Away From Out-of-State Formation',
      summary:
        'Form directly in your home state today and skip Wyoming, Delaware, and Nevada completely if ANY of the following apply:',
      points: [
        'You live inside the United States and run an active agency, SaaS, e-commerce, consulting, or local service business from your home state.',
        'You think Wyoming or Nevada will cut your California, New York, or Illinois state income taxes — pass-through LLC income is taxed where you live and work, period.',
        'You are bootstrapping below $250k/yr in revenue and cannot justify lighting $965 to $3,185 on fire over 5 years for duplicate registrations and Registered Agent bills.',
      ],
    },
    vaultHref: '/?f=DE&h=CA#vault',
    vaultLabel: 'Model Your Own Foreign Trap in the 5-Year Vault →',
    relatedLinks: [
      { label: 'California vs. Wyoming LLC Audit', href: '/compare/california-vs-wyoming/' },
      { label: 'Texas vs. Delaware LLC Audit', href: '/compare/texas-vs-delaware/' },
      { label: 'New York vs. Delaware LLC Audit', href: '/compare/new-york-vs-delaware/' },
      { label: 'All 51 States 2026 Fee Directory', href: '/states/' },
    ],
  },
  {
    slug: 'delaware-400-llc-tax-hb400-2026',
    title: 'Delaware HB 400 in 2026: The $400 Annual LLC Tax & 5-Year Math',
    seoTitle: 'Delaware HB 400: $400 Annual LLC Tax Audit (2026 Ledger)',
    metaDesc: `Delaware HB 400 raised the flat LLC annual tax to $400/yr due June 1 — pushing 5-year cost to ${fmtUsd(deDom.total)} statutory / ${fmtUsd(deIntl.total)} w/ RA.`,
    category: 'Statutory Tax Updates',
    readMinutes: 6,
    auditDate: DATA_AUDIT_DATE,
    kicker: 'Delaware Division of Corporations · HB 400 Update',
    openingVerdict: `Outdated comparison guides across the web still quote Delaware's LLC annual tax at $300/yr. Under Delaware House Bill 400, the flat annual tax for every Delaware LLC is $400/yr due June 1 — even if your LLC earned $0 revenue. That lifts 5-year Delaware LLC maintenance to ${fmtUsd(deDom.total)} in statutory fees alone (${fmtUsd(deIntl.total)} with a $125/yr Registered Agent), making Delaware ${fmtUsd(deIntl.total - wyIntl.total)} more expensive than Wyoming and ${fmtUsd(deIntl.total - nmIntl.total)} more expensive than New Mexico.`,
    keyStats: [
      { label: 'DE Annual Flat Tax (HB 400)', value: '$400 / yr', tone: 'amber' },
      { label: 'DE 5-Yr Statutory Total', value: fmtUsd(deDom.total), tone: 'amber' },
      { label: 'DE 5-Yr Total w/ RA', value: fmtUsd(deIntl.total), tone: 'gold' },
      { label: '5-Yr Savings Picking WY', value: fmtUsd(deIntl.total - wyIntl.total), tone: 'jade' },
    ],
    sections: [
      {
        heading: 'Exact Breakdown of Delaware LLC Fees After HB 400',
        paragraphs: [
          'Delaware does not require LLCs to file a traditional Annual Report with member names or business addresses. Instead, every domestic and foreign LLC registered in Delaware pays a flat annual alternative entity tax to the Delaware Division of Corporations by June 1 for the prior calendar year.',
          'Before HB 400, that flat tax sat at $300/yr for over a decade. At $400/yr, Delaware now ranks as the 4th most expensive US jurisdiction for 5-year domestic statutory LLC maintenance — behind only California (' + fmtUsd(caDomNoRA.total) + '), Massachusetts (' + fmtUsd(maDomNoRA.total) + '), and Rhode Island (' + fmtUsd(calculateStructure('RI', 'RI', 100000, 5, false).total) + ').',
          'Missing the June 1 deadline triggers an immediate, automatic $200 flat statutory penalty plus 1.5% monthly interest on the unpaid tax and penalty combined. If you forget for one year, a single $400 bill turns into $600+ immediately and strips your Certificate of Good Standing — freezing bank compliance renewals and payment processor verifications.',
        ],
        table: {
          caption: 'Delaware LLC vs. Wyoming, New Mexico & Nevada (2026 5-Year Out-of-State / Non-US Comparison)',
          headers: ['Jurisdiction', 'Yr-1 Statutory', 'Annual Fee / Tax', '5-Yr Statutory', '5-Yr w/ $125/yr RA', 'Spread vs. DE'],
          rows: [
            ['Delaware (DE)', fmtUsd(deDom.year1Cash), '$400/yr tax', fmtUsd(deDom.total), fmtUsd(deIntl.total), 'Baseline'],
            ['Wyoming (WY)', fmtUsd(wyDom.year1Cash), '$60/yr min', fmtUsd(wyDom.total), fmtUsd(wyIntl.total), '-' + fmtUsd(deIntl.total - wyIntl.total)],
            ['New Mexico (NM)', fmtUsd(nmDom.year1Cash), '$0/yr', fmtUsd(nmDom.total), fmtUsd(nmIntl.total), '-' + fmtUsd(deIntl.total - nmIntl.total)],
            ['Nevada (NV)', fmtUsd(nvDom.year1Cash), '$350/yr', fmtUsd(nvDom.total), fmtUsd(nvIntl.total), '-' + fmtUsd(deIntl.total - nvIntl.total)],
          ],
        },
      },
      {
        heading: 'The Delaware LLC vs. Delaware C-Corp Confusion',
        paragraphs: [
          'Ninety percent of bootstrapped founders who form a Delaware LLC do so because they heard "investors require Delaware." That statement is half-true and dangerously misleading. Institutional US venture capitalists, Y Combinator, and angel syndicates require a Delaware C-Corporation — NOT a Delaware LLC.',
          'Venture funds cannot invest in pass-through LLCs because K-1 partnership tax allocations create Unrelated Business Taxable Income (UBTI) problems for their tax-exempt LPs (university endowments and pension funds). If you form a Delaware LLC today and later raise a seed round, your startup counsel still has to execute a statutory conversion into a Delaware C-Corp anyway — which costs roughly the same legal effort whether you convert from a California LLC, a Wyoming LLC, or a Delaware LLC.',
          'Paying Delaware $400/yr + $125/yr RA for three years while bootstrapping an LLC buys you zero shortcut into VC fundraising and zero tax benefit.',
        ],
      },
      {
        heading: 'When Delaware’s $400/yr Tax Actually Pays for Itself',
        paragraphs: [
          'There are exactly three narrow cases where paying ' + fmtUsd(deIntl.total) + ' over 5 years for a Delaware LLC is completely justified:',
        ],
        bullets: [
          '1. Complex Multi-Investor Joint Ventures & Real Estate Syndications: Institutional LPs and family offices investing in private equity waterfalls or real estate SPVs specifically require Delaware LLC Operating Agreements backed by Delaware Court of Chancery freedom-of-contract case law (including fiduciary duty waivers).',
          '2. High-Value SaaS or Licensing Entities Preparing for Private Equity M&A: Corporate buyers’ M&A attorneys move fastest on Delaware LLCs because they know Delaware’s LLC Act cold.',
          '3. You Physically Live in Delaware: Delaware domestic founders avoid Foreign Qualification elsewhere and benefit from 0% Delaware sales tax.',
        ],
      },
      {
        heading: 'Year-by-Year Cashflow: Delaware vs. Wyoming (2026–2030)',
        paragraphs: [
          'For a non-US founder or borderless digital LLC requiring a commercial Registered Agent ($125/yr), Delaware burns $635 in Year 1 ($110 filing + $400 tax + $125 RA) and $525 every year after. Wyoming burns $225 in Year 1 ($100 filing + $125 RA) and $185 every year after ($60 license tax + $125 RA). By Year 5, choosing Wyoming keeps ' + fmtUsd(deIntl.total - wyIntl.total) + ' in your operating bank account.',
        ],
        table: {
          caption: 'Year-by-Year Non-US Founder Cashflow (Including $125/yr Commercial RA)',
          headers: ['Year', 'Delaware (DE)', 'Wyoming (WY)', 'New Mexico (NM)', 'Cumulative Savings (WY vs DE)'],
          rows: [
            ['Year 1', fmtUsd(deIntl.yearly[0]), fmtUsd(wyIntl.yearly[0]), fmtUsd(nmIntl.yearly[0]), fmtUsd(deIntl.yearly[0] - wyIntl.yearly[0])],
            ['Year 2', fmtUsd(deIntl.yearly[1]), fmtUsd(wyIntl.yearly[1]), fmtUsd(nmIntl.yearly[1]), fmtUsd((deIntl.yearly[0] + deIntl.yearly[1]) - (wyIntl.yearly[0] + wyIntl.yearly[1]))],
            ['Year 3', fmtUsd(deIntl.yearly[2]), fmtUsd(wyIntl.yearly[2]), fmtUsd(nmIntl.yearly[2]), fmtUsd(deIntl.yearly.slice(0, 3).reduce((a, b) => a + b, 0) - wyIntl.yearly.slice(0, 3).reduce((a, b) => a + b, 0))],
            ['Year 4', fmtUsd(deIntl.yearly[3]), fmtUsd(wyIntl.yearly[3]), fmtUsd(nmIntl.yearly[3]), fmtUsd(deIntl.yearly.slice(0, 4).reduce((a, b) => a + b, 0) - wyIntl.yearly.slice(0, 4).reduce((a, b) => a + b, 0))],
            ['Year 5', fmtUsd(deIntl.yearly[4]), fmtUsd(wyIntl.yearly[4]), fmtUsd(nmIntl.yearly[4]), fmtUsd(deIntl.total - wyIntl.total)],
            ['5-Year Total', fmtUsd(deIntl.total), fmtUsd(wyIntl.total), fmtUsd(nmIntl.total), fmtUsd(deIntl.total - wyIntl.total)],
          ],
        },
      },
    ],
    whenToWalkAway: {
      heading: 'When to Walk Away From a Delaware LLC',
      summary:
        'Do not form a Delaware LLC in 2026 under any of these conditions:',
      points: [
        'You live in another US state (CA, TX, NY, FL, IL) and are running a solo or small-team operating business — Delaware adds $2,735+ on top of your home state Foreign Qualification.',
        'You are a bootstrapped non-US founder with no institutional LP investors — Wyoming saves $1,770 and New Mexico saves $2,060 over 5 years.',
        'You are actively pitching US venture capital — skip the LLC completely and incorporate a Delaware C-Corp via Stripe Atlas or startup counsel.',
      ],
    },
    vaultHref: '/?f=DE&h=INTL#vault',
    vaultLabel: 'Audit Delaware HB 400 in the 5-Year Vault →',
    relatedLinks: [
      { label: 'Wyoming vs. Delaware LLC Audit', href: '/compare/wyoming-vs-delaware/' },
      { label: 'Delaware vs. New Mexico LLC Audit', href: '/compare/delaware-vs-new-mexico/' },
      { label: 'Delaware 2026 State Ledger', href: '/state/delaware/' },
      { label: 'Non-US Founder Formation Playbook', href: '/handbook/non-us-founder-wyoming-vs-delaware-vs-new-mexico/' },
    ],
  },
  {
    slug: 'california-800-franchise-tax-and-gross-receipts',
    title: 'California $800 LLC Franchise Tax & Gross Receipts Fee Tiers (2026)',
    seoTitle: 'California $800 LLC Tax + Gross Receipts Tiers (2026)',
    metaDesc: `California LLCs owe $800/yr FTB tax (${fmtUsd(caDomNoRA.total)}/5yr floor) plus $900–$11,790/yr Gross Receipts Fees starting at $250k revenue. Exact 2026 rules.`,
    category: 'High-Tax States',
    readMinutes: 7,
    auditDate: DATA_AUDIT_DATE,
    kicker: 'California Franchise Tax Board · Form 3522 & Form 568',
    openingVerdict: `California is the highest-cost LLC jurisdiction in the United States by a massive margin. Every LLC organized or doing business in California owes the Franchise Tax Board (FTB) a mandatory $800 annual minimum tax starting in Year 1 (${fmtUsd(caDomNoRA.total)} over 5 years before Registered Agent fees) — AND an additional tiered Gross Receipts Fee of $900 to $11,790/yr once total California gross revenue hits $250,000. Trying to dodge California by forming in Wyoming or Nevada fails completely and pushes your 5-year bill to ${fmtUsd(caWyTrap.total)}–${fmtUsd(caNvTrap.total)}.`,
    keyStats: [
      { label: 'CA 5-Yr Floor (<$250k Rev)', value: fmtUsd(caDomNoRA.total), tone: 'amber' },
      { label: 'CA 5-Yr at $500k Rev', value: fmtUsd(ca500k.total), tone: 'amber' },
      { label: 'CA 5-Yr at $1M Rev', value: fmtUsd(ca1m.total), tone: 'amber' },
      { label: 'Year-1 $800 Waiver Status', value: 'Expired (2024)', tone: 'gold' },
    ],
    sections: [
      {
        heading: 'The Two Stacked California LLC Taxes Most Founders Confuse',
        paragraphs: [
          'California’s Secretary of State filing fees look harmless on paper: $70 for Articles of Organization (Form LLC-1) and $20 for the Statement of Information (Form LLC-12, due within 90 days of formation and every two years thereafter). That $90 Year-1 filing fee is why cheap formation websites mislead California founders.',
          'The real bill comes from the California Franchise Tax Board (FTB) via two separate statutory levies. First, Form 3522 imposes an $800 annual LLC tax due on the 15th day of the 4th month of your tax year (April 15 for calendar-year LLCs). Note that California’s temporary COVID-era Year-1 $800 exemption (AB 85) expired on January 1, 2024 — every LLC formed in 2026 owes the full $800 in Year 1.',
          'Second, California Revenue & Taxation Code §17942 imposes a Gross Receipts Fee on top of the $800 tax once total California-sourced gross receipts (top-line revenue, NOT net profit!) hit $250,000. Low-margin e-commerce, wholesale, and agency founders get crushed here: an LLC doing $1,000,000 in sales at a 5% net margin ($50,000 profit) still owes $800 + $6,000 = $6,800/yr in California entity-level fees before paying a cent of personal income tax.',
        ],
        table: {
          caption: '2026 California Domestic LLC 5-Year Statutory Cost by Gross Revenue Tier (Self-RA)',
          headers: ['Annual CA Gross Receipts', 'FTB Min Tax/Yr', 'Gross Receipts Fee/Yr', 'Year-1 Cash', '5-Year Total (Statutory)'],
          rows: [
            ['Under $250,000', '$800', '$0', fmtUsd(caDomNoRA.year1Cash), fmtUsd(caDomNoRA.total)],
            ['$250,000 – $499,999', '$800', '$900', fmtUsd(ca250k.year1Cash), fmtUsd(ca250k.total)],
            ['$500,000 – $999,999', '$800', '$2,500', fmtUsd(ca500k.year1Cash), fmtUsd(ca500k.total)],
            ['$1,000,000 – $4,999,999', '$800', '$6,000', fmtUsd(ca1m.year1Cash), fmtUsd(ca1m.total)],
            ['$5,000,000+', '$800', '$11,790', fmtUsd(ca5m.year1Cash), fmtUsd(ca5m.total)],
          ],
        },
      },
      {
        heading: 'Why Forming in Wyoming, Delaware, or Nevada Fails California Residents',
        paragraphs: [
          'Every week, California founders ask whether forming a Wyoming or Nevada LLC escapes the $800 FTB fee. The statutory answer under R&TC §23101 is an unambiguous NO. If a California resident is the managing member or makes operational decisions from California, the FTB treats that out-of-state LLC as doing business in California.',
          'Rather than saving $800/yr, you trigger the California Foreign Qualification Trap: you pay $90 to register as a Foreign LLC with the California Secretary of State, pay the exact same $800/yr FTB tax and Gross Receipts Fees, AND pay ongoing statutory + Registered Agent fees in Wyoming (' + fmtUsd(caWyTrap.total) + '/5yr), Nevada (' + fmtUsd(caNvTrap.total) + '/5yr), or Delaware (' + fmtUsd(caDeTrap.total) + '/5yr).',
        ],
        table: {
          caption: 'California Resident 5-Year Outlay ($150k Revenue, With Commercial RA)',
          headers: ['Entity Strategy', 'Home State Fees', 'Out-of-State Fees + RA', '5-Year Total', 'Penalty vs. Domestic CA'],
          rows: [
            ['Domestic California LLC (Self-RA)', fmtUsd(caDomNoRA.total), '$0', fmtUsd(caDomNoRA.total), 'Optimal Baseline'],
            ['Domestic California LLC (Commercial RA)', fmtUsd(caDomRA.total), '$0', fmtUsd(caDomRA.total), '+' + fmtUsd(RA_ANNUAL_FEE * 5) + ' (Optional Privacy)'],
            ['Wyoming LLC + CA Foreign Qual', fmtUsd(caWyTrap.homeForeignTotal), fmtUsd(caWyTrap.formationTotal), fmtUsd(caWyTrap.total), '+' + fmtUsd(caWyTrap.total - caDomRA.total) + ' Deadweight'],
            ['Nevada LLC + CA Foreign Qual', fmtUsd(caNvTrap.homeForeignTotal), fmtUsd(caNvTrap.formationTotal), fmtUsd(caNvTrap.total), '+' + fmtUsd(caNvTrap.total - caDomRA.total) + ' Deadweight'],
            ['Delaware LLC + CA Foreign Qual', fmtUsd(caDeTrap.homeForeignTotal), fmtUsd(caDeTrap.formationTotal), fmtUsd(caDeTrap.total), '+' + fmtUsd(caDeTrap.total - caDomRA.total) + ' Deadweight'],
          ],
        },
      },
      {
        heading: 'Legitimate Ways California Founders Reduce Entity Drag',
        paragraphs: [
          'You cannot out-jurisdiction California while living in California, but you can optimize entity type and calendar timing legally:',
        ],
        bullets: [
          '1. Elect S-Corp Tax Status at $250k+ Gross Receipts (Low Margin): California S-Corporations do NOT pay the $900–$11,790 LLC Gross Receipts Fee. Instead, California S-Corps pay 1.5% of NET income (subject to the $800 minimum). If you generate $1M in gross sales with $100k net profit, an LLC owes $6,800 ($800 + $6,000 GRF) while an S-Corp owes just $1,500 (1.5% of $100k) — saving $5,300/yr legally.',
          '2. Respect the 15-Day Rule in December: Under California R&TC §17946, if you form an LLC during the final 15 days of your tax year (December 17–31) and conduct zero business during those days, you avoid triggering an entire extra $800 FTB year for two weeks of existence. Wait until January 2 if you are launching in late December.',
          '3. File Formal Dissolution Before Year-End: If you shut down a California LLC, submit your Certificate of Cancellation (Form LLC-4/7) and final FTB return before December 31 — leaving a dormant LLC open accrues $800 every single April 15 even on $0 revenue.',
        ],
      },
    ],
    whenToWalkAway: {
      heading: 'When to Walk Away From a Standard California LLC',
      summary:
        'Pause before forming a default pass-through California LLC in these three situations:',
      points: [
        'You operate a low-margin high-revenue business ($500k+ gross sales with <15% margin) — California’s top-line Gross Receipts Fee ($2,500–$11,790/yr) will punish you; compare a California S-Corp with your CPA immediately.',
        'You are testing an unvalidated $0-revenue side project — operating briefly as a sole proprietorship with a $40 county DBA avoids locking in an immediate $800 FTB bill until your first paying customers arrive.',
        'You do NOT live in California and have zero California physical presence — never register in California unless you exceed California economic nexus thresholds.',
      ],
    },
    vaultHref: '/?f=CA&h=CA#vault',
    vaultLabel: 'Test Your CA Revenue Tier in the 5-Year Vault →',
    relatedLinks: [
      { label: 'California 2026 State Ledger', href: '/state/california/' },
      { label: 'California vs. Wyoming LLC Audit', href: '/compare/california-vs-wyoming/' },
      { label: 'California vs. Delaware LLC Audit', href: '/compare/california-vs-delaware/' },
      { label: 'California vs. Nevada LLC Audit', href: '/compare/california-vs-nevada/' },
    ],
  },
  {
    slug: 'new-york-llc-publication-requirement-albany-strategy',
    title: 'New York LLC Publication Requirement: The Albany County $450 Strategy',
    seoTitle: 'NY LLC Publication Requirement: Albany $450 Strategy (2026)',
    metaDesc: `Cut New York's mandatory 6-week LLC newspaper publication from $1,400+ in NYC down to ~$450 via Albany County, plus exact 2026 IT-204-LL fee tiers.`,
    category: 'Compliance Playbooks',
    readMinutes: 6,
    auditDate: DATA_AUDIT_DATE,
    kicker: 'NY LLC Law §206 & §802 · Publication Playbook',
    openingVerdict: `New York LLC Law §206 requires every newly formed New York LLC (and every Foreign LLC qualifying under §802) to publish formation notices in two county-designated newspapers — one daily, one weekly — for six consecutive weeks within 120 days of formation, followed by a $50 Certificate of Publication. Publishing in Manhattan or Brooklyn costs $1,200–$1,800. Designating an Albany County Registered Agent on your initial Articles drops publication to ~$450, holding 5-year domestic NY costs to ${fmtUsd(nyDomNoRA.total)} (at $150k revenue) instead of $2,000+.`,
    keyStats: [
      { label: 'Albany County Publication', value: '~$450 total', tone: 'jade' },
      { label: 'NYC / Manhattan Publication', value: '$1,200–$1,800', tone: 'amber' },
      { label: 'NY 5-Yr Domestic (Albany)', value: fmtUsd(nyDomNoRA.total), tone: 'gold' },
      { label: 'NY + DE Foreign Trap', value: fmtUsd(nyDeTrap.total), tone: 'amber' },
    ],
    sections: [
      {
        heading: 'How the Albany County Publication Strategy Works (100% Statutory)',
        paragraphs: [
          'Section 206 ties your required newspapers to the county listed in Article 2 of your Articles of Organization ("The county within this state in which the office of the limited liability company is to be located"). It does NOT require that county to match your personal apartment address.',
          'Because Manhattan (New York County) and Brooklyn (Kings County) clerks designate high-circulation legal dailies like the New York Law Journal, ad rates routinely run $1,200 to $1,800 for a six-week run. By contrast, Albany County designates regional newspapers whose six-week legal notice packages plus affidavits run roughly $250–$450 total (including the $50 NY Department of State Certificate of Publication fee).',
          'Execution takes four exact steps: (1) Engage a commercial Registered Agent with a physical street address in Albany County; (2) List "Albany County" as your county of office on your $200 initial Articles of Organization; (3) Complete the 6-week publication in two Albany County clerk-designated papers within 120 days and file the $50 Certificate of Publication; (4) If you later need your county of record updated to New York or Kings County, file a $30 Certificate of Change AFTER your Certificate of Publication is approved.',
        ],
      },
      {
        heading: 'Why Forming in Wyoming or Delaware Does NOT Escape NY Publication',
        paragraphs: [
          'New York founders frequently ask whether forming a Delaware or Wyoming LLC lets them skip newspaper publication. Under New York LLC Law §802, the answer is an absolute NO. The moment you file an Application for Authority ($250 — $50 more than domestic NY’s $200) to operate legally in New York, §802 triggers the exact same 120-day, 6-week two-newspaper publication mandate.',
          'Instead of saving money, a New York resident who forms in Delaware pays ' + fmtUsd(nyDeTrap.total) + ' over 5 years vs. ' + fmtUsd(nyDomRA.total) + ' domestic with RA (' + fmtUsd(nyDomNoRA.total) + ' self-RA) — losing ' + fmtUsd(nyDeTrap.total - nyDomRA.total) + ' purely to Delaware fees.',
        ],
        table: {
          caption: 'New York Resident 5-Year LLC Cost by Strategy & Revenue Tier (Using Albany ~$450 Publication)',
          headers: ['Strategy / NY Gross Income Tier', 'Setup + Pub', 'Biennial ($9/2yr)', 'IT-204-LL (5-Yr)', '5-Year Total'],
          rows: [
            ['NY Domestic (<$100k rev, Self-RA)', '$650', '$18', '$125 ($25/yr)', fmtUsd(ny50k.total)],
            ['NY Domestic ($100k–$249k, Self-RA)', '$650', '$18', '$250 ($50/yr)', fmtUsd(nyDomNoRA.total)],
            ['NY Domestic ($250k–$499k, Self-RA)', '$650', '$18', '$875 ($175/yr)', fmtUsd(ny250k.total)],
            ['NY Domestic ($500k–$999k, Self-RA)', '$650', '$18', '$2,500 ($500/yr)', fmtUsd(ny500k.total)],
            ['NY Domestic ($1M+ rev, Self-RA)', '$650', '$18', '$7,500 ($1,500/yr)', fmtUsd(ny1m.total)],
            ['WY LLC + NY Foreign Qual ($150k, w/ RA)', '$800 + WY', '$18 + WY', '$250 + Dual RA', fmtUsd(nyWyTrap.total)],
            ['DE LLC + NY Foreign Qual ($150k, w/ RA)', '$810 + DE', '$18 + DE', '$250 + Dual RA', fmtUsd(nyDeTrap.total)],
          ],
        },
      },
      {
        heading: 'What Happens If You Ignore the 120-Day Publication Deadline?',
        paragraphs: [
          'New York does not dissolve your LLC automatically on Day 121, nor does it strip your personal limited liability shield. However, under §206(b), the Department of State suspends your LLC’s legal authority to carry on, conduct, or transact business in New York.',
          'In practical terms, an unpublished New York LLC cannot bring a lawsuit in New York courts to enforce contracts or collect unpaid client invoices, and cannot obtain a clean Certificate of Status (Good Standing) required by commercial lenders, enterprise procurement teams, or M&A buyers. You can cure the suspension at any time by completing publication and filing the $50 Certificate of Publication — meaning delaying only creates unnecessary risk when Albany County makes compliance ~$450 upfront.',
        ],
      },
    ],
    whenToWalkAway: {
      heading: 'When to Walk Away From New York LLC Formation',
      summary:
        'Skip New York formation or rethink your entity type immediately if:',
      points: [
        'You live outside New York or internationally — never pick New York voluntarily when Wyoming (' + fmtUsd(wyIntl.total) + '/5yr w/ RA) and New Mexico (' + fmtUsd(nmIntl.total) + '/5yr w/ RA) have zero publication laws and zero IT-204-LL fees.',
        'You are a New York City founder choosing between an LLC and an S-Corp/C-Corp: New York Corporations (Inc.) are completely EXEMPT from the 6-week newspaper publication requirement ($125 filing fee, $0 publication), though NYC levies an 8.85% General Corporation Tax on S-Corps — model both with a NYC CPA before choosing.',
        'You plan to list Manhattan on your Articles without checking Albany County RA pricing first — paying $1,500 for the New York Law Journal is pure voluntary waste.',
      ],
    },
    vaultHref: '/?f=NY&h=NY#vault',
    vaultLabel: 'Calculate NY Fees + IT-204-LL in the Vault →',
    relatedLinks: [
      { label: 'New York 2026 State Ledger', href: '/state/new-york/' },
      { label: 'New York vs. Delaware LLC Audit', href: '/compare/new-york-vs-delaware/' },
      { label: 'New York vs. Wyoming LLC Audit', href: '/compare/new-york-vs-wyoming/' },
      { label: 'Foreign Qualification Trap Explained', href: '/handbook/foreign-qualification-trap-explained/' },
    ],
  },
  {
    slug: 'non-us-founder-wyoming-vs-delaware-vs-new-mexico',
    title: 'Non-US Founder US LLC Guide (2026): Wyoming vs. Delaware vs. New Mexico',
    seoTitle: 'Non-US Founder LLC: WY vs DE vs NM (2026 Tax Guide)',
    metaDesc: `Non-US founders pay ${fmtUsd(nmIntl.total)} (NM), ${fmtUsd(wyIntl.total)} (WY), or ${fmtUsd(deIntl.total)} (DE) over 5 years w/ RA. Plus IRS Form 5472 $25,000 penalty warning.`,
    category: 'International Founders',
    readMinutes: 7,
    auditDate: DATA_AUDIT_DATE,
    kicker: 'International Founder Structuring · Zero US Nexus',
    openingVerdict: `Non-US founders with zero US offices, warehouses, or W-2 employees are the ONLY group completely immune to the Foreign Qualification Trap. Your 5-year all-in cost (statutory fees + $125/yr commercial Registered Agent) is ${fmtUsd(nmIntl.total)} in New Mexico, ${fmtUsd(wyIntl.total)} in Wyoming, or ${fmtUsd(deIntl.total)} in Delaware after HB 400. Pick Wyoming for the best all-around balance of privacy, Stripe/Mercury banking, and charging-order protection; pick New Mexico to save ${fmtUsd(wyIntl.total - nmIntl.total)} with zero annual state reports; pick Delaware strictly as a C-Corp when raising US venture capital.`,
    keyStats: [
      { label: 'New Mexico 5-Yr (w/ RA)', value: fmtUsd(nmIntl.total), tone: 'jade' },
      { label: 'Wyoming 5-Yr (w/ RA)', value: fmtUsd(wyIntl.total), tone: 'gold' },
      { label: 'Delaware 5-Yr (w/ RA)', value: fmtUsd(deIntl.total), tone: 'amber' },
      { label: 'IRS Form 5472 Penalty', value: '$25,000 / yr', tone: 'amber' },
    ],
    sections: [
      {
        heading: 'Head-to-Head 5-Year Ledger for Non-US Founders (2026)',
        paragraphs: [
          'Because a non-resident founder cannot serve as their own US physical Registered Agent, every state requires a commercial Registered Agent ($125/yr = $625 over 5 years). Adding that mandatory RA retainer to 2026 statutory fees produces the exact 5-year cash outlay below.',
          'Notice how Delaware HB 400 blew open the cost gap. Delaware now costs ' + fmtUsd(deIntl.total - wyIntl.total) + ' more than Wyoming and ' + fmtUsd(deIntl.total - nmIntl.total) + ' more than New Mexico over 5 years — money that goes straight into Delaware’s general fund without improving your Stripe approval odds, Mercury onboarding speed, or federal IRS tax treatment.',
        ],
        table: {
          caption: '2026 Non-US Founder 5-Year All-In Cost Comparison (Includes $125/yr Commercial RA)',
          headers: ['Metric', 'New Mexico (NM)', 'Wyoming (WY)', 'Delaware (DE)', 'Nevada (NV)'],
          rows: [
            ['Year-1 Statutory Filing', fmtUsd(STATES.NM.filing), fmtUsd(STATES.WY.filing), fmtUsd(STATES.DE.filing), fmtUsd(STATES.NV.filing)],
            ['Annual State Report / Tax', '$0/yr', '$60/yr min', '$400/yr (HB 400)', '$350/yr'],
            ['5-Yr Commercial RA ($125/yr)', '$625', '$625', '$625', '$625'],
            ['Year-1 Cash Outlay', fmtUsd(nmIntl.year1Cash), fmtUsd(wyIntl.year1Cash), fmtUsd(deIntl.year1Cash), fmtUsd(nvIntl.year1Cash)],
            ['5-Year All-In Total', fmtUsd(nmIntl.total), fmtUsd(wyIntl.total), fmtUsd(deIntl.total), fmtUsd(nvIntl.total)],
            ['Public Member Anonymity', '5 / 5 (Hidden)', '5 / 5 (Hidden)', '4 / 5 (Hidden)', '4 / 5 (Managers Listed)'],
            ['Best Use Case', 'Ultra-lean / Zero Reports', 'Default Global LLC Winner', 'VC C-Corp Only', 'Skip (Overpriced)'],
          ],
        },
      },
      {
        heading: 'The $25,000 Compliance Trap Every Non-US Single-Member LLC Must Know',
        paragraphs: [
          'State fees are cheap in Wyoming and New Mexico, but federal IRS reporting is unforgiving. Every foreign-owned single-member US LLC (disregarded entity) is treated as a corporation strictly for information-reporting purposes under IRC §6038A.',
          'That means you MUST file Pro Forma Form 1120 + IRS Form 5472 by April 15 every single year — even if your LLC had $0 profit, $0 revenue, and only one reportable transaction (such as you wiring $500 from your personal foreign bank account to fund your LLC’s formation fee or Mercury deposit!).',
          'The IRS automatic penalty for filing Form 5472 late, incomplete, or not at all is $25,000 per missed form per year. Budget $250–$600/yr for a cross-border CPA or automated 5472 filing service from Day 1; never treat a "0% US tax" Wyoming LLC as "zero US paperwork."',
        ],
      },
      {
        heading: 'Banking, EIN & Stripe Reality Check (2026)',
        paragraphs: [
          'A non-US founder without a US Social Security Number (SSN) obtains an IRS Employer Identification Number (EIN) by faxing or mailing Form SS-4 directly to the IRS (processing takes roughly 1–3 weeks via fax, or is bundled into formation services). Once your Articles of Organization and CP-575/147C EIN letter arrive:',
        ],
        bullets: [
          'Stripe & Paddle: Both support Wyoming and New Mexico LLCs cleanly as long as your country of residence is not on sanctions lists and your website has live Terms, Privacy, Refund, and Contact pages.',
          'Mercury & Relay: Both onboard foreign-owned Wyoming and New Mexico LLCs (subject to eligible founder residency countries). Provide a clean commercial address (not a bare USPS PO Box) and verifiable proof of operating website/business activity.',
          'EIN Timeline & Operating Agreement: Never wait until bank onboarding to draft a signed single-member Operating Agreement. Both Mercury and Stripe routinely request your stamped Articles of Organization, CP-575/147C EIN letter, passport ID, and signed Operating Agreement showing 100% beneficial ownership.',
          'State Tax vs. US ECI: If you perform all services physically outside the United States with no US dependent agents or physical inventory, your pass-through LLC income is generally foreign-sourced (0% US Effectively Connected Income). Selling physical goods stored in Amazon FBA US warehouses DOES create US ECI — consult a cross-border tax attorney before holding US inventory.',
        ],
      },
    ],
    whenToWalkAway: {
      heading: 'When to Walk Away From a Non-US LLC',
      summary:
        'Do not form a pass-through US LLC as an international founder if:',
      points: [
        'You are raising institutional US venture capital — investors require a Delaware C-Corporation (use Stripe Atlas for $500 flat and skip the LLC stage).',
        'Your home country has aggressive Controlled Foreign Corporation (CFC) or tax-residency rules that treat foreign pass-through US LLCs as double-taxed opaque corporations (notably the UK, Germany, and parts of the EU — verify with a local tax advisor first).',
        'You are unwilling to budget for annual IRS Form 5472 + Pro Forma 1120 filing every April 15 — a single missed filing carries a $25,000 IRS penalty.',
      ],
    },
    vaultHref: '/?f=WY&h=INTL#vault',
    vaultLabel: 'Compare Non-US States in the 5-Year Vault →',
    relatedLinks: [
      { label: 'Wyoming vs. Delaware LLC Audit', href: '/compare/wyoming-vs-delaware/' },
      { label: 'Wyoming vs. New Mexico LLC Audit', href: '/compare/wyoming-vs-new-mexico/' },
      { label: 'Wyoming 2026 State Ledger', href: '/state/wyoming/' },
      { label: 'New Mexico 2026 State Ledger', href: '/state/new-mexico/' },
    ],
  },
  {
    slug: 'cheapest-states-to-form-and-maintain-llc-5-year-ranking',
    title: 'Cheapest & Most Expensive States for an LLC in 2026 (5-Year Ranking)',
    seoTitle: 'Cheapest States for an LLC (2026 5-Year Cost Ranking)',
    metaDesc: `All 51 US jurisdictions ranked by true 5-year statutory LLC cost: NM/MO/MS tie at $50, WY is $340, DE jumped to $2,110, CA hits $4,130+. Full 2026 data.`,
    category: '51-State Benchmarks',
    readMinutes: 6,
    auditDate: DATA_AUDIT_DATE,
    kicker: 'All 51 US Jurisdictions · 5-Year Statutory Audit',
    openingVerdict: `Judging LLC affordability by Year-1 filing fee is a classic trap. Kentucky charges America's second-lowest filing fee ($40) yet costs ${fmtUsd(calculateStructure('KY', 'KY', 100000, 5, false).total)} over 5 years because of its mandatory $175/yr Limited Liability Entity Tax. California charges $90 upfront yet hits ${fmtUsd(caDomNoRA.total)} over 5 years. Measured by true 5-year domestic statutory outlay, New Mexico, Missouri, and Mississippi tie at #1 ($50 total), while California (${fmtUsd(caDomNoRA.total)}), Massachusetts (${fmtUsd(maDomNoRA.total)}), Rhode Island (${fmtUsd(calculateStructure('RI', 'RI', 100000, 5, false).total)}), and Delaware (${fmtUsd(deDom.total)}) anchor the bottom.`,
    keyStats: [
      { label: '#1 Cheapest (5-Yr Statutory)', value: '$50 (NM/MO/MS)', tone: 'jade' },
      { label: 'Best Non-US Privacy/Cost', value: fmtUsd(wyDom.total) + ' (WY)', tone: 'gold' },
      { label: 'Most Expensive Floor', value: fmtUsd(caDomNoRA.total) + ' (CA)', tone: 'amber' },
      { label: 'Hidden Tax Trap Example', value: 'KY ($40 → $975)', tone: 'amber' },
    ],
    sections: [
      {
        heading: 'Top 12 Cheapest US States Over 5 Full Years (2026 Statutory Ledger)',
        paragraphs: [
          'The ranking below evaluates all 50 US states plus Washington, D.C. at $100,000 annual revenue over a 5-year operating horizon (Year-1 formation filing + any mandatory publication + 4 renewal years of annual/biennial reports + 5 years of minimum entity franchise taxes).',
          'Three states — New Mexico, Missouri, and Mississippi — lock your 5-year domestic statutory outlay at exactly $50 because they charge $0/yr in recurring annual reports. Ohio ($99) and Idaho ($100) follow immediately behind with $0 annual renewals, while Colorado and Michigan ($150) lead the ultra-low recurring-report tier.',
        ],
        table: {
          caption: 'Top 12 Lowest 5-Year Domestic LLC States in 2026 (Ranked by Statutory Outlay)',
          headers: ['Rank', 'Jurisdiction', 'Yr-1 Filing', 'Annual / Min Tax', '5-Yr Statutory', '5-Yr w/ $125 RA'],
          rows: top12Cheapest.map((item, idx) => {
            const raMatch = ranked51RA.find((r) => r.state.code === item.state.code);
            return [
              '#' + (idx + 1),
              `${item.state.name} (${item.state.code})`,
              fmtUsd(item.state.filing + item.state.pubFee),
              item.state.minTax > 0
                ? `${fmtUsd(item.state.annual)} + ${fmtUsd(item.state.minTax)} tax`
                : `${fmtUsd(item.state.annual)}/yr`,
              fmtUsd(item.fiveYearTotal),
              fmtUsd(raMatch ? raMatch.fiveYearTotal : item.fiveYearTotal + RA_ANNUAL_FEE * 5),
            ];
          }),
        },
      },
      {
        heading: 'The 10 Most Expensive LLC States in 2026 (Hidden Minimum Taxes Exposed)',
        paragraphs: [
          'Every jurisdiction at the bottom of the 51-state leaderboard shares one trait: either a punitive annual report fee (Massachusetts at $500/yr, Nevada at $350/yr, Maryland and Tennessee at $300/yr) or a mandatory annual minimum franchise/entity tax paid regardless of profit (California at $800/yr, Delaware and Rhode Island at $400/yr, Vermont and D.C. at $250/yr, Kentucky at $175/yr).',
          'Notice how Arkansas ($45 filing → $795/5yr) and Kentucky ($40 filing → $975/5yr) fool founders who sort fee tables solely by initial filing price. Always multiply annual obligations by 5 before filing.',
        ],
        table: {
          caption: '10 Most Expensive US Jurisdictions for 5-Year Domestic LLC Maintenance (2026)',
          headers: ['Rank (Costliest)', 'Jurisdiction', 'Yr-1 Cash', 'Ongoing Annual Burn', '5-Yr Statutory', 'Primary Cost Driver'],
          rows: top10Costliest.map((item, idx) => [
            '#' + (51 - idx),
            `${item.state.name} (${item.state.code})`,
            fmtUsd(item.year1Cash),
            fmtUsd(item.annualBurn) + '/yr',
            fmtUsd(item.fiveYearTotal),
            item.state.reportCadence,
          ]),
        },
      },
      {
        heading: 'How to Actually Pick From This Leaderboard Without Making a Mistake',
        paragraphs: [
          'Do NOT pick #1 on this table if you live in #51. Use this strict 3-rule decision tree:',
        ],
        bullets: [
          'Rule 1 (US Residents): Form in the state where you physically live and manage the business. Even if you live in California ($4,130) or Massachusetts ($2,500), forming in New Mexico ($50) does not save you a penny — it triggers Foreign Qualification and makes your bill even higher.',
          'Rule 2 (Non-US International Founders): Pick New Mexico (' + fmtUsd(nmIntl.total) + '/5yr w/ RA) for minimum cost and zero state reports, or Wyoming (' + fmtUsd(wyIntl.total) + '/5yr w/ RA) for maximum asset protection, 0% state income tax, and banking familiarity.',
          'Rule 3 (Venture-Backed Startups): Ignore LLC fee rankings altogether and incorporate a Delaware C-Corp when preparing for institutional capital.',
        ],
      },
    ],
    whenToWalkAway: {
      heading: 'When to Walk Away From "Cheapest State" Rankings',
      summary:
        'Stop shopping for a cheap out-of-state formation state if:',
      points: [
        'You live in a high-fee US state (CA, MA, NY, NJ, MD, TN) and think a $50 New Mexico or $100 Wyoming LLC will bypass your home state — Foreign Qualification guarantees you pay BOTH states.',
        'You are chasing a $35–$45 headline filing fee in Kentucky or Arkansas without checking the mandatory $175/yr or $150/yr franchise taxes hidden behind Year 1.',
        'You are comparing Montana LLCs strictly for out-of-state luxury vehicle sales-tax avoidance — multiple state DMVs and revenue departments aggressively audit non-resident Montana plates.',
      ],
    },
    vaultHref: '/states/',
    vaultLabel: 'Filter All 51 US Jurisdictions Live →',
    relatedLinks: [
      { label: 'Interactive 51-State Fee Directory', href: '/states/' },
      { label: 'Wyoming vs. New Mexico LLC Audit', href: '/compare/wyoming-vs-new-mexico/' },
      { label: 'Foreign Qualification Trap Explained', href: '/handbook/foreign-qualification-trap-explained/' },
      { label: 'Delaware HB 400 $400 Tax Audit', href: '/handbook/delaware-400-llc-tax-hb400-2026/' },
    ],
  },
];

export function getPlaybookBySlug(slug: string): HandbookPlaybook | undefined {
  return HANDBOOK_PLAYBOOKS.find((p) => p.slug === slug);
}
