export interface StateFeeRecord {
  code: string;
  slug: string;
  name: string;
  short: string;
  /** Year-1 statutory formation filing fee (+ mandatory initial statement if due at setup) */
  filing: number;
  /** Ongoing annual report / annualized biennial report statutory fee */
  annual: number;
  /** Mandatory minimum annual LLC franchise / entity privilege tax */
  minTax: number;
  /** Foreign LLC Certificate of Authority registration fee */
  foreignQual: number;
  /** Mandatory newspaper publication cost (NY, AZ, NE where applicable) */
  pubFee: number;
  /** 1-5 member anonymity & public record privacy score */
  privacy: number;
  /** 1-5 charging order & statutory liability shield score */
  protection: number;
  /** 1-5 institutional / investor familiarity score */
  vcFit: number;
  /** Annual/biennial report cadence label */
  reportCadence: string;
  /** Statutory due date summary */
  dueDate: string;
  /** Statutory late fee or dissolution trigger */
  latePenalty: string;
  /** State personal income tax rate headline */
  incomeTax: string;
  /** Official filing authority name */
  sosAgency: string;
  /** Short ledger summary */
  note: string;
  /** State-specific non-boilerplate analytical intro */
  uniqueIntro: string;
  /** Decisive "Who Should Skip / When to Walk Away" verdict */
  whoShouldSkip: string;
}

export const RA_ANNUAL_FEE = 125;

export const TOP_STATE_CODES = ['DE', 'WY', 'TX', 'FL', 'CA', 'NY', 'NV', 'NM'] as const;

export const DATA_AUDIT_DATE = '2026-Q2';

export const STATES: Record<string, StateFeeRecord> = {
  INTL: {
    code: 'INTL',
    slug: 'international',
    name: 'Non-US Founder (International)',
    short: 'Non-US',
    filing: 0,
    annual: 0,
    minTax: 0,
    foreignQual: 0,
    pubFee: 0,
    privacy: 5,
    protection: 4,
    vcFit: 4,
    reportCadence: 'None (Home)',
    dueDate: 'IRS Form 5472 + 1120 due Apr 15',
    latePenalty: '$25,000 IRS Form 5472 late/missing penalty',
    incomeTax: '0% US ECI if foreign-sourced',
    sosAgency: 'IRS / Chosen US Formation State',
    note: 'No US domestic state nexus — form cleanly in Wyoming, New Mexico, or Delaware with zero dual-state registration.',
    uniqueIntro:
      'Non-resident international founders with no US office, warehouse, or W-2 staff avoid the Foreign Qualification Trap entirely and only pay statutory fees in one chosen US state.',
    whoShouldSkip:
      'Skip an LLC altogether if you are raising institutional US venture capital — investors require a Delaware C-Corp (not a pass-through LLC).',
  },
  DE: {
    code: 'DE',
    slug: 'delaware',
    name: 'Delaware',
    short: 'Delaware',
    filing: 110,
    annual: 0,
    minTax: 400,
    foreignQual: 200,
    pubFee: 0,
    privacy: 4,
    protection: 5,
    vcFit: 5,
    reportCadence: 'Annual Tax (No Report)',
    dueDate: 'June 1 every year (prior tax year)',
    latePenalty: '$200 flat penalty + 1.5%/mo interest',
    incomeTax: '0% on out-of-state LLC income',
    sosAgency: 'Delaware Division of Corporations',
    note: 'Delaware HB 400 raised the flat LLC annual tax from $300 to $400/yr due June 1. Gold-standard Court of Chancery precedent for venture entities.',
    uniqueIntro:
      'Following House Bill 400, Delaware LLCs carry a mandatory $400 flat annual tax due June 1 regardless of whether the company earned $0 or $10M — making 5-year domestic maintenance $2,110 before Registered Agent fees.',
    whoShouldSkip:
      'Walk away from Delaware if you are a bootstrapped solo founder living in another US state: you will pay Delaware $400/yr + RA fees PLUS full Foreign Qualification and taxes in your home state for zero legal upside.',
  },
  WY: {
    code: 'WY',
    slug: 'wyoming',
    name: 'Wyoming',
    short: 'Wyoming',
    filing: 100,
    annual: 60,
    minTax: 0,
    foreignQual: 150,
    pubFee: 0,
    privacy: 5,
    protection: 5,
    vcFit: 3,
    reportCadence: 'Annual License Tax',
    dueDate: '1st day of anniversary month',
    latePenalty: 'Administrative dissolution after 60 days',
    incomeTax: '0% state income tax',
    sosAgency: 'Wyoming Secretary of State',
    note: 'Anonymous public filings, zero state income tax, $100 formation, and $60/yr minimum annual report with statutory single-member charging order protection.',
    uniqueIntro:
      'Wyoming combines $100 online formation with a $60 annual license tax minimum (on up to $300k of Wyoming-located assets), keeping 5-year state statutory fees at just $340 — $1,770 less than Delaware over 5 years.',
    whoShouldSkip:
      'Skip Wyoming if you physically live and operate in California, New York, or another US state unless you are building a multi-state holding company — otherwise your home state will force Foreign Qualification and wipe out the savings.',
  },
  TX: {
    code: 'TX',
    slug: 'texas',
    name: 'Texas',
    short: 'Texas',
    filing: 300,
    annual: 0,
    minTax: 0,
    foreignQual: 750,
    pubFee: 0,
    privacy: 2,
    protection: 4,
    vcFit: 4,
    reportCadence: 'Annual PIR ($0)',
    dueDate: 'May 15 (Public Information Report)',
    latePenalty: '$50 late franchise report fee + forfeiture risk',
    incomeTax: '0% personal income tax',
    sosAgency: 'Texas Secretary of State',
    note: '$300 upfront formation, $0/yr Public Information Report, and $0 franchise tax below the $2.47M no-tax-due threshold. Foreign LLC registration costs $750.',
    uniqueIntro:
      'Texas front-loads its fee at $300 for Certificate of Formation and charges $0 in recurring state reports or franchise tax for LLCs under $2.47M in annualized revenue — but hits out-of-state LLCs with a punishing $750 Foreign Qualification fee.',
    whoShouldSkip:
      'Do not register a Wyoming or Delaware LLC if you live in Texas: qualifying it back into Texas costs $750 upfront (2.5x domestic Texas formation) plus duplicate annual reports forever.',
  },
  FL: {
    code: 'FL',
    slug: 'florida',
    name: 'Florida',
    short: 'Florida',
    filing: 125,
    annual: 138.75,
    minTax: 0,
    foreignQual: 125,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 3,
    reportCadence: 'Annual Sunbiz Report',
    dueDate: 'May 1 every year',
    latePenalty: 'Strict $400 statutory late fee after May 1',
    incomeTax: '0% personal income tax',
    sosAgency: 'Florida Division of Corporations (Sunbiz)',
    note: 'Zero personal income tax and fast $125 Sunbiz filing, paired with a $138.75/yr annual report carrying a non-negotiable $400 late penalty after May 1.',
    uniqueIntro:
      'Florida LLCs cost $125 to form and $138.75 per year via Sunbiz ($680 in 5-year state statutory fees), but Sunbiz lists member/manager names publicly and imposes an automatic $400 late fee the instant May 1 passes.',
    whoShouldSkip:
      'Skip Florida if you are a non-resident seeking member anonymity or single-member charging order protection (Olmstead v. FTC weakened single-member FL LLC creditor shields compared to Wyoming).',
  },
  CA: {
    code: 'CA',
    slug: 'california',
    name: 'California',
    short: 'California',
    filing: 90,
    annual: 10,
    minTax: 800,
    foreignQual: 90,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 4,
    reportCadence: 'Biennial SOI ($20/2yr) + FTB $800/yr',
    dueDate: 'FTB Form 3522 due 15th day of 4th month',
    latePenalty: '5% + 0.5%/mo FTB penalty + FTB suspension',
    incomeTax: 'Up to 13.3% personal + Gross Receipts Fee',
    sosAgency: 'California Secretary of State & FTB',
    note: 'Mandatory $800/yr FTB Franchise Tax plus tiered LLC Gross Receipts Fee ($900 at $250k+, $2,500 at $500k+, $6,000 at $1M+).',
    uniqueIntro:
      'California hides the steepest ongoing LLC tax floor in the US behind a modest $70 Articles + $20 Statement of Information setup: every California-operating LLC owes $800/yr to the Franchise Tax Board ($4,000 over 5 years) plus revenue-tiered Gross Receipts Fees starting at $250k.',
    whoShouldSkip:
      'Never form a Wyoming or Delaware LLC thinking it escapes California’s $800 tax: California Revenue & Taxation Code §23101 treats managing a business from a California bedroom as doing business in CA, forcing you to pay $800/yr PLUS out-of-state fees.',
  },
  NY: {
    code: 'NY',
    slug: 'new-york',
    name: 'New York',
    short: 'New York',
    filing: 200,
    annual: 4.5,
    minTax: 0,
    foreignQual: 250,
    pubFee: 450,
    privacy: 2,
    protection: 3,
    vcFit: 4,
    reportCadence: 'Biennial ($9/2yr) + IT-204-LL',
    dueDate: 'IT-204-LL due Mar 15; Publication within 120 days',
    latePenalty: 'Authority to conduct business suspended if unpublished',
    incomeTax: '4%–10.9% state (+ up to 3.876% NYC)',
    sosAgency: 'New York Department of State',
    note: 'Requires 6-week dual-newspaper Publication Requirement (~$450 via Albany County RA, $1,200–$1,800 in NYC) plus IT-204-LL annual fee ($25–$4,500).',
    uniqueIntro:
      'New York’s $200 Articles of Organization fee is only the opening bill: Section 206 mandates publishing formation notices in two county-designated newspapers for 6 consecutive weeks ($450 via Albany Registered Agent vs $1,400+ in Manhattan) plus annual IT-204-LL fees scaled by NY-source gross receipts.',
    whoShouldSkip:
      'Skip forming out-of-state to dodge New York’s publication law — Foreign LLCs qualifying into New York STILL must complete the exact same 6-week newspaper publication AND pay $250 Foreign Qualification.',
  },
  NV: {
    code: 'NV',
    slug: 'nevada',
    name: 'Nevada',
    short: 'Nevada',
    filing: 425,
    annual: 350,
    minTax: 0,
    foreignQual: 425,
    pubFee: 0,
    privacy: 4,
    protection: 5,
    vcFit: 3,
    reportCadence: 'Annual List ($150) + License ($200)',
    dueDate: 'Last day of anniversary month',
    latePenalty: '$175 total late fee ($75 list + $100 license)',
    incomeTax: '0% personal & corporate income tax',
    sosAgency: 'Nevada Secretary of State (SilverFlume)',
    note: 'High privacy and zero state income tax, but $425 Year-1 setup ($75 Articles + $150 Initial List + $200 License) and $350/yr every year thereafter.',
    uniqueIntro:
      'Nevada’s statutory 5-year cost reaches $1,825 before Registered Agent fees ($425 upfront + $350/yr for Annual List and State Business License) — more than 5x Wyoming’s $340 5-year state outlay for nearly identical privacy and asset protection.',
    whoShouldSkip:
      'Walk away from Nevada unless you physically operate in Nevada: Wyoming delivers stronger single-member anonymity and charging order protection at $60/yr instead of Nevada’s $350/yr.',
  },
  NM: {
    code: 'NM',
    slug: 'new-mexico',
    name: 'New Mexico',
    short: 'New Mexico',
    filing: 50,
    annual: 0,
    minTax: 0,
    foreignQual: 50,
    pubFee: 0,
    privacy: 5,
    protection: 4,
    vcFit: 2,
    reportCadence: 'No Annual Report ($0/yr)',
    dueDate: 'No annual filing required',
    latePenalty: 'None (no annual report)',
    incomeTax: '1.7%–5.9% on NM-source income',
    sosAgency: 'New Mexico Secretary of State',
    note: 'Lowest 5-year statutory outlay in America: $50 one-time filing, $0/yr annual report, and member names are never filed publicly.',
    uniqueIntro:
      'New Mexico is the lowest-cost anonymous LLC jurisdiction in the United States: a single $50 online filing creates a perpetual LLC with $0 annual reports and zero public disclosure of member or manager names.',
    whoShouldSkip:
      'Skip New Mexico if you plan to raise institutional capital or want Wyoming’s explicitly codified single-member charging order case law — New Mexico’s asset-protection jurisprudence is thinner than Wyoming’s.',
  },
  AL: {
    code: 'AL',
    slug: 'alabama',
    name: 'Alabama',
    short: 'Alabama',
    filing: 200,
    annual: 0,
    minTax: 100,
    foreignQual: 150,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 2,
    reportCadence: 'Annual Business Privilege Tax',
    dueDate: 'April 15 (BPT return; $100 floor repealed for small entities below threshold, baseline $100 modeled)',
    latePenalty: '10% or $50 minimum late filing penalty',
    incomeTax: '2%–5% personal income tax',
    sosAgency: 'Alabama Secretary of State',
    note: '$200 Certificate of Formation plus Alabama Business Privilege Tax minimum compliance ($100/yr baseline).',
    uniqueIntro:
      'Alabama requires a $200 Certificate of Formation filed electronically with the Secretary of State plus ongoing Business Privilege Tax compliance, pushing 5-year domestic state outlay to $700.',
    whoShouldSkip:
      'Skip Alabama as an out-of-state formation choice: non-residents get no privacy or fee advantage over Wyoming ($340/5yr) or New Mexico ($50/5yr).',
  },
  AK: {
    code: 'AK',
    slug: 'alaska',
    name: 'Alaska',
    short: 'Alaska',
    filing: 250,
    annual: 50,
    minTax: 0,
    foreignQual: 350,
    pubFee: 0,
    privacy: 3,
    protection: 4,
    vcFit: 2,
    reportCadence: 'Biennial Report ($100/2yr)',
    dueDate: 'January 2 every 2 years',
    latePenalty: '$37.50 late fee + dissolution risk',
    incomeTax: '0% state personal income tax',
    sosAgency: 'Alaska Division of Corporations',
    note: '$250 upfront formation plus $100 biennial report ($50/yr annualized) and zero state personal income tax.',
    uniqueIntro:
      'Alaska charges $250 to file Articles of Organization and $100 every two years ($50/yr annualized) for its Biennial Report, totaling $450 in 5-year domestic statutory fees alongside 0% state personal income tax.',
    whoShouldSkip:
      'Walk away from Alaska unless you live or hold property in Alaska — its $250 upfront fee and $350 foreign registration are 2.5x costlier than Wyoming.',
  },
  AZ: {
    code: 'AZ',
    slug: 'arizona',
    name: 'Arizona',
    short: 'Arizona',
    filing: 50,
    annual: 0,
    minTax: 0,
    foreignQual: 150,
    pubFee: 60,
    privacy: 3,
    protection: 3,
    vcFit: 3,
    reportCadence: 'No Annual Report ($0/yr)',
    dueDate: 'No annual filing required',
    latePenalty: 'None (no annual report)',
    incomeTax: '2.5% flat personal income tax',
    sosAgency: 'Arizona Corporation Commission',
    note: '$50 filing, $0/yr annual report, and statutory newspaper publication (~$60) automatically waived in Maricopa and Pima counties.',
    uniqueIntro:
      'Arizona delivers one of the leanest 5-year domestic totals in America: $50 online filing and $0 annual reports forever (with the ~$60 rural newspaper publication automatically waived in Phoenix/Maricopa and Tucson/Pima counties).',
    whoShouldSkip:
      'Skip Arizona if you live outside Arizona and want strict member anonymity — Arizona requires listing 20%+ owners on public ACC records.',
  },
  AR: {
    code: 'AR',
    slug: 'arkansas',
    name: 'Arkansas',
    short: 'Arkansas',
    filing: 45,
    annual: 0,
    minTax: 150,
    foreignQual: 270,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 2,
    reportCadence: 'Annual Franchise Tax ($150/yr)',
    dueDate: 'May 1 every year',
    latePenalty: '$25 late penalty + 10%/yr interest',
    incomeTax: '2%–3.9% personal income tax',
    sosAgency: 'Arkansas Secretary of State',
    note: 'Deceptively cheap $45 online filing hides a flat $150/yr Arkansas LLC franchise tax ($795 over 5 years).',
    uniqueIntro:
      'Arkansas looks like a bargain at $45 to file online, but its mandatory $150 annual LLC franchise tax due May 1 quietly pushes 5-year domestic state costs to $795.',
    whoShouldSkip:
      'Skip Arkansas for out-of-state formation — you pay $150/yr in flat franchise tax every year even on zero revenue.',
  },
  CO: {
    code: 'CO',
    slug: 'colorado',
    name: 'Colorado',
    short: 'Colorado',
    filing: 50,
    annual: 25,
    minTax: 0,
    foreignQual: 100,
    pubFee: 0,
    privacy: 3,
    protection: 3,
    vcFit: 4,
    reportCadence: 'Annual Periodic Report ($25/yr)',
    dueDate: 'Anniversary month window',
    latePenalty: '$50 delinquency fee',
    incomeTax: '4.4% flat personal income tax',
    sosAgency: 'Colorado Secretary of State',
    note: 'Ultra-lean $50 online filing and $25/yr Periodic Report — $150 total 5-year domestic state cost.',
    uniqueIntro:
      'Colorado ranks among the top 5 lowest-cost operating states for founders: $50 instant online filing and $25/yr Periodic Reports add up to just $150 over 5 full years.',
    whoShouldSkip:
      'Skip Colorado if you live outside Colorado and require anonymous member records — Colorado is built for domestic simplicity, not asset-protection anonymity.',
  },
  CT: {
    code: 'CT',
    slug: 'connecticut',
    name: 'Connecticut',
    short: 'Connecticut',
    filing: 120,
    annual: 80,
    minTax: 0,
    foreignQual: 120,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 3,
    reportCadence: 'Annual Report ($80/yr)',
    dueDate: 'March 31 every year',
    latePenalty: 'Administrative dissolution after missed filing',
    incomeTax: '2%–6.99% personal income tax',
    sosAgency: 'Connecticut Secretary of the State',
    note: '$120 filing and $80/yr annual report due March 31; Connecticut repealed its old $250 Business Entity Tax.',
    uniqueIntro:
      'Since repealing its $250 biennial Business Entity Tax, Connecticut LLCs now cost $120 to form and $80/yr to renew by March 31 — totaling $440 in 5-year domestic state fees.',
    whoShouldSkip:
      'Skip out-of-state formation if you reside in Connecticut: qualifying a Wyoming or Delaware LLC into CT costs $120 upfront plus the exact same $80/yr annual report.',
  },
  DC: {
    code: 'DC',
    slug: 'district-of-columbia',
    name: 'District of Columbia',
    short: 'D.C.',
    filing: 99,
    annual: 150,
    minTax: 250,
    foreignQual: 220,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 3,
    reportCadence: 'Biennial ($300/2yr) + D-30 $250/yr min',
    dueDate: 'April 1 every odd/even cycle + D-30 Apr 15',
    latePenalty: '$100 biennial late fee + OTR penalties',
    incomeTax: '4%–10.75% + 8.25% UB Franchise Tax',
    sosAgency: 'DC Department of Licensing (DLCP)',
    note: '$99 formation, $300 biennial report ($150/yr), and $250/yr Unincorporated Business Franchise Tax minimum.',
    uniqueIntro:
      'Washington, D.C. pairs a $99 formation fee with a steep $300 biennial report ($150/yr annualized) and a $250 minimum Unincorporated Business Franchise Tax (Form D-30), pushing 5-year domestic outlay to $1,949.',
    whoShouldSkip:
      'Do not register in D.C. unless you physically operate in the District; D.C. residents also gain nothing from a Delaware LLC because Foreign Qualification costs $220 plus the same $300 biennial report.',
  },
  GA: {
    code: 'GA',
    slug: 'georgia',
    name: 'Georgia',
    short: 'Georgia',
    filing: 100,
    annual: 50,
    minTax: 0,
    foreignQual: 225,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 3,
    reportCadence: 'Annual Registration ($50/yr)',
    dueDate: 'April 1 every year',
    latePenalty: '$25 late fee after April 1',
    incomeTax: '5.39% flat personal income tax',
    sosAgency: 'Georgia Secretary of State',
    note: 'Straightforward $100 online Articles and $50/yr Annual Registration due April 1 ($225 foreign qualification).',
    uniqueIntro:
      'Georgia keeps domestic LLC compliance predictable at $100 upfront and $50/yr due April 1 ($300 over 5 years), while penalizing out-of-state structures with a $225 Foreign Qualification fee.',
    whoShouldSkip:
      'Skip forming in Wyoming or Delaware if you operate in Atlanta or anywhere in Georgia — foreign registration alone costs 2.25x domestic Georgia formation.',
  },
  HI: {
    code: 'HI',
    slug: 'hawaii',
    name: 'Hawaii',
    short: 'Hawaii',
    filing: 50,
    annual: 15,
    minTax: 0,
    foreignQual: 50,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 2,
    reportCadence: 'Annual Report ($15/yr)',
    dueDate: 'End of formation anniversary quarter',
    latePenalty: '$10 late penalty + dissolution after 2 years',
    incomeTax: '1.4%–11% + 4%–4.5% General Excise Tax',
    sosAgency: 'Hawaii DCCA Business Registration',
    note: 'Tiny $50 formation and $15/yr annual report, though Hawaii levies a 4%–4.5% General Excise Tax on gross business receipts.',
    uniqueIntro:
      'Hawaii’s corporate filing fees are among the lowest in the nation ($50 formation and $15/yr annual report = $110 over 5 years), though operating businesses must budget for Hawaii’s 4%–4.5% General Excise Tax (GET).',
    whoShouldSkip:
      'Skip Hawaii unless you operate in Hawaii — the General Excise Tax applies to virtually all Hawaii-sourced gross revenue.',
  },
  ID: {
    code: 'ID',
    slug: 'idaho',
    name: 'Idaho',
    short: 'Idaho',
    filing: 100,
    annual: 0,
    minTax: 0,
    foreignQual: 100,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 2,
    reportCadence: 'Annual Report ($0/yr)',
    dueDate: 'End of anniversary month',
    latePenalty: 'Administrative dissolution after 60 days',
    incomeTax: '5.695% flat personal income tax',
    sosAgency: 'Idaho Secretary of State',
    note: '$100 online Certificate of Organization and $0/yr mandatory Annual Report.',
    uniqueIntro:
      'Idaho charges $100 upfront to form an LLC and $0 to file its required online Annual Report each year — keeping 5-year domestic state outlay fixed at exactly $100.',
    whoShouldSkip:
      'Skip Idaho as an out-of-state holding state: you must still file an annual report every year to avoid dissolution, and member/manager names are public.',
  },
  IL: {
    code: 'IL',
    slug: 'illinois',
    name: 'Illinois',
    short: 'Illinois',
    filing: 150,
    annual: 75,
    minTax: 0,
    foreignQual: 150,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 3,
    reportCadence: 'Annual Report ($75/yr)',
    dueDate: 'Before 1st day of anniversary month',
    latePenalty: '$100 late penalty after 60 days',
    incomeTax: '4.95% personal + 1.5% Replacement Tax',
    sosAgency: 'Illinois Secretary of State',
    note: '$150 formation and $75/yr annual report, plus Illinois’s 1.5% Personal Property Replacement Tax on LLC net income.',
    uniqueIntro:
      'Illinois lowered its LLC fees years ago to $150 formation and $75/yr annual reports ($450 over 5 years), but Illinois-operating LLCs also owe a 1.5% Personal Property Replacement Tax on net income.',
    whoShouldSkip:
      'Do not form in Wyoming if you live in Chicago or anywhere in Illinois — foreign qualifying into Illinois costs the exact same $150 + $75/yr and still triggers Illinois income and replacement taxes.',
  },
  IN: {
    code: 'IN',
    slug: 'indiana',
    name: 'Indiana',
    short: 'Indiana',
    filing: 95,
    annual: 15,
    minTax: 0,
    foreignQual: 105,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 2,
    reportCadence: 'Biennial Report ($30/2yr)',
    dueDate: 'End of anniversary month every 2 years',
    latePenalty: 'Administrative dissolution after delinquency',
    incomeTax: '3.0% flat personal income tax',
    sosAgency: 'Indiana Secretary of State (INBiz)',
    note: '$95 online filing and $30 biennial Business Entity Report ($15/yr annualized).',
    uniqueIntro:
      'Indiana’s INBiz portal keeps 5-year domestic LLC fees at just $155 ($95 upfront plus $30 every two years), paired with a low 3.0% flat state income tax.',
    whoShouldSkip:
      'Skip Indiana unless you live or operate in Indiana — Wyoming and New Mexico still beat it on privacy and out-of-state asset protection.',
  },
  IA: {
    code: 'IA',
    slug: 'iowa',
    name: 'Iowa',
    short: 'Iowa',
    filing: 50,
    annual: 15,
    minTax: 0,
    foreignQual: 100,
    pubFee: 0,
    privacy: 3,
    protection: 3,
    vcFit: 2,
    reportCadence: 'Biennial Report ($30/2yr)',
    dueDate: 'April 1 of odd-numbered years',
    latePenalty: 'Administrative dissolution if unfiled',
    incomeTax: '3.8% flat personal income tax',
    sosAgency: 'Iowa Secretary of State',
    note: '$50 Certificate of Organization and $30 online biennial report ($15/yr annualized).',
    uniqueIntro:
      'Iowa offers one of the lowest 5-year domestic totals in the Midwest at $110 ($50 formation plus $30 online biennial reports due in odd years).',
    whoShouldSkip:
      'Skip Iowa if you are an out-of-state founder looking for zero annual reports — New Mexico ($50 one-time) requires zero recurring filings.',
  },
  KS: {
    code: 'KS',
    slug: 'kansas',
    name: 'Kansas',
    short: 'Kansas',
    filing: 160,
    annual: 50,
    minTax: 0,
    foreignQual: 165,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 2,
    reportCadence: 'Biennial Report ($100/2yr)',
    dueDate: '15th day of 4th month post-tax year',
    latePenalty: 'Forfeiture after 90 days delinquency',
    incomeTax: '5.2%–5.58% personal income tax',
    sosAgency: 'Kansas Secretary of State',
    note: '$160 online Articles and $100 biennial Information Report ($50/yr annualized).',
    uniqueIntro:
      'Kansas switched to a biennial Information Report ($100 every two years, $50/yr annualized) on top of a $160 online formation fee, placing 5-year domestic state costs at $360.',
    whoShouldSkip:
      'Skip Kansas for non-resident formations — $160 upfront offers no privacy or tax advantage over Wyoming.',
  },
  KY: {
    code: 'KY',
    slug: 'kentucky',
    name: 'Kentucky',
    short: 'Kentucky',
    filing: 40,
    annual: 15,
    minTax: 175,
    foreignQual: 90,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 2,
    reportCadence: 'Annual ($15) + $175/yr LLET min',
    dueDate: 'June 30 annual report + Apr 15 LLET',
    latePenalty: 'Administrative dissolution + DOR interest',
    incomeTax: '4.0% flat personal + $175 min LLET',
    sosAgency: 'Kentucky Secretary of State',
    note: 'America’s cheapest $40 formation fee hides a mandatory $175/yr Limited Liability Entity Tax (LLET) minimum.',
    uniqueIntro:
      'Many fee tables crown Kentucky the cheapest LLC state at $40 upfront — but omit Kentucky’s mandatory $175/yr Limited Liability Entity Tax (LLET), which quietly lifts 5-year domestic cost to $975.',
    whoShouldSkip:
      'Never pick Kentucky just because of its $40 filing fee: the $175/yr LLET minimum makes Kentucky almost 3x more expensive than Wyoming over 5 years.',
  },
  LA: {
    code: 'LA',
    slug: 'louisiana',
    name: 'Louisiana',
    short: 'Louisiana',
    filing: 100,
    annual: 30,
    minTax: 0,
    foreignQual: 150,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 2,
    reportCadence: 'Annual Report ($30/yr)',
    dueDate: 'Anniversary date every year',
    latePenalty: 'Revocation after 3 years non-filing',
    incomeTax: '3.0% flat personal income tax',
    sosAgency: 'Louisiana Secretary of State (geauxBIZ)',
    note: '$100 geauxBIZ filing and $30/yr annual report.',
    uniqueIntro:
      'Louisiana LLCs cost $100 upfront via geauxBIZ and $30 per year for Annual Reports — totaling $220 across 5 years of domestic good standing.',
    whoShouldSkip:
      'Skip Louisiana if you do not operate in Louisiana — Louisiana civil-law statutes differ from standard common-law LLC precedent.',
  },
  ME: {
    code: 'ME',
    slug: 'maine',
    name: 'Maine',
    short: 'Maine',
    filing: 175,
    annual: 85,
    minTax: 0,
    foreignQual: 250,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 2,
    reportCadence: 'Annual Report ($85/yr)',
    dueDate: 'June 1 every year',
    latePenalty: '$50 late filing penalty',
    incomeTax: '5.8%–7.15% personal income tax',
    sosAgency: 'Maine Secretary of State',
    note: '$175 Certificate of Formation and $85/yr annual report due June 1 ($250 foreign qualification).',
    uniqueIntro:
      'Maine charges $175 upfront and $85/yr due June 1 ($515 over 5 years), with a $250 Foreign Qualification fee that makes out-of-state formation a costly mistake for Maine residents.',
    whoShouldSkip:
      'Skip Maine unless you physically reside or conduct business in Maine — its fees are higher than regional neighbors like New Hampshire and national leaders like Wyoming.',
  },
  MD: {
    code: 'MD',
    slug: 'maryland',
    name: 'Maryland',
    short: 'Maryland',
    filing: 100,
    annual: 300,
    minTax: 0,
    foreignQual: 100,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 3,
    reportCadence: 'Annual Report ($300/yr)',
    dueDate: 'April 15 every year',
    latePenalty: '$30–$500 late fee + charter forfeiture',
    incomeTax: '2%–5.75% state + county tax',
    sosAgency: 'Maryland SDAT',
    note: 'Modest $100 formation but a steep $300/yr SDAT Annual Report fee ($1,300 over 5 years).',
    uniqueIntro:
      'Maryland’s $100 Articles of Organization fee masks one of the highest recurring report bills on the East Coast: SDAT charges $300 every April 15, pushing 5-year domestic state costs to $1,300.',
    whoShouldSkip:
      'Never form in Delaware if you live in Maryland — Maryland enforces Foreign Qualification ($100) AND the exact same $300/yr SDAT Annual Report on top of Delaware’s $400/yr tax.',
  },
  MA: {
    code: 'MA',
    slug: 'massachusetts',
    name: 'Massachusetts',
    short: 'Massachusetts',
    filing: 500,
    annual: 500,
    minTax: 0,
    foreignQual: 500,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 4,
    reportCadence: 'Annual Report ($500/yr)',
    dueDate: 'Anniversary date every year',
    latePenalty: 'Administrative dissolution if unpaid',
    incomeTax: '5% (+ 4% surtax above $1M)',
    sosAgency: 'Massachusetts Corporations Division',
    note: 'Highest statutory filing + annual report combo in America: $500 to form and $500 every single year ($2,500 over 5 years).',
    uniqueIntro:
      'Massachusetts charges $500 upfront and $500 every anniversary year ($2,500 over 5 years before RA fees) — the highest pure annual report fee of any US state.',
    whoShouldSkip:
      'Walk away from registering a Delaware or Wyoming LLC if you operate from Boston: Massachusetts hits foreign LLCs with the exact same $500 registration and $500/yr annual report.',
  },
  MI: {
    code: 'MI',
    slug: 'michigan',
    name: 'Michigan',
    short: 'Michigan',
    filing: 50,
    annual: 25,
    minTax: 0,
    foreignQual: 50,
    pubFee: 0,
    privacy: 3,
    protection: 3,
    vcFit: 3,
    reportCadence: 'Annual Statement ($25/yr)',
    dueDate: 'February 15 every year',
    latePenalty: 'Not in good standing after 2 missed years',
    incomeTax: '4.25% flat personal income tax',
    sosAgency: 'Michigan LARA',
    note: 'Founder-friendly $50 Articles and $25/yr Annual Statement ($150 over 5 years).',
    uniqueIntro:
      'Michigan ties Colorado as one of America’s most affordable domestic LLC states: $50 to form with LARA and $25 every February 15 equals just $150 over 5 years.',
    whoShouldSkip:
      'Skip Michigan if you live elsewhere and want anonymous member records or zero state income tax.',
  },
  MN: {
    code: 'MN',
    slug: 'minnesota',
    name: 'Minnesota',
    short: 'Minnesota',
    filing: 155,
    annual: 0,
    minTax: 0,
    foreignQual: 205,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 3,
    reportCadence: 'Annual Renewal ($0/yr)',
    dueDate: 'December 31 every year',
    latePenalty: 'Administrative termination if missed ($45 reinstatement)',
    incomeTax: '5.35%–9.85% personal income tax',
    sosAgency: 'Minnesota Secretary of State',
    note: '$155 online filing with $0/yr mandatory Annual Renewal for domestic Minnesota LLCs.',
    uniqueIntro:
      'Minnesota charges $155 online to form an LLC and $0/yr for domestic Annual Renewals due December 31 — keeping 5-year domestic state costs flat at $155.',
    whoShouldSkip:
      'Skip forming out-of-state if you live in Minnesota: foreign registration costs $205 upfront plus ongoing out-of-state fees for zero benefit.',
  },
  MS: {
    code: 'MS',
    slug: 'mississippi',
    name: 'Mississippi',
    short: 'Mississippi',
    filing: 50,
    annual: 0,
    minTax: 0,
    foreignQual: 250,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 2,
    reportCadence: 'Annual Report ($0/yr domestic)',
    dueDate: 'April 15 every year',
    latePenalty: 'Administrative dissolution after delinquency',
    incomeTax: '4.4% flat (above $10k)',
    sosAgency: 'Mississippi Secretary of State',
    note: '$50 domestic formation and $0/yr domestic Annual Report, vs $250 Foreign LLC registration.',
    uniqueIntro:
      'Mississippi gives domestic founders a $50 5-year statutory total ($50 filing + $0/yr annual report), while charging out-of-state LLCs 5x as much ($250) to foreign-qualify.',
    whoShouldSkip:
      'Skip Mississippi if you live out of state — domestic benefits do not extend to foreign entities, and Mississippi requires annual reporting.',
  },
  MO: {
    code: 'MO',
    slug: 'missouri',
    name: 'Missouri',
    short: 'Missouri',
    filing: 50,
    annual: 0,
    minTax: 0,
    foreignQual: 105,
    pubFee: 0,
    privacy: 3,
    protection: 3,
    vcFit: 3,
    reportCadence: 'No Annual Report ($0/yr)',
    dueDate: 'No annual report required',
    latePenalty: 'None (no annual report)',
    incomeTax: 'Up to 4.7% personal income tax',
    sosAgency: 'Missouri Secretary of State',
    note: '$50 online filing and zero annual report requirement ($50 total 5-year domestic state cost).',
    uniqueIntro:
      'Missouri matches New Mexico on 5-year domestic statutory outlay: $50 online filing and zero annual reports forever — making it a top domestic pick for Midwest founders.',
    whoShouldSkip:
      'Skip Missouri for anonymous non-resident holding structures: New Mexico matches the $50 cost while offering stronger organizer/member anonymity.',
  },
  MT: {
    code: 'MT',
    slug: 'montana',
    name: 'Montana',
    short: 'Montana',
    filing: 35,
    annual: 20,
    minTax: 0,
    foreignQual: 70,
    pubFee: 0,
    privacy: 3,
    protection: 3,
    vcFit: 2,
    reportCadence: 'Annual Report ($20/yr)',
    dueDate: 'April 15 every year',
    latePenalty: '$15 late fee + dissolution Dec 1',
    incomeTax: '4.7%–5.9% personal (0% sales tax)',
    sosAgency: 'Montana Secretary of State',
    note: 'Lowest formation fee in the US ($35) with $20/yr annual reports and 0% state sales tax ($115 over 5 years).',
    uniqueIntro:
      'Montana offers America’s lowest initial filing fee at $35 plus a $20/yr Annual Report due April 15 ($115 total over 5 years) alongside 0% state sales tax.',
    whoShouldSkip:
      'Walk away from “Montana LLC vehicle tax-dodge” schemes if you do not actually garage assets in Montana — multiple states actively audit out-of-state Montana plate registrations.',
  },
  NE: {
    code: 'NE',
    slug: 'nebraska',
    name: 'Nebraska',
    short: 'Nebraska',
    filing: 100,
    annual: 15,
    minTax: 0,
    foreignQual: 110,
    pubFee: 85,
    privacy: 2,
    protection: 3,
    vcFit: 2,
    reportCadence: 'Biennial Report ($30/2yr)',
    dueDate: 'April 1 of odd-numbered years',
    latePenalty: 'Administrative dissolution June 2',
    incomeTax: '2.46%–5.2% personal income tax',
    sosAgency: 'Nebraska Secretary of State',
    note: '$100 online Certificate, ~$85 mandatory 3-week newspaper publication notice, and $30 biennial report ($15/yr).',
    uniqueIntro:
      'Nebraska is one of just three US states requiring newspaper publication (~$85 over 3 weeks) on top of its $100 Certificate of Organization and $30 biennial report, bringing 5-year domestic outlay to $245.',
    whoShouldSkip:
      'Skip Nebraska unless you operate in Nebraska — the mandatory newspaper publication adds friction with zero out-of-state advantage.',
  },
  NH: {
    code: 'NH',
    slug: 'new-hampshire',
    name: 'New Hampshire',
    short: 'New Hampshire',
    filing: 100,
    annual: 100,
    minTax: 0,
    foreignQual: 100,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 3,
    reportCadence: 'Annual Report ($100/yr)',
    dueDate: 'April 1 every year',
    latePenalty: '$50 late fee after April 1',
    incomeTax: '0% personal income tax (BPT/BET on business profits)',
    sosAgency: 'New Hampshire Secretary of State',
    note: '$100 filing and $100/yr annual report ($500 over 5 years); zero personal wage/dividend income tax.',
    uniqueIntro:
      'New Hampshire levies $100 upfront and $100 every April 1 ($500 over 5 years) with 0% personal income tax, though businesses above threshold must file NH Business Profits/Enterprise Tax returns.',
    whoShouldSkip:
      'Skip New Hampshire as a non-resident holding state — Wyoming costs less than half ($60/yr vs $100/yr) and has no Business Enterprise Tax.',
  },
  NJ: {
    code: 'NJ',
    slug: 'new-jersey',
    name: 'New Jersey',
    short: 'New Jersey',
    filing: 125,
    annual: 75,
    minTax: 0,
    foreignQual: 125,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 3,
    reportCadence: 'Annual Report ($75/yr)',
    dueDate: 'Last day of anniversary month',
    latePenalty: 'Revocation after 2 consecutive missed years',
    incomeTax: '1.4%–10.75% personal income tax',
    sosAgency: 'New Jersey Division of Revenue (DORES)',
    note: '$125 filing and $75/yr annual report ($425 over 5 years).',
    uniqueIntro:
      'New Jersey charges $125 to form an LLC and $75 every anniversary month ($425 total over 5 years), with identical fees for foreign LLCs operating in the state.',
    whoShouldSkip:
      'Do not form in Delaware if you operate in New Jersey — qualifying back into NJ triggers the exact same $125 + $75/yr on top of Delaware’s $400/yr tax.',
  },
  NC: {
    code: 'NC',
    slug: 'north-carolina',
    name: 'North Carolina',
    short: 'North Carolina',
    filing: 125,
    annual: 200,
    minTax: 0,
    foreignQual: 250,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 3,
    reportCadence: 'Annual Report ($200/yr)',
    dueDate: 'April 15 every year',
    latePenalty: 'Administrative dissolution after notice',
    incomeTax: '4.25% flat personal income tax',
    sosAgency: 'North Carolina Secretary of State',
    note: '$125 Articles of Organization paired with an above-average $200/yr Annual Report ($925 over 5 years).',
    uniqueIntro:
      'North Carolina’s $125 setup fee is paired with a $200/yr Annual Report due April 15 ($925 over 5 years), while Foreign Qualification costs double at $250.',
    whoShouldSkip:
      'Skip North Carolina for out-of-state registration — $200/yr is over 3x Wyoming’s annual fee.',
  },
  ND: {
    code: 'ND',
    slug: 'north-dakota',
    name: 'North Dakota',
    short: 'North Dakota',
    filing: 135,
    annual: 50,
    minTax: 0,
    foreignQual: 135,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 2,
    reportCadence: 'Annual Report ($50/yr)',
    dueDate: 'November 15 every year',
    latePenalty: '$50 late fee after November 15',
    incomeTax: '0%–2.5% personal income tax',
    sosAgency: 'North Dakota Secretary of State',
    note: '$135 FirstStop filing and $50/yr annual report due November 15.',
    uniqueIntro:
      'North Dakota charges $135 to form an LLC and $50 every November 15 ($335 over 5 years), paired with one of the lowest personal income tax brackets in the US (top rate 2.5%).',
    whoShouldSkip:
      'Skip North Dakota unless you operate in-state — Wyoming offers better privacy and 0% state income tax at similar filing cost.',
  },
  OH: {
    code: 'OH',
    slug: 'ohio',
    name: 'Ohio',
    short: 'Ohio',
    filing: 99,
    annual: 0,
    minTax: 0,
    foreignQual: 99,
    pubFee: 0,
    privacy: 3,
    protection: 4,
    vcFit: 3,
    reportCadence: 'No Annual Report ($0/yr)',
    dueDate: 'No annual report required',
    latePenalty: 'None (no annual report)',
    incomeTax: '0% on first $250k business income deduction',
    sosAgency: 'Ohio Secretary of State',
    note: '$99 one-time filing, $0/yr annual report, and Ohio’s $250k Small Business Income Deduction.',
    uniqueIntro:
      'Ohio is a sleeper powerhouse for domestic founders: $99 one-time filing, $0 annual reports forever, and a state Business Income Deduction shielding the first $250,000 of pass-through LLC profit from Ohio personal income tax.',
    whoShouldSkip:
      'Skip Ohio only if you live outside Ohio and need Wyoming-grade anonymous member privacy.',
  },
  OK: {
    code: 'OK',
    slug: 'oklahoma',
    name: 'Oklahoma',
    short: 'Oklahoma',
    filing: 100,
    annual: 25,
    minTax: 0,
    foreignQual: 300,
    pubFee: 0,
    privacy: 3,
    protection: 3,
    vcFit: 2,
    reportCadence: 'Annual Certificate ($25/yr)',
    dueDate: 'Anniversary date every year',
    latePenalty: 'Not in good standing after 60 days',
    incomeTax: '0.25%–4.75% personal income tax',
    sosAgency: 'Oklahoma Secretary of State',
    note: '$100 domestic filing and $25/yr Annual Certificate ($300 foreign qualification).',
    uniqueIntro:
      'Oklahoma keeps domestic LLC costs lean at $100 upfront and $25/yr ($200 over 5 years), but charges a steep $300 Foreign Qualification fee if you form out-of-state.',
    whoShouldSkip:
      'Skip forming in Wyoming if you live in Oklahoma — foreign qualifying back into OK costs 3x domestic Oklahoma formation.',
  },
  OR: {
    code: 'OR',
    slug: 'oregon',
    name: 'Oregon',
    short: 'Oregon',
    filing: 100,
    annual: 100,
    minTax: 0,
    foreignQual: 275,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 3,
    reportCadence: 'Annual Renewal ($100/yr)',
    dueDate: 'Anniversary date every year',
    latePenalty: 'Administrative dissolution after 45 days',
    incomeTax: '4.75%–9.9% personal (0% sales tax)',
    sosAgency: 'Oregon Secretary of State',
    note: '$100 filing and $100/yr annual renewal ($275 foreign qualification); 0% state sales tax.',
    uniqueIntro:
      'Oregon charges $100 upfront and $100 annually ($500 over 5 years) while penalizing out-of-state LLCs with a $275 Foreign Qualification fee — making domestic formation the clear move for Oregon residents.',
    whoShouldSkip:
      'Skip Oregon if you do not live in Oregon — its 9.9% top personal income tax bracket and $100/yr renewal offer no advantage to non-residents.',
  },
  PA: {
    code: 'PA',
    slug: 'pennsylvania',
    name: 'Pennsylvania',
    short: 'Pennsylvania',
    filing: 125,
    annual: 7,
    minTax: 0,
    foreignQual: 250,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 3,
    reportCadence: 'Annual Report ($7/yr)',
    dueDate: 'September 30 every year (effective 2025)',
    latePenalty: 'Administrative dissolution starting 2027 enforcement',
    incomeTax: '3.07% flat personal income tax',
    sosAgency: 'Pennsylvania Department of State',
    note: 'Replaced decennial reports with a $7/yr Annual Report starting in 2025 ($125 domestic filing, $250 foreign).',
    uniqueIntro:
      'Pennsylvania replaced its old decennial filing with a $7/yr Annual Report due September 30, putting 5-year domestic state costs at just $153 alongside a low 3.07% flat personal income tax.',
    whoShouldSkip:
      'Skip forming in Delaware if you operate in Pennsylvania — foreign registration in PA costs $250 (2x domestic PA formation) plus Delaware’s $400/yr tax.',
  },
  RI: {
    code: 'RI',
    slug: 'rhode-island',
    name: 'Rhode Island',
    short: 'Rhode Island',
    filing: 150,
    annual: 50,
    minTax: 400,
    foreignQual: 150,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 2,
    reportCadence: 'Annual ($50) + $400/yr LLC Tax',
    dueDate: 'Annual report Nov 1 + $400 tax Apr 15',
    latePenalty: '$25 report late fee + Division of Taxation penalties',
    incomeTax: '3.75%–5.99% + $400 min LLC tax',
    sosAgency: 'Rhode Island Department of State',
    note: '$150 formation, $50/yr annual report, plus a mandatory $400/yr Rhode Island minimum LLC tax ($2,350 over 5 years).',
    uniqueIntro:
      'Rhode Island is one of the most expensive hidden-tax states for small LLCs: beyond $150 formation and $50/yr reports, every Rhode Island LLC owes a mandatory $400/yr minimum tax — totaling $2,350 over 5 years.',
    whoShouldSkip:
      'Never register in Rhode Island unless you physically operate in Rhode Island; its $400/yr minimum tax matches Delaware without Delaware’s Court of Chancery.',
  },
  SC: {
    code: 'SC',
    slug: 'south-carolina',
    name: 'South Carolina',
    short: 'South Carolina',
    filing: 110,
    annual: 0,
    minTax: 0,
    foreignQual: 110,
    pubFee: 0,
    privacy: 3,
    protection: 3,
    vcFit: 2,
    reportCadence: 'No Annual Report ($0/yr)',
    dueDate: 'No annual report required for standard LLCs',
    latePenalty: 'None (no annual report)',
    incomeTax: '0%–6.2% (3% active trade/business rate)',
    sosAgency: 'South Carolina Secretary of State',
    note: '$110 one-time filing with $0/yr annual report for non-corporate LLCs.',
    uniqueIntro:
      'South Carolina charges $110 once to file Articles of Organization and $0/yr in annual reports for standard LLCs — holding 5-year domestic statutory fees to exactly $110.',
    whoShouldSkip:
      'Skip South Carolina if you live outside the state and need Wyoming/New Mexico anonymity.',
  },
  SD: {
    code: 'SD',
    slug: 'south-dakota',
    name: 'South Dakota',
    short: 'South Dakota',
    filing: 150,
    annual: 50,
    minTax: 0,
    foreignQual: 750,
    pubFee: 0,
    privacy: 4,
    protection: 5,
    vcFit: 3,
    reportCadence: 'Annual Report ($50/yr)',
    dueDate: '1st day of anniversary month',
    latePenalty: '$50 late fee + dissolution',
    incomeTax: '0% personal & corporate income tax',
    sosAgency: 'South Dakota Secretary of State',
    note: 'Zero state income tax, $150 filing, $50/yr annual report, and elite trust/charging-order asset protection ($750 foreign qual).',
    uniqueIntro:
      'South Dakota pairs 0% state income tax with top-tier trust and charging-order asset protection statutes at $150 upfront and $50/yr ($350 over 5 years) — though foreign qualification costs $750.',
    whoShouldSkip:
      'Skip South Dakota for simple solo LLCs if Wyoming ($100 filing) already meets your needs; South Dakota shines mainly for family-office trust + LLC pairings.',
  },
  TN: {
    code: 'TN',
    slug: 'tennessee',
    name: 'Tennessee',
    short: 'Tennessee',
    filing: 300,
    annual: 300,
    minTax: 100,
    foreignQual: 300,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 3,
    reportCadence: 'Annual ($300/yr min) + $100/yr Franchise Tax',
    dueDate: '1st day of 4th month post-fiscal year',
    latePenalty: 'Administrative dissolution after 60 days',
    incomeTax: '0% personal income tax (6.5% Excise Tax on net LLC profits)',
    sosAgency: 'Tennessee Secretary of State',
    note: '$300 formation ($50/member, $300 min), $300/yr annual report minimum, plus $100/yr minimum franchise tax ($2,000 over 5 years).',
    uniqueIntro:
      'Despite 0% personal wage tax, Tennessee carries one of the steepest LLC compliance loads in the South: $300 minimum formation, $300/yr minimum Annual Report, and $100/yr minimum Franchise Tax ($2,000 over 5 years) plus a 6.5% Excise Tax on net LLC earnings.',
    whoShouldSkip:
      'Skip forming out-of-state if you live in Tennessee — Foreign Qualification still costs $300 upfront, $300/yr, and subjects your business to Tennessee Franchise & Excise Taxes.',
  },
  UT: {
    code: 'UT',
    slug: 'utah',
    name: 'Utah',
    short: 'Utah',
    filing: 54,
    annual: 18,
    minTax: 0,
    foreignQual: 54,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 4,
    reportCadence: 'Annual Renewal ($18/yr)',
    dueDate: 'Anniversary date every year',
    latePenalty: '$10 late fee + expiration',
    incomeTax: '4.55% flat personal income tax',
    sosAgency: 'Utah Division of Corporations',
    note: 'Lean $54 online Certificate and $18/yr Annual Renewal ($126 over 5 years).',
    uniqueIntro:
      'Utah’s digital business portal keeps 5-year domestic LLC fees at $126 ($54 formation + $18/yr renewal) — one of the best ratios of low cost and fast online processing in the West.',
    whoShouldSkip:
      'Skip Utah for non-resident anonymous holding companies: Utah requires public disclosure of at least one governing person.',
  },
  VT: {
    code: 'VT',
    slug: 'vermont',
    name: 'Vermont',
    short: 'Vermont',
    filing: 125,
    annual: 35,
    minTax: 250,
    foreignQual: 125,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 2,
    reportCadence: 'Annual ($35/yr) + $250/yr Entity Tax',
    dueDate: 'Within 3 months of fiscal year end',
    latePenalty: 'Termination if missed + Tax Dept penalties',
    incomeTax: '3.35%–8.75% + $250 min entity tax',
    sosAgency: 'Vermont Secretary of State',
    note: '$125 filing, $35/yr annual report, plus Vermont’s $250/yr minimum business entity tax ($1,515 over 5 years).',
    uniqueIntro:
      'Vermont’s $125 filing and $35/yr report look modest until you add Vermont’s mandatory $250/yr minimum business entity tax, lifting 5-year domestic outlay to $1,515.',
    whoShouldSkip:
      'Skip Vermont unless you physically operate in Vermont — its $250/yr minimum entity tax makes it uncompetitive for out-of-state founders.',
  },
  VA: {
    code: 'VA',
    slug: 'virginia',
    name: 'Virginia',
    short: 'Virginia',
    filing: 100,
    annual: 50,
    minTax: 0,
    foreignQual: 100,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 3,
    reportCadence: 'Annual Registration ($50/yr)',
    dueDate: 'Last day of anniversary month',
    latePenalty: '$25 late fee + automatic cancellation',
    incomeTax: '2%–5.75% personal income tax',
    sosAgency: 'Virginia State Corporation Commission (SCC)',
    note: '$100 SCC filing and $50/yr annual registration fee ($300 over 5 years).',
    uniqueIntro:
      'Virginia’s State Corporation Commission offers instant online LLC approval at $100 upfront and $50/yr ($300 over 5 years), with zero franchise tax for standard pass-through LLCs.',
    whoShouldSkip:
      'Skip forming in Delaware if you operate in Northern Virginia — qualifying back into VA costs $100 + $50/yr on top of Delaware’s $400/yr flat tax.',
  },
  WA: {
    code: 'WA',
    slug: 'washington',
    name: 'Washington',
    short: 'Washington',
    filing: 200,
    annual: 70,
    minTax: 0,
    foreignQual: 200,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 4,
    reportCadence: 'Annual Report ($70/yr)',
    dueDate: 'Last day of anniversary month',
    latePenalty: '$25 late fee + dissolution after 120 days',
    incomeTax: '0% personal income tax (B&O gross receipts tax applies)',
    sosAgency: 'Washington Secretary of State (CCFS)',
    note: '$200 online filing and $70/yr Annual Report; 0% personal income tax (note Washington B&O tax on gross receipts).',
    uniqueIntro:
      'Washington charges $200 online for Certificate of Formation and $70/yr for Annual Reports ($480 over 5 years) with 0% personal wage tax — though Washington businesses must register for B&O gross receipts tax.',
    whoShouldSkip:
      'Skip forming in Wyoming if you live in Seattle or Bellevue — Washington aggressively enforces Foreign Qualification ($200 + $70/yr) and B&O nexus for resident founders.',
  },
  WV: {
    code: 'WV',
    slug: 'west-virginia',
    name: 'West Virginia',
    short: 'West Virginia',
    filing: 100,
    annual: 25,
    minTax: 0,
    foreignQual: 150,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 2,
    reportCadence: 'Annual Report ($25/yr)',
    dueDate: 'July 1 every year',
    latePenalty: '$50 late fee after July 1',
    incomeTax: '2.22%–4.82% personal income tax',
    sosAgency: 'West Virginia Secretary of State',
    note: '$100 formation and $25/yr annual report due July 1 ($200 over 5 years).',
    uniqueIntro:
      'West Virginia holds 5-year domestic LLC statutory fees to $200 ($100 filing + $25/yr due July 1), with streamlined online processing via the WV One Stop portal.',
    whoShouldSkip:
      'Skip West Virginia if you live outside the state — it offers no non-resident privacy or charging-order advantage over Wyoming.',
  },
  WI: {
    code: 'WI',
    slug: 'wisconsin',
    name: 'Wisconsin',
    short: 'Wisconsin',
    filing: 130,
    annual: 25,
    minTax: 0,
    foreignQual: 100,
    pubFee: 0,
    privacy: 2,
    protection: 3,
    vcFit: 2,
    reportCadence: 'Annual Report ($25/yr)',
    dueDate: 'End of anniversary quarter',
    latePenalty: 'Administrative dissolution after delinquency',
    incomeTax: '3.5%–7.65% personal income tax',
    sosAgency: 'Wisconsin Department of Financial Institutions',
    note: '$130 online filing and $25/yr quarterly-anniversary annual report ($230 over 5 years).',
    uniqueIntro:
      'Wisconsin charges $130 online to form an LLC and $25/yr for Annual Reports ($230 over 5 years), with zero franchise tax on standard pass-through LLCs.',
    whoShouldSkip:
      'Skip forming out-of-state if you operate in Wisconsin — domestic formation is already just $230 over 5 years.',
  },
};

export const ALL_US_STATES: StateFeeRecord[] = Object.values(STATES)
  .filter((s) => s.code !== 'INTL')
  .sort((a, b) => a.name.localeCompare(b.name));

export function getStateBySlug(slug: string): StateFeeRecord | undefined {
  return Object.values(STATES).find((s) => s.slug === slug);
}

export function getRevenueSurcharge(code: string, revenue: number): { fee: number; label: string } {
  if (code === 'CA') {
    if (revenue >= 5000000) return { fee: 11790, label: 'CA Gross Receipts Fee ($5M+ tier)' };
    if (revenue >= 1000000) return { fee: 6000, label: 'CA Gross Receipts Fee ($1M–$4.99M tier)' };
    if (revenue >= 500000) return { fee: 2500, label: 'CA Gross Receipts Fee ($500k–$999k tier)' };
    if (revenue >= 250000) return { fee: 900, label: 'CA Gross Receipts Fee ($250k–$499k tier)' };
    return { fee: 0, label: 'CA Gross Receipts Fee ($0 below $250k)' };
  }
  if (code === 'NY') {
    if (revenue >= 1000000) return { fee: 1500, label: 'NY IT-204-LL Filing Fee ($1M+ tier)' };
    if (revenue >= 500000) return { fee: 500, label: 'NY IT-204-LL Filing Fee ($500k–$999k tier)' };
    if (revenue >= 250000) return { fee: 175, label: 'NY IT-204-LL Filing Fee ($250k–$499k tier)' };
    if (revenue >= 100000) return { fee: 50, label: 'NY IT-204-LL Filing Fee ($100k–$249k tier)' };
    return { fee: 25, label: 'NY IT-204-LL Filing Fee (<$100k tier)' };
  }
  return { fee: 0, label: '' };
}

export interface StructureResult {
  formationCode: string;
  homeCode: string;
  fState: StateFeeRecord;
  hState: StateFeeRecord;
  isForeignTrap: boolean;
  years: number;
  renewalYears: number;
  fRequiresRA: boolean;
  fFiling: number;
  fPub: number;
  fAnnualReports: number;
  fMinTax: number;
  fRevTax: number;
  fRevLabel: string;
  fRA: number;
  formationTotal: number;
  hForeignQual: number;
  hPub: number;
  hAnnualReports: number;
  hMinTax: number;
  hRevTax: number;
  hRevLabel: string;
  hRA: number;
  homeForeignTotal: number;
  total: number;
  year1Cash: number;
  annualBurn: number;
  yearly: number[];
}

export function calculateStructure(
  formationCode: string,
  homeCode: string,
  revenue = 150000,
  years = 5,
  useRA = true
): StructureResult {
  const fState = STATES[formationCode] || STATES.WY;
  const hState = STATES[homeCode] || STATES.INTL;
  const isForeignTrap = homeCode !== 'INTL' && formationCode !== homeCode;
  const renewalYears = Math.max(0, years - 1);

  const fFiling = fState.filing;
  const fPub = fState.pubFee || 0;
  const fAnnualReports = fState.annual * renewalYears;
  const fMinTax = fState.minTax * years;
  const fRevObj = getRevenueSurcharge(formationCode, revenue);
  const fRevTax = !isForeignTrap && homeCode !== 'INTL' ? fRevObj.fee * years : 0;
  const fRequiresRA = useRA || isForeignTrap || homeCode === 'INTL';
  const fRA = fRequiresRA ? RA_ANNUAL_FEE * years : 0;
  const formationTotal = fFiling + fPub + fAnnualReports + fMinTax + fRevTax + fRA;

  let hForeignQual = 0;
  let hPub = 0;
  let hAnnualReports = 0;
  let hMinTax = 0;
  let hRevTax = 0;
  let hRevLabel = '';
  let hRA = 0;

  if (isForeignTrap) {
    hForeignQual = hState.foreignQual;
    hPub = hState.pubFee || 0;
    hAnnualReports = hState.annual * renewalYears;
    hMinTax = hState.minTax * years;
    const hRevObj = getRevenueSurcharge(homeCode, revenue);
    hRevTax = hRevObj.fee * years;
    hRevLabel = hRevObj.label;
    hRA = useRA ? RA_ANNUAL_FEE * years : 0;
  }

  const homeForeignTotal = hForeignQual + hPub + hAnnualReports + hMinTax + hRevTax + hRA;
  const total = Math.round(formationTotal + homeForeignTotal);

  const yearly: number[] = [];
  for (let y = 1; y <= 5; y++) {
    let amt = 0;
    if (y === 1) amt += fFiling + fPub;
    else amt += fState.annual;
    amt += fState.minTax;
    if (!isForeignTrap && homeCode !== 'INTL') amt += fRevObj.fee;
    if (fRequiresRA) amt += RA_ANNUAL_FEE;

    if (isForeignTrap) {
      if (y === 1) amt += hForeignQual + hPub;
      else amt += hState.annual;
      amt += hState.minTax;
      amt += getRevenueSurcharge(homeCode, revenue).fee;
      if (useRA) amt += RA_ANNUAL_FEE;
    }
    yearly.push(Math.round(amt));
  }

  return {
    formationCode: fState.code,
    homeCode: hState.code,
    fState,
    hState,
    isForeignTrap,
    years,
    renewalYears,
    fRequiresRA,
    fFiling,
    fPub,
    fAnnualReports,
    fMinTax,
    fRevTax,
    fRevLabel: fRevObj.label,
    fRA,
    formationTotal: Math.round(formationTotal),
    hForeignQual,
    hPub,
    hAnnualReports,
    hMinTax,
    hRevTax,
    hRevLabel,
    hRA,
    homeForeignTotal: Math.round(homeForeignTotal),
    total,
    year1Cash: yearly[0],
    annualBurn: yearly[1],
    yearly,
  };
}

export function fmtUsd(n: number): string {
  const r = Math.round(n);
  return (r < 0 ? '-$' : '$') + Math.abs(r).toLocaleString('en-US');
}

export function rankAll51States(useRA = false, revenue = 100000) {
  return ALL_US_STATES.map((s) => {
    const calc = calculateStructure(s.code, s.code, revenue, 5, useRA);
    return {
      state: s,
      fiveYearTotal: calc.total,
      year1Cash: calc.year1Cash,
      annualBurn: calc.annualBurn,
    };
  }).sort((a, b) => a.fiveYearTotal - b.fiveYearTotal || a.state.filing - b.state.filing);
}

export interface OfficialSource {
  url: string;
  label: string;
  statute: string;
  taxUrl?: string;
  taxLabel?: string;
}

export const OFFICIAL_SOS_SOURCES: Record<string, OfficialSource> = {
  INTL: { url: 'https://www.irs.gov/forms-pubs/about-form-5472', label: 'IRS Form 5472 Official Guidance (irs.gov)', statute: 'IRC §6038A / Treas. Reg. §1.6038A-2 ($25,000 non-filing penalty)' },
  AL: { url: 'https://www.sos.alabama.gov/business-entities', label: 'Alabama Secretary of State (sos.alabama.gov)', statute: 'Ala. Code §10A-5A (LLC Law) & §40-14A (Business Privilege Tax)' },
  AK: { url: 'https://www.commerce.alaska.gov/web/cbpl/Corporations.aspx', label: 'Alaska Division of Corporations (commerce.alaska.gov)', statute: 'AS 10.50 (Alaska Revised LLC Act)' },
  AZ: { url: 'https://www.azcc.gov/corporations', label: 'Arizona Corporation Commission (azcc.gov)', statute: 'A.R.S. Title 29, Ch. 7 (§29-3201 publication exemption in Maricopa/Pima)' },
  AR: { url: 'https://www.sos.arkansas.gov/business-commercial-services-bcs', label: 'Arkansas Secretary of State (sos.arkansas.gov)', statute: 'Ark. Code §4-38 (Uniform LLC Act) & §26-54-104 ($150/yr franchise tax)' },
  CA: { url: 'https://www.sos.ca.gov/business-programs/business-entities', label: 'California Secretary of State (sos.ca.gov)', statute: 'CA Rev. & Tax. Code §23101 (Nexus), §17941 ($800 min tax) & §17942 (Gross Receipts Fee)', taxUrl: 'https://www.ftb.ca.gov/file/business/types/limited-liability-company/index.html', taxLabel: 'California Franchise Tax Board LLC Fee Schedule (ftb.ca.gov)' },
  CO: { url: 'https://www.sos.state.co.us/pubs/business/businessHome.html', label: 'Colorado Secretary of State (sos.state.co.us)', statute: 'C.R.S. Title 7, Art. 80 (Colorado LLC Act)' },
  CT: { url: 'https://portal.ct.gov/sots', label: 'Connecticut Secretary of the State (portal.ct.gov)', statute: 'Conn. Gen. Stat. §34-243 (Connecticut Uniform LLC Act)' },
  DE: { url: 'https://corp.delaware.gov/paytaxes/', label: 'Delaware Division of Corporations (corp.delaware.gov)', statute: 'Delaware HB 400 · 6 Del. C. §18-1107 ($400/yr flat annual LLC tax, due June 1)' },
  DC: { url: 'https://dlcp.dc.gov/service/corporations-division', label: 'DC Department of Licensing & Consumer Protection (dlcp.dc.gov)', statute: 'D.C. Code §29-801 (LLC Act) & §47-1808 (Unincorporated Business Franchise Tax)' },
  FL: { url: 'https://dos.fl.gov/sunbiz/', label: 'Florida Division of Corporations (dos.fl.gov/sunbiz)', statute: 'Fla. Stat. Ch. 605 (§605.0212 Annual Report · $400 late fee after May 1)' },
  GA: { url: 'https://sos.ga.gov/corporations-division', label: 'Georgia Secretary of State (sos.ga.gov)', statute: 'O.C.G.A. Title 14, Ch. 11 (Georgia LLC Act)' },
  HI: { url: 'https://cca.hawaii.gov/breg/', label: 'Hawaii DCCA Business Registration (cca.hawaii.gov)', statute: 'HRS Ch. 428 (Uniform LLC Act) & HRS Ch. 237 (General Excise Tax)' },
  ID: { url: 'https://sos.idaho.gov/business-services/', label: 'Idaho Secretary of State (sos.idaho.gov)', statute: 'Idaho Code Title 30, Ch. 25 (Uniform LLC Act)' },
  IL: { url: 'https://www.ilsos.gov/departments/business_services/home.html', label: 'Illinois Secretary of State (ilsos.gov)', statute: '805 ILCS 180 (Illinois LLC Act) & 35 ILCS 5/201(c) (1.5% Replacement Tax)' },
  IN: { url: 'https://inbiz.in.gov/', label: 'Indiana Secretary of State INBiz (inbiz.in.gov)', statute: 'Ind. Code §23-18 (Indiana Business Flexibility Act)' },
  IA: { url: 'https://sos.iowa.gov/business/', label: 'Iowa Secretary of State (sos.iowa.gov)', statute: 'Iowa Code Ch. 489 (Revised Uniform LLC Act)' },
  KS: { url: 'https://sos.ks.gov/businesses/businesses.html', label: 'Kansas Secretary of State (sos.ks.gov)', statute: 'K.S.A. §17-7662 (Kansas Revised LLC Act · Biennial Information Report)' },
  KY: { url: 'https://www.sos.ky.gov/bus/business-filings/', label: 'Kentucky Secretary of State (sos.ky.gov)', statute: 'KRS Ch. 275 & KRS §141.0401 ($175/yr minimum LLET)' },
  LA: { url: 'https://www.sos.la.gov/BusinessServices/', label: 'Louisiana Secretary of State (sos.la.gov)', statute: 'La. R.S. 12:1301 (Louisiana LLC Law)' },
  ME: { url: 'https://www.maine.gov/sos/cec/corp/', label: 'Maine Secretary of State (maine.gov)', statute: '31 M.R.S. Ch. 21 (Maine LLC Act)' },
  MD: { url: 'https://dat.maryland.gov/businesses/', label: 'Maryland SDAT Business Services (dat.maryland.gov)', statute: 'Md. Code, Corps. & Ass’ns §4A & Tax-Prop. §11-101 ($300/yr SDAT fee)' },
  MA: { url: 'https://www.sec.state.ma.us/cor/', label: 'Massachusetts Corporations Division (sec.state.ma.us)', statute: 'M.G.L. c. 156C (§12 & §63 · $500 filing and $500/yr annual report)' },
  MI: { url: 'https://www.michigan.gov/lara/bureau-list/cscl/corps', label: 'Michigan LARA Corporations Division (michigan.gov)', statute: 'MCL §450.4101 (Michigan LLC Act)' },
  MN: { url: 'https://www.sos.state.mn.us/business-liens/', label: 'Minnesota Secretary of State (sos.state.mn.us)', statute: 'Minn. Stat. Ch. 322C (Minnesota Revised Uniform LLC Act)' },
  MS: { url: 'https://www.sos.ms.gov/business-services', label: 'Mississippi Secretary of State (sos.ms.gov)', statute: 'Miss. Code §79-29 (Revised Mississippi LLC Act)' },
  MO: { url: 'https://www.sos.mo.gov/business/corporations', label: 'Missouri Secretary of State (sos.mo.gov)', statute: 'RSMo Ch. 347 (Missouri LLC Act · $0 annual report)' },
  MT: { url: 'https://sosmt.gov/business/', label: 'Montana Secretary of State (sosmt.gov)', statute: 'Mont. Code §35-8 (Montana LLC Act · $35 filing)' },
  NE: { url: 'https://sos.nebraska.gov/business-services', label: 'Nebraska Secretary of State (sos.nebraska.gov)', statute: 'Neb. Rev. Stat. §21-193 (Mandatory 3-week notice of organization publication)' },
  NV: { url: 'https://www.nvsos.gov/sos/businesses', label: 'Nevada Secretary of State (nvsos.gov)', statute: 'NRS Ch. 86 & NRS §76.100 ($425 initial setup · $350/yr Annual List + Business License)' },
  NH: { url: 'https://www.sos.nh.gov/corporation-division', label: 'New Hampshire Secretary of State (sos.nh.gov)', statute: 'N.H. RSA Ch. 304-C (Revised LLC Act)' },
  NJ: { url: 'https://www.nj.gov/treasury/revenue/', label: 'New Jersey Division of Revenue (nj.gov)', statute: 'N.J.S.A. §42:2C (Revised Uniform LLC Act)' },
  NM: { url: 'https://www.sos.nm.gov/business-services/', label: 'New Mexico Secretary of State (sos.nm.gov)', statute: 'NMSA §53-19 (New Mexico LLC Act · $50 one-time, $0/yr, anonymous)' },
  NY: { url: 'https://dos.ny.gov/corporations', label: 'New York Department of State (dos.ny.gov)', statute: 'NY LLC Law §206 (6-Week Publication) & Tax Law §658(c)(3) (IT-204-LL Fee)', taxUrl: 'https://www.tax.ny.gov/pit/file/llc-filing-fee.htm', taxLabel: 'NY Dept. of Taxation IT-204-LL Schedule (tax.ny.gov)' },
  NC: { url: 'https://www.sosnc.gov/divisions/business_registration', label: 'North Carolina Secretary of State (sosnc.gov)', statute: 'N.C.G.S. Ch. 57D (§57D-2-24 · $200/yr annual report)' },
  ND: { url: 'https://www.sos.nd.gov/business', label: 'North Dakota Secretary of State (sos.nd.gov)', statute: 'N.D.C.C. Ch. 10-32.1 (Uniform LLC Act)' },
  OH: { url: 'https://www.ohiosos.gov/businesses/', label: 'Ohio Secretary of State (ohiosos.gov)', statute: 'Ohio Rev. Code Ch. 1706 (Ohio Revised LLC Act · $0 annual report)' },
  OK: { url: 'https://www.sos.ok.gov/business/', label: 'Oklahoma Secretary of State (sos.ok.gov)', statute: '18 O.S. §2000 (Oklahoma LLC Act · $300 foreign qualification)' },
  OR: { url: 'https://sos.oregon.gov/business/', label: 'Oregon Secretary of State (sos.oregon.gov)', statute: 'ORS Ch. 63 (Oregon LLC Act)' },
  PA: { url: 'https://www.pa.gov/agencies/dos/programs/business', label: 'Pennsylvania Department of State (pa.gov)', statute: '15 Pa.C.S. §146 (Act 122 · $7/yr Annual Report effective 2025)' },
  RI: { url: 'https://www.sos.ri.gov/divisions/business-services', label: 'Rhode Island Department of State (sos.ri.gov)', statute: 'R.I. Gen. Laws §7-16 & §44-11-2 ($400/yr minimum LLC tax)' },
  SC: { url: 'https://sos.sc.gov/services-and-filings/business-entities', label: 'South Carolina Secretary of State (sos.sc.gov)', statute: 'S.C. Code §33-44 (Uniform LLC Act · $0 annual report)' },
  SD: { url: 'https://sdsos.gov/business-services/', label: 'South Dakota Secretary of State (sdsos.gov)', statute: 'SDCL Ch. 47-34A (Uniform LLC Act · $750 foreign qualification)' },
  TN: { url: 'https://sos.tn.gov/businesses', label: 'Tennessee Secretary of State (sos.tn.gov)', statute: 'Tenn. Code §48-249 & §67-4-2100 ($300/yr report min + Franchise/Excise Tax)' },
  TX: { url: 'https://www.sos.state.tx.us/corp/', label: 'Texas Secretary of State (sos.state.tx.us)', statute: 'Tex. Bus. Orgs. Code §4.151 ($300 domestic / $750 foreign) & Tax Code §171 ($2.47M threshold)', taxUrl: 'https://comptroller.texas.gov/taxes/franchise/', taxLabel: 'Texas Comptroller Franchise Tax Thresholds (comptroller.texas.gov)' },
  UT: { url: 'https://corporations.utah.gov/', label: 'Utah Division of Corporations (corporations.utah.gov)', statute: 'Utah Code §48-3a (Revised Uniform LLC Act)' },
  VT: { url: 'https://sos.vermont.gov/corporations/', label: 'Vermont Secretary of State (sos.vermont.gov)', statute: '11 V.S.A. Ch. 25 & 32 V.S.A. §5921 ($250/yr minimum entity tax)' },
  VA: { url: 'https://www.scc.virginia.gov/businesses/', label: 'Virginia State Corporation Commission (scc.virginia.gov)', statute: 'Va. Code §13.1-1000 (Virginia LLC Act)' },
  WA: { url: 'https://www.sos.wa.gov/corporations-charities', label: 'Washington Secretary of State (sos.wa.gov)', statute: 'RCW Ch. 25.15 (Washington LLC Act) & RCW 82.04 (B&O Gross Receipts Tax)' },
  WV: { url: 'https://sos.wv.gov/business/', label: 'West Virginia Secretary of State (sos.wv.gov)', statute: 'W. Va. Code §31B (Uniform LLC Act)' },
  WI: { url: 'https://dfi.wi.gov/Pages/BusinessServices/BusinessEntities/Home.aspx', label: 'Wisconsin Dept. of Financial Institutions (dfi.wi.gov)', statute: 'Wis. Stat. Ch. 183 (Uniform LLC Law)' },
  WY: { url: 'https://wyobiz.wyo.gov/Business/Default.aspx', label: 'Wyoming Secretary of State (wyobiz.wyo.gov)', statute: 'W.S. §17-29-209 ($60/yr license tax min) & §17-29-503 (Single-member charging order)' },
};

export function getOfficialSource(code: string): OfficialSource {
  return OFFICIAL_SOS_SOURCES[code] || OFFICIAL_SOS_SOURCES.WY;
}
