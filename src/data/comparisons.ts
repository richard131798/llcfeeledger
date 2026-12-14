import {
  STATES,
  RA_ANNUAL_FEE,
  calculateStructure,
  fmtUsd,
  type StateFeeRecord,
  type StructureResult,
} from './states';
import { pickRecommendedPartner, type AffiliatePartner } from './affiliates';

export type ComparisonScenarioType = 'out-of-state-rivals' | 'home-vs-foreign-trap';

export interface ComparisonFAQ {
  q: string;
  a: string;
}

export interface ComparisonConfig {
  slug: string;
  stateA: string;
  stateB: string;
  scenarioType: ComparisonScenarioType;
  defaultHome: string;
  headline: string;
  metaDesc: string;
  decisiveVerdict: string;
  trapInsight: string;
  whoShouldSkipA: string;
  whoShouldSkipB: string;
  faqs: ComparisonFAQ[];
}

export interface ComputedComparison extends ComparisonConfig {
  recordA: StateFeeRecord;
  recordB: StateFeeRecord;
  homeRecord: StateFeeRecord;
  /** Domestic 5-yr statutory-only (self-RA) for each state */
  domA_noRA: StructureResult;
  domB_noRA: StructureResult;
  /** Domestic 5-yr with commercial RA ($125/yr) for each state */
  domA_RA: StructureResult;
  domB_RA: StructureResult;
  /** Non-US / borderless 5-yr total (commercial RA mandatory) */
  intlA: StructureResult;
  intlB: StructureResult;
  /**
   * Primary scenario models:
   * - If home-vs-foreign-trap: Home domestic (stateA in defaultHome) vs Foreign Trap (stateB qualified into defaultHome)
   * - If out-of-state-rivals: Non-US / borderless stateA vs stateB (both w/ RA)
   */
  primaryA: StructureResult;
  primaryB: StructureResult;
  /** Mathematical winner for the primary scenario */
  winnerCode: string;
  winnerState: StateFeeRecord;
  loserCode: string;
  loserState: StateFeeRecord;
  primarySavings5Yr: number;
  /** Mathematical winner for Non-US / borderless founders */
  intlWinnerCode: string;
  intlWinnerState: StateFeeRecord;
  intlSavings5Yr: number;
  /** Winner-First recommended filing partner */
  winnerPartner: AffiliatePartner;
  /** Secondary (loser) filing partner for reference if needed */
  vaultHref: string;
}

const d = (code: string, home = code, rev = 150000, useRA = false) =>
  calculateStructure(code, home, rev, 5, useRA);

const wyDom = d('WY', 'WY', 150000, false);
const wyIntl = d('WY', 'INTL', 150000, true);
const deDom = d('DE', 'DE', 150000, false);
const deIntl = d('DE', 'INTL', 150000, true);
const nmDom = d('NM', 'NM', 150000, false);
const nmIntl = d('NM', 'INTL', 150000, true);
const nvDom = d('NV', 'NV', 150000, false);
const nvIntl = d('NV', 'INTL', 150000, true);
const caDom = d('CA', 'CA', 150000, false);
const caDomRA = d('CA', 'CA', 150000, true);
const caWyTrap = d('WY', 'CA', 150000, true);
const caDeTrap = d('DE', 'CA', 150000, true);
const caNvTrap = d('NV', 'CA', 150000, true);
const txDom = d('TX', 'TX', 150000, false);
const txDomRA = d('TX', 'TX', 150000, true);
const txDeTrap = d('DE', 'TX', 150000, true);
const txWyTrap = d('WY', 'TX', 150000, true);
const txFlTrap = d('FL', 'TX', 150000, true);
const flDom = d('FL', 'FL', 150000, false);
const flDomRA = d('FL', 'FL', 150000, true);
const flWyTrap = d('WY', 'FL', 150000, true);
const flDeTrap = d('DE', 'FL', 150000, true);
const nyDom = d('NY', 'NY', 150000, false);
const nyDomRA = d('NY', 'NY', 150000, true);
const nyDeTrap = d('DE', 'NY', 150000, true);
const nyWyTrap = d('WY', 'NY', 150000, true);
const ilDom = d('IL', 'IL', 150000, false);
const ilDomRA = d('IL', 'IL', 150000, true);
const ilWyTrap = d('WY', 'IL', 150000, true);

export const COMPARISONS: ComparisonConfig[] = [
  {
    slug: 'wyoming-vs-delaware',
    stateA: 'WY',
    stateB: 'DE',
    scenarioType: 'out-of-state-rivals',
    defaultHome: 'INTL',
    headline: 'Wyoming vs. Delaware LLC (2026): HB 400 $400 Tax Audit',
    metaDesc: `2026 Wyoming (${fmtUsd(wyIntl.total)}/5yr) vs Delaware (${fmtUsd(deIntl.total)}/5yr after HB 400 $400/yr tax). Exact 5-year math & verdict.`,
    decisiveVerdict: `Wyoming beats Delaware by ${fmtUsd(deIntl.total - wyIntl.total)} over 5 years (${fmtUsd(wyIntl.total)} vs. ${fmtUsd(deIntl.total)} with commercial RA; ${fmtUsd(wyDom.total)} vs. ${fmtUsd(deDom.total)} statutory-only). After Delaware House Bill 400 lifted the flat LLC annual tax to $400/yr, bootstrapped LLCs and non-US digital founders should pick Wyoming every time — reserve Delaware exclusively for C-Corps raising institutional venture capital.`,
    trapInsight: `If you physically live in a third US state like California, Texas, or New York, neither Wyoming nor Delaware escapes home-state nexus. Forming in Delaware from another state adds ${fmtUsd(deIntl.total)} in 5-year out-of-state overhead plus your home state's Foreign Qualification fee on top of everything you already owe locally.`,
    whoShouldSkipA:
      'Skip Wyoming if you are raising institutional US VC rounds or issuing equity via SAFEs — venture funds demand a Delaware C-Corp, not a Wyoming pass-through LLC.',
    whoShouldSkipB:
      'Walk away from Delaware if you are forming a bootstrapped LLC, SaaS, agency, or holding company: HB 400 makes you pay $400 every June 1 even on $0 revenue for Court of Chancery case law you will never litigate.',
    faqs: [
      {
        q: 'How much did Delaware HB 400 raise the LLC annual tax in 2026?',
        a: `Delaware House Bill 400 raised the flat annual LLC tax from $300 to $400/yr due June 1. Over 5 years, Delaware LLC statutory fees total ${fmtUsd(deDom.total)} ($110 filing + $2,000 in annual tax) compared to Wyoming's ${fmtUsd(wyDom.total)} ($100 filing + $240 in license taxes).`,
      },
      {
        q: 'Which state gives stronger single-member LLC anonymity and asset protection?',
        a: 'Wyoming wins on both counts. Wyoming does not publish member or manager names in public Secretary of State records and explicitly codifies single-member LLC charging order protection by statute.',
      },
      {
        q: 'Can a non-US founder open Stripe and Mercury with a Wyoming LLC?',
        a: `Yes. Mercury, Relay, and Stripe onboard Wyoming single-member LLCs once your Articles of Organization and IRS EIN arrive, saving non-US founders ${fmtUsd(deIntl.total - wyIntl.total)} over 5 years versus Delaware.`,
      },
    ],
  },
  {
    slug: 'california-vs-wyoming',
    stateA: 'CA',
    stateB: 'WY',
    scenarioType: 'home-vs-foreign-trap',
    defaultHome: 'CA',
    headline: 'California vs. Wyoming LLC: The $800 FTB Foreign Trap',
    metaDesc: `California resident forming in Wyoming pays ${fmtUsd(caWyTrap.total)} over 5 years vs ${fmtUsd(caDom.total)} domestic CA. See the FTB §23101 proof.`,
    decisiveVerdict: `California residents MUST form a domestic California LLC (${fmtUsd(caDom.total)} statutory 5-year total; ${fmtUsd(caDomRA.total)} with commercial RA) rather than a Wyoming LLC (${fmtUsd(caWyTrap.total)} over 5 years once California Foreign Qualification is enforced). Forming in Wyoming does not bypass California's $800/yr Franchise Tax — it adds ${fmtUsd(caWyTrap.total - caDomRA.total)} in pure deadweight Wyoming fees.`,
    trapInsight: `Under California Revenue & Taxation Code §23101, managing an LLC from a laptop inside California constitutes "doing business in California." You still owe the $800/yr FTB tax, $90 Foreign Registration, $20 biennial Statement of Information, and California Gross Receipts Fees ($900–$11,790/yr starting at $250k) — PLUS Wyoming's $100 filing, $60/yr annual report, and $125/yr Registered Agent.`,
    whoShouldSkipA:
      'Skip California if you live outside California, have zero California staff or inventory, and do not exceed California economic nexus thresholds — there is zero reason to volunteer for a $4,000 5-year FTB tax floor.',
    whoShouldSkipB:
      'Walk away from Wyoming if you physically live in California and run an operating business from home. A Wyoming LLC only makes sense for a California resident if it holds passive out-of-state real estate managed outside California.',
    faqs: [
      {
        q: 'Does a Wyoming LLC let a California resident skip the $800 Franchise Tax?',
        a: 'No. California FTB explicitly classifies any out-of-state LLC managed by a California resident as doing business in California. Skipping Foreign Qualification exposes you to back taxes, 5%+ monthly penalties, and a $2,000 per-year failure-to-file fine.',
      },
      {
        q: 'How much extra does a California resident lose by forming in Wyoming?',
        a: `Over 5 years at $150k revenue with commercial RA, a CA-resident Wyoming LLC costs ${fmtUsd(caWyTrap.total)} versus ${fmtUsd(caDomRA.total)} for a domestic California LLC (${fmtUsd(caDom.total)} if self-RA) — burning ${fmtUsd(caWyTrap.total - caDomRA.total)} to ${fmtUsd(caWyTrap.total - caDom.total)} in duplicate fees.`,
      },
      {
        q: 'Does Wyoming anonymity hide my ownership from the California FTB?',
        a: 'No. Your federal Schedule C / K-1, California personal Form 540, and business bank records tie your Wyoming LLC directly to your California home address, and the IRS shares return data directly with the California FTB.',
      },
    ],
  },
  {
    slug: 'wyoming-vs-new-mexico',
    stateA: 'WY',
    stateB: 'NM',
    scenarioType: 'out-of-state-rivals',
    defaultHome: 'INTL',
    headline: 'Wyoming vs. New Mexico LLC (2026): $50 vs $340 5-Year Math',
    metaDesc: `New Mexico (${fmtUsd(nmIntl.total)}/5yr w/ RA) saves ${fmtUsd(wyIntl.total - nmIntl.total)} vs Wyoming (${fmtUsd(wyIntl.total)}/5yr). Privacy & charging order verdict.`,
    decisiveVerdict: `New Mexico wins strictly on 5-year cash cost (${fmtUsd(nmDom.total)} statutory / ${fmtUsd(nmIntl.total)} w/ RA vs. Wyoming's ${fmtUsd(wyDom.total)} statutory / ${fmtUsd(wyIntl.total)} w/ RA — saving ${fmtUsd(wyIntl.total - nmIntl.total)}). Pick New Mexico for ultra-lean, zero-annual-report anonymous LLCs or micro-projects; pick Wyoming when holding >$100k in assets or needing stronger statutory charging-order protection and 0% state income tax.`,
    trapInsight: `Both states give 5/5 public-record anonymity and require a commercial Registered Agent (${fmtUsd(RA_ANNUAL_FEE)}/yr = ${fmtUsd(RA_ANNUAL_FEE * 5)}/5yr) for non-residents. Neither state lets a US resident living in California, Texas, or New York avoid home-state Foreign Qualification.`,
    whoShouldSkipA:
      'Skip Wyoming if you are launching a lean micro-SaaS, side project, or multi-entity testing portfolio where eliminating annual state report deadlines completely ($0/yr in New Mexico) outweighs Wyoming charging-order case law.',
    whoShouldSkipB:
      'Walk away from New Mexico if you hold high-value IP/real estate equity or generate New Mexico-sourced income (1.7%–5.9% personal tax) — Wyoming gives 0% state income tax and far deeper single-member creditor protection precedent.',
    faqs: [
      {
        q: 'Does New Mexico really have $0 annual reports for LLCs?',
        a: `Yes. Once you pay New Mexico's $50 online Articles of Organization fee, the state charges $0/yr with no annual report filing required. Your only recurring non-resident cost is a commercial Registered Agent (${fmtUsd(RA_ANNUAL_FEE)}/yr = ${fmtUsd(nmIntl.total)} over 5 years).`,
      },
      {
        q: 'Which is better for non-US founders: Wyoming or New Mexico?',
        a: `New Mexico saves ${fmtUsd(wyIntl.total - nmIntl.total)} over 5 years (${fmtUsd(nmIntl.total)} vs ${fmtUsd(wyIntl.total)}) and eliminates state annual report calendar risk. Wyoming is better if you expect >$100k/yr profit, high liability exposure, or want maximum banking familiarity.`,
      },
      {
        q: 'Are member names hidden in both Wyoming and New Mexico?',
        a: 'Yes. Neither state requires member or manager names on public formation articles, and using a commercial Registered Agent keeps your personal address off Secretary of State search portals.',
      },
    ],
  },
  {
    slug: 'delaware-vs-nevada',
    stateA: 'DE',
    stateB: 'NV',
    scenarioType: 'out-of-state-rivals',
    defaultHome: 'INTL',
    headline: 'Delaware vs. Nevada LLC (2026): High-Fee Showdown',
    metaDesc: `Nevada (${fmtUsd(nvIntl.total)}/5yr) vs Delaware (${fmtUsd(deIntl.total)}/5yr after HB 400). Both cost 2.5x+ more than Wyoming. Full 2026 breakdown.`,
    decisiveVerdict: `Nevada beats Delaware by ${fmtUsd(deIntl.total - nvIntl.total)} over 5 years (${fmtUsd(nvIntl.total)} vs. ${fmtUsd(deIntl.total)} with commercial RA; ${fmtUsd(nvDom.total)} vs. ${fmtUsd(deDom.total)} statutory-only), yet BOTH are overpriced for bootstrapped LLCs. Unless you physically operate in Nevada or plan to convert to a VC-backed Delaware C-Corp, skip both and use Wyoming (${fmtUsd(wyIntl.total)}/5yr w/ RA).`,
    trapInsight: `Nevada markets "no corporate income tax" while quietly collecting $425 in Year 1 ($75 Articles + $150 Initial List + $200 Business License) and $350/yr forever. Delaware HB 400 now collects $400/yr every June 1. Both states charge roughly 5x–6x Wyoming's statutory fees.`,
    whoShouldSkipA:
      'Skip Delaware if you are running a solo or small-team LLC without institutional VC plans — paying $400/yr forever for Delaware Court of Chancery precedent you will never enter is wasted cash.',
    whoShouldSkipB:
      'Walk away from Nevada unless you physically reside or operate in Nevada: Wyoming delivers stronger member anonymity (no Initial/Annual List of Managers) and equal charging-order protection for $60/yr instead of Nevada’s $350/yr.',
    faqs: [
      {
        q: 'Why is Nevada more expensive in Year 1 than Delaware?',
        a: `Nevada forces three stacked Year-1 fees ($75 Articles + $150 Initial List + $200 State Business License = $425) before RA fees. Delaware's Year-1 statutory cash is $510 ($110 filing + $400 annual tax) and climbs to ${fmtUsd(deDom.total)} over 5 years vs Nevada's ${fmtUsd(nvDom.total)}.`,
      },
      {
        q: 'Is Nevada still anonymous in 2026?',
        a: 'Less anonymous than Wyoming or New Mexico. Nevada requires filing an Initial and Annual List of Managers or Managing Members ($150/yr), whereas Wyoming and New Mexico never publish member/manager lists on formation.',
      },
      {
        q: 'Should an international founder pick Delaware or Nevada?',
        a: `Neither for a bootstrapped LLC — Wyoming (${fmtUsd(wyIntl.total)}/5yr) saves ${fmtUsd(nvIntl.total - wyIntl.total)} vs Nevada and ${fmtUsd(deIntl.total - wyIntl.total)} vs Delaware. Pick Delaware only if raising US VC as a C-Corp.`,
      },
    ],
  },
  {
    slug: 'wyoming-vs-nevada',
    stateA: 'WY',
    stateB: 'NV',
    scenarioType: 'out-of-state-rivals',
    defaultHome: 'INTL',
    headline: 'Wyoming vs. Nevada LLC (2026): Save $1,485 Over 5 Years',
    metaDesc: `Wyoming (${fmtUsd(wyIntl.total)}/5yr) crushes Nevada (${fmtUsd(nvIntl.total)}/5yr) by ${fmtUsd(nvIntl.total - wyIntl.total)} with stronger privacy and $60/yr renewals.`,
    decisiveVerdict: `Wyoming crushes Nevada by ${fmtUsd(nvIntl.total - wyIntl.total)} over 5 years (${fmtUsd(wyIntl.total)} vs. ${fmtUsd(nvIntl.total)} w/ RA; ${fmtUsd(wyDom.total)} vs. ${fmtUsd(nvDom.total)} statutory-only). Wyoming delivers 0% state income tax, tighter public anonymity, and single-member charging order protection at $60/yr instead of Nevada's $350/yr.`,
    trapInsight: `Nevada's $425 Year-1 setup fee alone exceeds Wyoming's entire 5-year statutory total (${fmtUsd(wyDom.total)}). Unless you physically live in Las Vegas or Reno, forming in Nevada pays a ${fmtUsd(nvDom.total - wyDom.total)} 5-year marketing tax for zero legal upside.`,
    whoShouldSkipA:
      'Skip Wyoming only if you physically live and operate in Nevada (which requires Nevada registration anyway) or if you are forming a VC-backed Delaware C-Corp.',
    whoShouldSkipB:
      'Walk away from Nevada as an out-of-state holding or digital LLC: Nevada’s $150 Annual List + $200 State Business License burns $350/yr every year versus $60/yr in Wyoming.',
    faqs: [
      {
        q: 'How much cheaper is Wyoming than Nevada over 5 years?',
        a: `Exactly ${fmtUsd(nvDom.total - wyDom.total)} cheaper. Wyoming's 5-year statutory total is ${fmtUsd(wyDom.total)} ($100 + 4×$60) versus Nevada's ${fmtUsd(nvDom.total)} ($425 + 4×$350).`,
      },
      {
        q: 'Does Nevada have better asset protection than Wyoming?',
        a: 'No. Both states provide statutory charging order protection as the exclusive remedy for single-member and multi-member LLCs, and Wyoming achieves it without requiring a public Annual List of Managers.',
      },
      {
        q: 'What if I live in California and form in Nevada instead of Wyoming?',
        a: `You lose even more money. A California resident forming in Nevada triggers California's $800/yr FTB tax PLUS Nevada's ${fmtUsd(nvIntl.total)} 5-year outlay (${fmtUsd(caNvTrap.total)} total over 5 years).`,
      },
    ],
  },
  {
    slug: 'texas-vs-delaware',
    stateA: 'TX',
    stateB: 'DE',
    scenarioType: 'home-vs-foreign-trap',
    defaultHome: 'TX',
    headline: 'Texas vs. Delaware LLC (2026): The $750 Foreign Penalty',
    metaDesc: `Texas domestic LLC costs ${fmtUsd(txDom.total)}/5yr vs ${fmtUsd(txDeTrap.total)}/5yr for a Delaware LLC foreign-qualified into Texas. Exact 2026 math.`,
    decisiveVerdict: `Texas founders win by ${fmtUsd(txDeTrap.total - txDomRA.total)} (or ${fmtUsd(txDeTrap.total - txDom.total)} self-RA) by forming domestically in Texas (${fmtUsd(txDom.total)} 5-year statutory total, $0/yr reports, $0 franchise tax under $2.47M revenue). Forming a Delaware LLC while operating in Texas triggers Texas's brutal $750 Foreign Qualification fee plus Delaware's $400/yr HB 400 tax — totaling ${fmtUsd(txDeTrap.total)} over 5 years.`,
    trapInsight: `Texas levies one of the highest Foreign LLC registration penalties in America ($750 — 2.5x the $300 domestic Certificate of Formation). Pair that with Delaware's $400/yr HB 400 tax and dual Registered Agents and you burn ${fmtUsd(txDeTrap.total - txDomRA.total)} extra over 5 years for zero tax reduction.`,
    whoShouldSkipA:
      'Skip Texas if you do not live in Texas and want member anonymity — Texas Public Information Reports list governing persons publicly and $300 upfront is 3x Wyoming ($100) and 6x New Mexico ($50).',
    whoShouldSkipB:
      'Walk away from Delaware if you reside in Austin, Dallas, or Houston and are forming an LLC: you will pay $750 to foreign-qualify into Texas plus $400/yr to Delaware forever.',
    faqs: [
      {
        q: 'Does a Texas LLC pay $0 per year after formation?',
        a: `Yes, for LLCs below the $2.47M annualized revenue no-tax-due threshold. You still file an annual Public Information Report by May 15, but the state fee is $0 — keeping 5-year domestic Texas statutory costs fixed at ${fmtUsd(txDom.total)}.`,
      },
      {
        q: 'Why does Texas charge $750 for a Delaware LLC to register?',
        a: 'Texas sets its statutory Foreign LLC Application for Registration (Form 304) at $750 versus $300 for a domestic Form 205, immediately penalizing Texas residents who incorporate out-of-state.',
      },
      {
        q: 'When should a Texas startup actually choose Delaware?',
        a: 'Only when incorporating a Delaware C-Corp (not an LLC) to accept institutional venture capital or issue ISO stock options — and even then, budget for the $750 Texas foreign corporation registration.',
      },
    ],
  },
  {
    slug: 'florida-vs-wyoming',
    stateA: 'FL',
    stateB: 'WY',
    scenarioType: 'home-vs-foreign-trap',
    defaultHome: 'FL',
    headline: 'Florida vs. Wyoming LLC (2026): Sunbiz vs. Foreign Trap',
    metaDesc: `Florida resident forming in Wyoming pays ${fmtUsd(flWyTrap.total)}/5yr vs ${fmtUsd(flDom.total)} domestic FL. Compare Sunbiz fees, privacy & Olmstead.`,
    decisiveVerdict: `Florida residents should form domestically in Florida (${fmtUsd(flDom.total)} statutory / ${fmtUsd(flDomRA.total)} w/ RA over 5 years) rather than paying ${fmtUsd(flWyTrap.total)} over 5 years to foreign-qualify a Wyoming LLC into Sunbiz. Conversely, non-US or non-Florida founders should pick Wyoming (${fmtUsd(wyIntl.total)}/5yr) over Florida (${fmtUsd(d('FL', 'INTL', 150000, true).total)}/5yr) for stronger anonymity, charging-order protection, and ${fmtUsd(d('FL', 'INTL', 150000, true).total - wyIntl.total)} in 5-year savings.`,
    trapInsight: `Florida's Sunbiz charges $125 Foreign Qualification and the exact same $138.75/yr Annual Report (with a strict $400 late fee after May 1) on out-of-state LLCs operating in Florida. Forming in Wyoming from Miami or Tampa just stacks ${fmtUsd(flWyTrap.total - flDomRA.total)} of extra Wyoming costs on top of full Sunbiz compliance.`,
    whoShouldSkipA:
      'Skip Florida if you are a non-resident seeking privacy or single-member asset protection: Sunbiz publishes member/manager names publicly and Olmstead v. FTC narrowed single-member Florida LLC charging-order shields.',
    whoShouldSkipB: `Walk away from Wyoming if you physically live and operate in Florida — domestic Florida formation saves you ${fmtUsd(flWyTrap.total - flDomRA.total)} to ${fmtUsd(flWyTrap.total - flDom.total)} over 5 years and eliminates dual-state annual filings.`,
    faqs: [
      {
        q: 'What happens if I miss Florida’s May 1 Sunbiz deadline?',
        a: 'Florida imposes an automatic, non-negotiable $400 statutory late fee starting May 2 (raising that year’s report from $138.75 to $538.75) and administratively dissolves the LLC in September.',
      },
      {
        q: 'Why is Wyoming better than Florida for non-US founders?',
        a: `Wyoming costs ${fmtUsd(wyIntl.total)} over 5 years with RA versus ${fmtUsd(d('FL', 'INTL', 150000, true).total)} for Florida, keeps owner names off public portals, and avoids Florida's $400 late-fee cliff and Olmstead single-member precedent.`,
      },
      {
        q: 'Can a Florida resident use a Wyoming holding LLC for privacy?',
        a: 'Only as a parent holding entity owning a domestic Florida operating LLC — which adds Wyoming’s $340+ RA cost on top of Florida’s $680 statutory fees, worthwhile only when real anonymity justifies the second entity.',
      },
    ],
  },
  {
    slug: 'new-york-vs-delaware',
    stateA: 'NY',
    stateB: 'DE',
    scenarioType: 'home-vs-foreign-trap',
    defaultHome: 'NY',
    headline: 'New York vs. Delaware LLC (2026): Publication & HB 400 Trap',
    metaDesc: `Forming a Delaware LLC from NY costs ${fmtUsd(nyDeTrap.total)}/5yr vs ${fmtUsd(nyDom.total)} domestic NY — you STILL pay NY's 6-week newspaper publication.`,
    decisiveVerdict: `New York founders win by ${fmtUsd(nyDeTrap.total - nyDomRA.total)} (or ${fmtUsd(nyDeTrap.total - nyDom.total)} self-RA) by forming domestically in New York (${fmtUsd(nyDom.total)} statutory / ${fmtUsd(nyDomRA.total)} w/ RA over 5 years using Albany publication) instead of foreign-qualifying a Delaware LLC (${fmtUsd(nyDeTrap.total)} over 5 years). Forming in Delaware does NOT exempt you from New York's 6-week newspaper publication requirement.`,
    trapInsight: `New York LLC Law §802 forces Foreign LLCs to complete the exact same 6-week dual-newspaper publication within 120 days AND charges $250 for Foreign Qualification ($50 more than domestic NY's $200). Adding Delaware's $400/yr HB 400 tax burns ${fmtUsd(nyDeTrap.total - nyDomRA.total)} over 5 years.`,
    whoShouldSkipA:
      'Skip New York unless you physically reside, lease space, or employ staff in New York — its mandatory 6-week newspaper publication and tiered IT-204-LL fees ($25–$4,500/yr) make it hostile to non-residents.',
    whoShouldSkipB:
      'Walk away from a Delaware LLC if you operate out of NYC or Brooklyn: you pay Delaware $400/yr + RA AND still pay New York’s $250 foreign fee, newspaper publication, and IT-204-LL tax.',
    faqs: [
      {
        q: 'Does forming in Delaware avoid New York’s LLC publication requirement?',
        a: 'No. New York LLC Law §802 requires every Foreign LLC qualifying in New York to run the exact same 6-week two-newspaper publication within 120 days of qualification, plus a $50 Certificate of Publication.',
      },
      {
        q: 'How can a New York LLC cut publication costs from $1,400 to ~$450?',
        a: 'Designate an Albany County Registered Agent as your county of office on initial Articles of Organization. Albany newspapers charge ~$250–$450 total versus $1,200–$1,800 in New York County (Manhattan).',
      },
      {
        q: 'What are New York’s IT-204-LL annual filing fees?',
        a: 'New York charges an annual IT-204-LL fee based on NY-source gross income: $25 under $100k, $50 ($100k–$249k), $175 ($250k–$499k), $500 ($500k–$999k), and $1,500+ above $1M.',
      },
    ],
  },
  {
    slug: 'california-vs-delaware',
    stateA: 'CA',
    stateB: 'DE',
    scenarioType: 'home-vs-foreign-trap',
    defaultHome: 'CA',
    headline: 'California vs. Delaware LLC (2026): Double-Tax Reality Check',
    metaDesc: `A Delaware LLC run from California costs ${fmtUsd(caDeTrap.total)}/5yr vs ${fmtUsd(caDom.total)} domestic CA. Both $800 FTB and $400 HB 400 apply.`,
    decisiveVerdict: `California residents MUST form domestically in California (${fmtUsd(caDom.total)} statutory / ${fmtUsd(caDomRA.total)} w/ RA over 5 years) and avoid a Delaware LLC (${fmtUsd(caDeTrap.total)} over 5 years). Combining Delaware's $400/yr HB 400 tax with California's $800/yr FTB tax creates a brutal $1,200/yr minimum tax floor — wasting ${fmtUsd(caDeTrap.total - caDomRA.total)} over 5 years.`,
    trapInsight: `This is the single most expensive mistake Silicon Valley and Los Angeles bootstrapped founders make: forming a Delaware LLC before raising capital. You pay $2,110 in Delaware fees + $625 Delaware RA + $4,130+ in California FTB taxes and Foreign Qualification = ${fmtUsd(caDeTrap.total)} over 5 years.`,
    whoShouldSkipA:
      'Skip California only if you have zero physical presence, zero California-resident managers, and zero California economic nexus.',
    whoShouldSkipB:
      'Walk away from a Delaware LLC if you live in California. If you are raising institutional venture capital, incorporate a Delaware C-Corp (not an LLC); if bootstrapping, form a domestic California LLC.',
    faqs: [
      {
        q: 'Do I pay both Delaware’s $400 tax and California’s $800 tax if I live in California?',
        a: `Yes. Operating a Delaware LLC from California subjects you to Delaware's $400/yr HB 400 tax due June 1 AND California's $800/yr FTB tax due April 15 (plus CA Gross Receipts Fees at $250k+ revenue) — ${fmtUsd(caDeTrap.total)} over 5 years with RA.`,
      },
      {
        q: 'Is it easy to convert a California LLC to a Delaware C-Corp later if I raise VC?',
        a: 'Yes. Statutory conversion or merger into a Delaware C-Corp takes 1–2 weeks via startup counsel once you have a term sheet, saving you $2,735+ in premature Delaware fees while validating product-market fit.',
      },
      {
        q: 'Does California waive the $800 tax for Year 1 in 2026?',
        a: 'California’s temporary Year-1 $800 waiver expired for entities formed on or after January 1, 2024. Every California-operating LLC formed in 2026 owes the full $800 FTB payment in Year 1.',
      },
    ],
  },
  {
    slug: 'texas-vs-wyoming',
    stateA: 'TX',
    stateB: 'WY',
    scenarioType: 'home-vs-foreign-trap',
    defaultHome: 'TX',
    headline: 'Texas vs. Wyoming LLC (2026): $300 Domestic vs $2,340 Trap',
    metaDesc: `Texas LLC (${fmtUsd(txDom.total)}/5yr domestic) beats a Wyoming LLC foreign-qualified into Texas (${fmtUsd(txWyTrap.total)}/5yr) by ${fmtUsd(txWyTrap.total - txDomRA.total)}+.`,
    decisiveVerdict: `Texas residents win decisively with a domestic Texas LLC (${fmtUsd(txDom.total)} statutory / ${fmtUsd(txDomRA.total)} w/ RA over 5 years) instead of a Wyoming LLC qualified into Texas (${fmtUsd(txWyTrap.total)} over 5 years — wasting ${fmtUsd(txWyTrap.total - txDomRA.total)} to ${fmtUsd(txWyTrap.total - txDom.total)}). For non-US founders with zero Texas nexus, both have 0% state income tax, and Texas (${fmtUsd(d('TX', 'INTL', 150000, true).total)}/5yr) is actually $40 cheaper than Wyoming (${fmtUsd(wyIntl.total)}/5yr) — though Wyoming wins on anonymity.`,
    trapInsight: `Texas's $750 Foreign Qualification fee immediately destroys the "form in Wyoming to save money" myth for Texas founders. Texas already has 0% personal income tax and $0/yr annual reports below $2.47M revenue — forming in Wyoming adds $1,415+ in completely unnecessary costs.`,
    whoShouldSkipA:
      'Skip Texas if you are a non-US or out-of-state founder seeking anonymous public records — Texas PIRs publish governing names publicly whereas Wyoming hides them.',
    whoShouldSkipB:
      'Walk away from Wyoming if you live and work in Texas: paying $750 to foreign-qualify a Wyoming LLC into Texas is 2.5x the cost of forming directly in Texas.',
    faqs: [
      {
        q: 'Why is Texas cheaper than Wyoming over 5 years for a domestic founder?',
        a: `Texas charges $300 upfront and $0/yr in annual reports (${fmtUsd(txDom.total)} over 5 years). Wyoming charges $100 upfront plus $60/yr × 4 renewal years (${fmtUsd(wyDom.total)} over 5 years) — Texas beats Wyoming by $40 by Year 5.`,
      },
      {
        q: 'What if I want Wyoming privacy while living in Texas?',
        a: 'If you operate a business physically in Texas, a single Wyoming LLC must foreign-qualify in Texas ($750) and file a public Texas PIR anyway. True privacy requires a two-tier structure (Wyoming holding LLC owning a Texas domestic LLC).',
      },
      {
        q: 'Does Texas charge franchise tax on a $150k/yr LLC?',
        a: 'No. Texas increased its No Tax Due threshold to $2.47 million in annualized total revenue. LLCs below $2.47M owe $0 franchise tax and only submit a $0 Public Information Report by May 15.',
      },
    ],
  },
  {
    slug: 'florida-vs-delaware',
    stateA: 'FL',
    stateB: 'DE',
    scenarioType: 'home-vs-foreign-trap',
    defaultHome: 'FL',
    headline: 'Florida vs. Delaware LLC (2026): $680 Sunbiz vs $4,040 Trap',
    metaDesc: `Florida domestic LLC (${fmtUsd(flDom.total)}/5yr) saves ${fmtUsd(flDeTrap.total - flDomRA.total)}+ over a Delaware LLC run from Florida (${fmtUsd(flDeTrap.total)}/5yr).`,
    decisiveVerdict: `Florida residents save ${fmtUsd(flDeTrap.total - flDomRA.total)} (with RA) to ${fmtUsd(flDeTrap.total - flDom.total)} (self-RA) over 5 years by forming a domestic Florida LLC (${fmtUsd(flDom.total)} statutory / ${fmtUsd(flDomRA.total)} w/ RA) instead of foreign-qualifying a Delaware LLC (${fmtUsd(flDeTrap.total)}). Even for non-US founders, Florida (${fmtUsd(d('FL', 'INTL', 150000, true).total)}/5yr) undercuts Delaware (${fmtUsd(deIntl.total)}/5yr) by ${fmtUsd(deIntl.total - d('FL', 'INTL', 150000, true).total)} — though Wyoming remains better than both for non-residents.`,
    trapInsight: `Operating a Delaware LLC from Florida requires registering as a Foreign LLC on Sunbiz ($125 + $138.75/yr) while still paying Delaware's $400/yr HB 400 tax and a Delaware Registered Agent — more than tripling your 5-year compliance cost.`,
    whoShouldSkipA:
      'Skip Florida if you live outside Florida and need member anonymity or stronger single-member charging order protection (pick Wyoming or New Mexico instead).',
    whoShouldSkipB:
      'Walk away from a Delaware LLC if you operate in Florida: Florida already has 0% personal income tax, so Delaware gives zero tax relief while charging $400/yr forever.',
    faqs: [
      {
        q: 'How much does a Florida resident save by skipping Delaware?',
        a: `A domestic Florida LLC costs ${fmtUsd(flDomRA.total)} over 5 years with commercial RA (${fmtUsd(flDom.total)} self-RA) versus ${fmtUsd(flDeTrap.total)} for a Delaware LLC foreign-qualified into Florida — saving ${fmtUsd(flDeTrap.total - flDomRA.total)} to ${fmtUsd(flDeTrap.total - flDom.total)}.`,
      },
      {
        q: 'Does Delaware save Florida founders any state income tax?',
        a: 'Zero. Florida already imposes 0% personal state income tax on pass-through LLC profits.',
      },
      {
        q: 'What if I am raising venture capital from Miami?',
        a: 'Form a Delaware C-Corp (not a Delaware LLC) and budget for Florida Foreign Corporation qualification on Sunbiz.',
      },
    ],
  },
  {
    slug: 'california-vs-nevada',
    stateA: 'CA',
    stateB: 'NV',
    scenarioType: 'home-vs-foreign-trap',
    defaultHome: 'CA',
    headline: 'California vs. Nevada LLC (2026): Why Nevada Fails CA Founders',
    metaDesc: `A Nevada LLC run from California costs ${fmtUsd(caNvTrap.total)}/5yr vs ${fmtUsd(caDom.total)} domestic CA. FTB still bills $800/yr + NV bills $350/yr.`,
    decisiveVerdict: `California residents MUST choose a domestic California LLC (${fmtUsd(caDom.total)} statutory / ${fmtUsd(caDomRA.total)} w/ RA over 5 years) over a Nevada LLC (${fmtUsd(caNvTrap.total)} over 5 years). Forming across the border in Nevada fails to escape California's $800/yr FTB tax and wastes ${fmtUsd(caNvTrap.total - caDomRA.total)} in Nevada's $425 setup + $350/yr annual fees.`,
    trapInsight: `The "form in Nevada to avoid California taxes" pitch is a decades-old incorporation mill myth. California FTB taxes every LLC managed from inside California regardless of where its Articles were filed — leaving you paying both California's $800/yr AND Nevada's $350/yr + RA.`,
    whoShouldSkipA:
      'Skip California only if you physically relocate your residence and operations outside California (for example, actually moving to Nevada, Texas, or Wyoming).',
    whoShouldSkipB: `Walk away from Nevada while living in California — and even if you live abroad, skip Nevada for Wyoming (${fmtUsd(wyIntl.total)}/5yr vs Nevada’s ${fmtUsd(nvIntl.total)}/5yr).`,
    faqs: [
      {
        q: 'Does a Nevada LLC avoid California’s $800 Franchise Tax or 13.3% income tax?',
        a: 'No. California taxes residents on worldwide income and imposes the $800/yr LLC Franchise Tax (plus Gross Receipts Fees) on any out-of-state LLC managed from California.',
      },
      {
        q: 'How much extra does the California + Nevada Foreign Trap cost over 5 years?',
        a: `At $150k revenue with commercial RA, a CA-managed Nevada LLC costs ${fmtUsd(caNvTrap.total)} over 5 years vs ${fmtUsd(caDomRA.total)} for a domestic CA LLC — a ${fmtUsd(caNvTrap.total - caDomRA.total)} deadweight penalty.`,
      },
      {
        q: 'Does Nevada share business data with the IRS and California FTB?',
        a: 'Even without direct state-to-state sharing, your federal tax return, EIN, and California Form 540 disclose the entity directly to the IRS, which shares data with the California FTB.',
      },
    ],
  },
  {
    slug: 'texas-vs-florida',
    stateA: 'TX',
    stateB: 'FL',
    scenarioType: 'home-vs-foreign-trap',
    defaultHome: 'TX',
    headline: 'Texas vs. Florida LLC (2026): Zero-Income-Tax 5-Year Audit',
    metaDesc: `Texas (${fmtUsd(txDom.total)}/5yr, $0/yr renewals) beats Florida (${fmtUsd(flDom.total)}/5yr, $138.75/yr) by ${fmtUsd(flDom.total - txDom.total)} over 5 years.`,
    decisiveVerdict: `Texas beats Florida by ${fmtUsd(flDom.total - txDom.total)} over 5 years on domestic statutory costs (${fmtUsd(txDom.total)} vs. ${fmtUsd(flDom.total)}) and also wins for non-US founders (${fmtUsd(d('TX', 'INTL', 150000, true).total)} vs. ${fmtUsd(d('FL', 'INTL', 150000, true).total)} w/ RA). Texas has higher Year-1 cash ($300 vs. $125), but Florida's $138.75/yr Sunbiz renewal overtakes Texas by Year 3 — and Texas residents who form in Florida trigger a brutal $750 Texas foreign penalty (${fmtUsd(txFlTrap.total)}/5yr).`,
    trapInsight: `Always form in whichever of the two states you physically live in. If you live in Texas, forming in Florida to save $175 upfront triggers Texas's $750 Foreign Qualification fee and burns ${fmtUsd(txFlTrap.total - txDomRA.total)} extra over 5 years. If you live in Florida, forming domestically costs ${fmtUsd(flDom.total)} vs. ${fmtUsd(d('TX', 'FL', 150000, true).total)} for a Texas LLC qualified into Florida.`,
    whoShouldSkipA:
      'Skip Texas if you physically live in Florida (form domestically in Florida) or if your Year-1 budget cannot absorb $300 upfront and you live outside both states (pick Wyoming or New Mexico).',
    whoShouldSkipB:
      'Walk away from Florida if you live in Texas, or if you are a non-resident who hates recurring $138.75/yr Sunbiz renewals and Florida’s automatic $400 late-filing cliff.',
    faqs: [
      {
        q: 'In what year does a Texas LLC become cheaper than a Florida LLC?',
        a: 'Year 3. After Year 1 ($300 TX vs $125 FL) and Year 2 ($300 TX vs $263.75 FL), Florida’s third-year Sunbiz renewal pushes Florida to $402.50 while Texas stays at $300 through Year 5.',
      },
      {
        q: 'Do both Texas and Florida have 0% personal income tax?',
        a: 'Yes. Both states charge 0% personal state income tax on pass-through LLC profits, and Texas waives franchise tax completely below $2.47M in annualized revenue.',
      },
      {
        q: 'Which state has stronger single-member LLC creditor protection?',
        a: 'Texas offers stronger charging order protection for single-member LLCs (Tex. Bus. Org. Code §101.112) than Florida, where the Olmstead v. FTC decision weakened single-member LLC protection.',
      },
    ],
  },
  {
    slug: 'delaware-vs-new-mexico',
    stateA: 'DE',
    stateB: 'NM',
    scenarioType: 'out-of-state-rivals',
    defaultHome: 'INTL',
    headline: 'Delaware vs. New Mexico LLC (2026): $2,060 5-Year Spread',
    metaDesc: `New Mexico (${fmtUsd(nmIntl.total)}/5yr w/ RA) saves ${fmtUsd(deIntl.total - nmIntl.total)} vs Delaware (${fmtUsd(deIntl.total)}/5yr after HB 400). Full verdict.`,
    decisiveVerdict: `New Mexico destroys Delaware on 5-year cost by ${fmtUsd(deIntl.total - nmIntl.total)} (${fmtUsd(nmIntl.total)} vs. ${fmtUsd(deIntl.total)} with commercial RA; ${fmtUsd(nmDom.total)} vs. ${fmtUsd(deDom.total)} statutory-only). Pick New Mexico for lean, anonymous, zero-annual-report LLCs; pick Delaware strictly for venture-backed C-Corps requiring institutional investor documentation.`,
    trapInsight: `After HB 400 raised Delaware's annual LLC tax to $400/yr, Delaware's statutory 5-year fee (${fmtUsd(deDom.total)}) is 42.2x New Mexico's (${fmtUsd(nmDom.total)}). For a bootstrapped solo LLC with zero VC plans, that ${fmtUsd(deDom.total - nmDom.total)} spread buys nothing you will ever use.`,
    whoShouldSkipA:
      'Walk away from Delaware unless you are raising institutional US venture capital or onboarding multi-investor preferred equity (which requires a Delaware C-Corp anyway).',
    whoShouldSkipB:
      'Skip New Mexico if you expect to raise VC money, require Court of Chancery corporate governance, or physically live in a different US state that mandates Foreign Qualification.',
    faqs: [
      {
        q: 'How is New Mexico $2,060 cheaper than Delaware over 5 years?',
        a: `New Mexico charges $50 once and $0/yr forever (${fmtUsd(nmDom.total)} statutory; ${fmtUsd(nmIntl.total)} w/ RA). Delaware charges $110 upfront plus $400/yr × 5 years under HB 400 (${fmtUsd(deDom.total)} statutory; ${fmtUsd(deIntl.total)} w/ RA).`,
      },
      {
        q: 'Is a New Mexico LLC more anonymous than a Delaware LLC?',
        a: 'Yes, slightly stronger in practice. Both omit member names on formation filings, and New Mexico never requires an annual report or franchise return at the state level — minimizing public filings to a single document.',
      },
      {
        q: 'Will Stripe or US banks reject a New Mexico LLC?',
        a: 'No. US fintech banks (Mercury, Relay) and Stripe accept properly documented New Mexico LLCs with an IRS EIN and commercial Registered Agent address.',
      },
    ],
  },
  {
    slug: 'new-york-vs-wyoming',
    stateA: 'NY',
    stateB: 'WY',
    scenarioType: 'home-vs-foreign-trap',
    defaultHome: 'NY',
    headline: 'New York vs. Wyoming LLC (2026): Does Wyoming Skip Publication?',
    metaDesc: `New York resident forming in Wyoming pays ${fmtUsd(nyWyTrap.total)}/5yr vs ${fmtUsd(nyDom.total)} domestic NY — and STILL owes NY newspaper publication.`,
    decisiveVerdict: `New York residents MUST form domestically in New York (${fmtUsd(nyDom.total)} statutory / ${fmtUsd(nyDomRA.total)} w/ RA using Albany County publication) rather than a Wyoming LLC (${fmtUsd(nyWyTrap.total)} over 5 years). Forming in Wyoming does NOT bypass New York's 6-week newspaper publication law — it adds ${fmtUsd(nyWyTrap.total - nyDomRA.total)} in extra Wyoming fees and $50 higher NY foreign registration.`,
    trapInsight: `New York LLC Law §802 forces every Foreign LLC doing business in New York to pay $250 Foreign Qualification, complete the exact same 6-week two-newspaper publication ($450 Albany / $1,400+ NYC), and file annual IT-204-LL returns — making a Wyoming shortcut pure deadweight loss for NY residents.`,
    whoShouldSkipA: `Skip New York if you live outside New York or abroad: New York’s publication requirement and IT-204-LL fees punish non-residents who could pay just ${fmtUsd(wyIntl.total)}/5yr in Wyoming.`,
    whoShouldSkipB:
      'Walk away from Wyoming if you physically work from New York City or anywhere in New York State — you still owe NY publication, NY state/NYC taxes, and NY Foreign Qualification.',
    faqs: [
      {
        q: 'Can a Wyoming LLC avoid New York’s 6-week newspaper publication law?',
        a: 'No. The moment you register your Wyoming LLC as a Foreign LLC in New York (mandatory if you manage it from New York), §802 triggers the exact same 6-week newspaper publication requirement.',
      },
      {
        q: 'How much does the Albany County strategy save New York domestic founders?',
        a: 'Using an Albany County Registered Agent on your initial Articles of Organization drops 6-week publication costs from $1,200–$1,800 (Manhattan/Brooklyn) down to ~$450, saving $750–$1,350 in Year 1.',
      },
      {
        q: 'What if I am a non-US founder selling digital products to New York customers?',
        a: `If you have no physical presence, staff, or office in New York, form cleanly in Wyoming (${fmtUsd(wyIntl.total)}/5yr w/ RA) — remote digital sales alone do not require New York Foreign LLC qualification (monitor sales tax nexus separately).`,
      },
    ],
  },
  {
    slug: 'illinois-vs-wyoming',
    stateA: 'IL',
    stateB: 'WY',
    scenarioType: 'home-vs-foreign-trap',
    defaultHome: 'IL',
    headline: 'Illinois vs. Wyoming LLC (2026): $450 Domestic vs $2,040 Trap',
    metaDesc: `Illinois domestic LLC costs ${fmtUsd(ilDom.total)}/5yr vs ${fmtUsd(ilWyTrap.total)}/5yr for a Wyoming LLC qualified into Illinois. Exact 2026 math.`,
    decisiveVerdict: `Illinois residents win by ${fmtUsd(ilWyTrap.total - ilDomRA.total)} (or ${fmtUsd(ilWyTrap.total - ilDom.total)} self-RA) by forming domestically in Illinois (${fmtUsd(ilDom.total)} statutory / ${fmtUsd(ilDomRA.total)} w/ RA over 5 years) instead of a Wyoming LLC qualified into Illinois (${fmtUsd(ilWyTrap.total)}). Illinois cut its LLC filing fee to $150 years ago — forming in Wyoming saves $0 in Illinois taxes and adds ${fmtUsd(ilWyTrap.total - ilDomRA.total)} in duplicate fees.`,
    trapInsight: `Many outdated blog posts still cite Illinois's pre-2017 $500 filing fee. In 2026, Illinois charges just $150 to form and $75/yr to renew — and charges the exact same $150 + $75/yr to Foreign LLCs while still imposing the 1.5% Illinois Personal Property Replacement Tax on net LLC profits.`,
    whoShouldSkipA:
      'Skip Illinois if you live outside Illinois — Illinois levies a 1.5% Personal Property Replacement Tax on LLC net income and discloses managers publicly.',
    whoShouldSkipB:
      'Walk away from Wyoming if you live and operate in Chicago or anywhere in Illinois: qualifying a Wyoming LLC into Illinois costs the exact same $150 + $75/yr as domestic IL plus Wyoming’s $340 + $625 RA.',
    faqs: [
      {
        q: 'Does a Wyoming LLC avoid Illinois’s 1.5% Personal Property Replacement Tax?',
        a: 'No. Illinois Replacement Tax applies to LLC net income apportioned to Illinois regardless of whether the LLC is organized in Illinois or Wyoming.',
      },
      {
        q: 'How much does an Illinois domestic LLC actually cost in 2026?',
        a: `Illinois charges $150 to file Articles of Organization and $75/yr for Annual Reports — totaling ${fmtUsd(ilDom.total)} over 5 years statutory-only, or ${fmtUsd(ilDomRA.total)} with a $125/yr commercial Registered Agent.`,
      },
      {
        q: 'What is Illinois’s penalty for filing the Annual Report late?',
        a: 'Illinois imposes a $100 late penalty if your Annual Report is more than 60 days past your anniversary month, followed by administrative dissolution.',
      },
    ],
  },
];

export function computeComparison(cfg: ComparisonConfig): ComputedComparison {
  const recordA = STATES[cfg.stateA];
  const recordB = STATES[cfg.stateB];
  const homeRecord = STATES[cfg.defaultHome] || STATES.INTL;

  const domA_noRA = calculateStructure(cfg.stateA, cfg.stateA, 150000, 5, false);
  const domB_noRA = calculateStructure(cfg.stateB, cfg.stateB, 150000, 5, false);
  const domA_RA = calculateStructure(cfg.stateA, cfg.stateA, 150000, 5, true);
  const domB_RA = calculateStructure(cfg.stateB, cfg.stateB, 150000, 5, true);
  const intlA = calculateStructure(cfg.stateA, 'INTL', 150000, 5, true);
  const intlB = calculateStructure(cfg.stateB, 'INTL', 150000, 5, true);

  let primaryA: StructureResult;
  let primaryB: StructureResult;

  if (cfg.scenarioType === 'home-vs-foreign-trap') {
    // Compare forming domestically in defaultHome (stateA) vs forming in out-of-state stateB and foreign-qualifying into defaultHome
    primaryA = calculateStructure(cfg.stateA, cfg.defaultHome, 150000, 5, true);
    primaryB = calculateStructure(cfg.stateB, cfg.defaultHome, 150000, 5, true);
  } else {
    // Compare both as borderless / non-US formations (commercial RA mandatory)
    primaryA = intlA;
    primaryB = intlB;
  }

  const aWinsPrimary = primaryA.total <= primaryB.total;
  const winnerCode = aWinsPrimary ? cfg.stateA : cfg.stateB;
  const loserCode = aWinsPrimary ? cfg.stateB : cfg.stateA;
  const winnerState = STATES[winnerCode];
  const loserState = STATES[loserCode];
  const primarySavings5Yr = Math.abs(primaryA.total - primaryB.total);

  const aWinsIntl = intlA.total <= intlB.total;
  const intlWinnerCode = aWinsIntl ? cfg.stateA : cfg.stateB;
  const intlWinnerState = STATES[intlWinnerCode];
  const intlSavings5Yr = Math.abs(intlA.total - intlB.total);

  const winnerPartner = pickRecommendedPartner(winnerCode, cfg.defaultHome);
  const vaultHref =
    cfg.scenarioType === 'home-vs-foreign-trap'
      ? `/?f=${cfg.stateB}&h=${cfg.defaultHome}#vault`
      : `/?f=${winnerCode}&h=INTL#vault`;

  return {
    ...cfg,
    recordA,
    recordB,
    homeRecord,
    domA_noRA,
    domB_noRA,
    domA_RA,
    domB_RA,
    intlA,
    intlB,
    primaryA,
    primaryB,
    winnerCode,
    winnerState,
    loserCode,
    loserState,
    primarySavings5Yr,
    intlWinnerCode,
    intlWinnerState,
    intlSavings5Yr,
    winnerPartner,
    vaultHref,
  };
}

export const ALL_COMPUTED_COMPARISONS: ComputedComparison[] = COMPARISONS.map(computeComparison);

export function getComparisonBySlug(slug: string): ComputedComparison | undefined {
  return ALL_COMPUTED_COMPARISONS.find((c) => c.slug === slug);
}

export function getComparisonsForState(code: string): ComputedComparison[] {
  return ALL_COMPUTED_COMPARISONS.filter((c) => c.stateA === code || c.stateB === code);
}
