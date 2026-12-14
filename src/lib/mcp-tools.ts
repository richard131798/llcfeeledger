import type { McpToolDef } from '../../functions/api/_mcp';
import { SITE } from '../config/site';
import {
  ALL_US_STATES,
  DATA_AUDIT_DATE,
  RA_ANNUAL_FEE,
  STATES,
  calculateStructure,
  fmtUsd,
  type StateFeeRecord,
} from '../data/states';

/**
 * Per-site read-only MCP tools exposed via:
 *   - POST /mcp (Streamable HTTP JSON-RPC 2.0)
 *   - GET  /mcp/server-card (SEP-2127 Server Card)
 *   - GET  /.well-known/ai-catalog.json (ARD 1.0)
 *   - Browser WebMCP (document.modelContext / navigator.modelContext)
 */
export const SITE_MCP_QUERIES: string[] = [
  'Calculate the true 5-year cost of forming a Wyoming or Delaware LLC if I live in California or Texas',
  'Compare Wyoming vs Delaware LLC 5-year statutory fees after Delaware HB 400 ($400/yr)',
  'Rank the cheapest US states to form and maintain an anonymous LLC over 5 years',
];

function resolveState(input: unknown, fallbackCode: string): StateFeeRecord {
  const raw = String(input ?? '').trim();
  if (!raw) return STATES[fallbackCode] || STATES.WY;

  const upper = raw.toUpperCase();
  if (STATES[upper]) return STATES[upper];

  if (/^(INTL|NON-?US|INTERNATIONAL|FOREIGN|OUTSIDE[\s_-]*US)$/i.test(raw)) {
    return STATES.INTL;
  }

  const norm = raw
    .toLowerCase()
    .replace(/\./g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  if (norm === 'dc' || norm === 'washington-dc' || norm === 'district-of-columbia') {
    return STATES.DC;
  }

  const matched = Object.values(STATES).find(
    (s) =>
      s.slug === norm ||
      s.name.toLowerCase() === raw.toLowerCase() ||
      s.short.toLowerCase() === raw.toLowerCase()
  );
  return matched || STATES[fallbackCode] || STATES.WY;
}

function clampNumber(val: unknown, fallback: number, min: number, max: number): number {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function stateUrl(s: StateFeeRecord): string {
  return s.code === 'INTL' ? `${SITE.url}/#vault` : `${SITE.url}/state/${s.slug}/`;
}

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'calculate_llc_5yr_cost',
    title: 'Calculate US LLC 5-Year True Cost & Foreign Qualification Trap',
    description:
      'Compute exact multi-year US LLC statutory filing fees, annual reports, minimum franchise taxes (e.g. Delaware HB 400 $400/yr, California $800/yr + Gross Receipts Fee), NY/AZ/NE publication costs, Registered Agent fees, and Foreign Qualification Trap savings delta across all 50 US states + D.C. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        formation_state: {
          type: 'string',
          description: '2-letter US state code or full name where the LLC is formed (e.g., "WY", "DE", "NM", "TX").',
        },
        home_state: {
          type: 'string',
          description:
            '2-letter US state code where the founder lives/operates, or "INTL" for a non-US founder with no US nexus. Defaults to formation_state (domestic filing).',
        },
        annual_revenue: {
          type: 'number',
          description: 'Projected annual gross LLC revenue in USD (affects CA Gross Receipts Fee & NY IT-204-LL tiers). Default 150000.',
        },
        years: {
          type: 'integer',
          description: 'Projection horizon in years (1 to 10). Default 5.',
        },
        use_registered_agent: {
          type: 'boolean',
          description: `Include commercial Registered Agent fee ($${RA_ANNUAL_FEE}/yr). Default true. Note: out-of-state and INTL formations always require a Registered Agent in the formation state.`,
        },
      },
      required: ['formation_state'],
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const fState = resolveState(args.formation_state, 'WY');
      const formationCode = fState.code === 'INTL' ? 'WY' : fState.code;
      const hState = args.home_state ? resolveState(args.home_state, formationCode) : STATES[formationCode];
      const annualRevenue = clampNumber(args.annual_revenue, 150000, 0, 100_000_000);
      const years = Math.round(clampNumber(args.years, 5, 1, 10));
      const useRA = args.use_registered_agent !== false;

      const res = calculateStructure(formationCode, hState.code, annualRevenue, years, useRA);
      const domesticBaseline = res.isForeignTrap
        ? calculateStructure(hState.code, hState.code, annualRevenue, years, useRA)
        : null;
      const foreignTrapExtraUsd = domesticBaseline ? res.total - domesticBaseline.total : 0;

      return {
        dataAuditDate: DATA_AUDIT_DATE,
        inputs: {
          formationState: `${res.fState.name} (${res.fState.code})`,
          homeState: `${res.hState.name} (${res.hState.code})`,
          annualRevenueUsd: annualRevenue,
          years,
          useRegisteredAgent: useRA,
          registeredAgentRateUsdPerYear: RA_ANNUAL_FEE,
        },
        summary: {
          totalCostUsd: res.total,
          totalCostFormatted: fmtUsd(res.total),
          year1CashUsd: res.year1Cash,
          ongoingAnnualBurnUsd: res.annualBurn,
          foreignQualificationTrapTriggered: res.isForeignTrap,
          domesticHomeBaselineUsd: domesticBaseline ? domesticBaseline.total : res.total,
          foreignTrapSavingsByFormingAtHomeUsd: foreignTrapExtraUsd,
          verdict: res.isForeignTrap
            ? `Foreign Qualification Trap triggered: forming in ${res.fState.name} while operating in ${res.hState.name} costs ${fmtUsd(res.total)} over ${years} years vs ${fmtUsd(domesticBaseline!.total)} forming directly in ${res.hState.name} (${foreignTrapExtraUsd >= 0 ? `burns ${fmtUsd(foreignTrapExtraUsd)} extra` : `saves ${fmtUsd(-foreignTrapExtraUsd)}`}).`
            : hState.code === 'INTL'
              ? `Clean single-state non-US formation in ${res.fState.name}: ${fmtUsd(res.total)} total over ${years} years (${fmtUsd(res.year1Cash)} Year 1, ${fmtUsd(res.annualBurn)}/yr ongoing) with zero dual-state qualification.`
              : `Clean domestic formation in ${res.fState.name}: ${fmtUsd(res.total)} total over ${years} years (${fmtUsd(res.year1Cash)} Year 1, ${fmtUsd(res.annualBurn)}/yr ongoing) with zero Foreign Qualification duplication.`,
        },
        formationStateBreakdown: {
          state: res.fState.name,
          code: res.fState.code,
          filingFeeUsd: res.fFiling,
          publicationFeeUsd: res.fPub,
          annualReportsTotalUsd: res.fAnnualReports,
          minimumFranchiseTaxTotalUsd: res.fMinTax,
          revenueSurchargeTotalUsd: res.fRevTax,
          revenueSurchargeLabel: res.fRevLabel || null,
          registeredAgentTotalUsd: res.fRA,
          subtotalUsd: res.formationTotal,
          reportCadence: res.fState.reportCadence,
          dueDate: res.fState.dueDate,
          latePenalty: res.fState.latePenalty,
        },
        homeStateForeignBreakdown: res.isForeignTrap
          ? {
              state: res.hState.name,
              code: res.hState.code,
              foreignQualificationFeeUsd: res.hForeignQual,
              publicationFeeUsd: res.hPub,
              annualReportsTotalUsd: res.hAnnualReports,
              minimumFranchiseTaxTotalUsd: res.hMinTax,
              revenueSurchargeTotalUsd: res.hRevTax,
              revenueSurchargeLabel: res.hRevLabel || null,
              registeredAgentTotalUsd: res.hRA,
              subtotalUsd: res.homeForeignTotal,
            }
          : null,
        yearlyCashflowFirst5YearsUsd: res.yearly,
        whoShouldSkip: res.fState.whoShouldSkip,
        links: {
          formationStateLedger: stateUrl(res.fState),
          homeStateLedger: hState.code !== 'INTL' ? stateUrl(res.hState) : null,
          interactiveVault: `${SITE.url}/#vault`,
          allStatesTable: `${SITE.url}/states/`,
        },
      };
    },
  },
  {
    name: 'compare_llc_states',
    title: 'Compare Two US LLC States Side-by-Side (5-Year Math)',
    description:
      'Compare 5-year LLC formation fees, recurring annual reports, minimum taxes, Registered Agent costs, privacy, charging-order protection, and VC fit between any two US states for a given founder residence and annual revenue. Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        state_a: {
          type: 'string',
          description: 'First US state code or name (e.g., "WY" or "Wyoming").',
        },
        state_b: {
          type: 'string',
          description: 'Second US state code or name (e.g., "DE" or "Delaware").',
        },
        home_state: {
          type: 'string',
          description:
            'Founder home/operating state code or "INTL" for non-US founder. Defaults to "INTL" for neutral cross-state comparison.',
        },
        annual_revenue: {
          type: 'number',
          description: 'Projected annual gross LLC revenue in USD. Default 150000.',
        },
      },
      required: ['state_a', 'state_b'],
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const aRaw = resolveState(args.state_a, 'WY');
      const bRaw = resolveState(args.state_b, 'DE');
      const stateA = aRaw.code === 'INTL' ? STATES.WY : aRaw;
      const stateB = bRaw.code === 'INTL' ? STATES.DE : bRaw;
      const hState = args.home_state ? resolveState(args.home_state, 'INTL') : STATES.INTL;
      const annualRevenue = clampNumber(args.annual_revenue, 150000, 0, 100_000_000);

      const calcA = calculateStructure(stateA.code, hState.code, annualRevenue, 5, true);
      const calcB = calculateStructure(stateB.code, hState.code, annualRevenue, 5, true);
      const statA = calculateStructure(stateA.code, stateA.code, annualRevenue, 5, false);
      const statB = calculateStructure(stateB.code, stateB.code, annualRevenue, 5, false);

      const costWinner = calcA.total <= calcB.total ? calcA : calcB;
      const costLoser = calcA.total <= calcB.total ? calcB : calcA;
      const savingsUsd = costLoser.total - costWinner.total;

      return {
        dataAuditDate: DATA_AUDIT_DATE,
        context: {
          homeState: `${hState.name} (${hState.code})`,
          annualRevenueUsd: annualRevenue,
          horizonYears: 5,
          registeredAgentRateUsdPerYear: RA_ANNUAL_FEE,
        },
        stateA: {
          code: stateA.code,
          name: stateA.name,
          fiveYearTotalWithRaUsd: calcA.total,
          fiveYearStatutoryDomesticOnlyUsd: statA.total,
          year1CashUsd: calcA.year1Cash,
          ongoingAnnualBurnUsd: calcA.annualBurn,
          filingFeeUsd: stateA.filing,
          annualReportUsd: stateA.annual,
          minimumAnnualTaxUsd: stateA.minTax,
          foreignQualFeeUsd: stateA.foreignQual,
          publicationFeeUsd: stateA.pubFee,
          foreignTrapTriggered: calcA.isForeignTrap,
          scores: { privacy: stateA.privacy, protection: stateA.protection, vcFit: stateA.vcFit },
          reportCadence: stateA.reportCadence,
          note: stateA.note,
          whoShouldSkip: stateA.whoShouldSkip,
          url: stateUrl(stateA),
        },
        stateB: {
          code: stateB.code,
          name: stateB.name,
          fiveYearTotalWithRaUsd: calcB.total,
          fiveYearStatutoryDomesticOnlyUsd: statB.total,
          year1CashUsd: calcB.year1Cash,
          ongoingAnnualBurnUsd: calcB.annualBurn,
          filingFeeUsd: stateB.filing,
          annualReportUsd: stateB.annual,
          minimumAnnualTaxUsd: stateB.minTax,
          foreignQualFeeUsd: stateB.foreignQual,
          publicationFeeUsd: stateB.pubFee,
          foreignTrapTriggered: calcB.isForeignTrap,
          scores: { privacy: stateB.privacy, protection: stateB.protection, vcFit: stateB.vcFit },
          reportCadence: stateB.reportCadence,
          note: stateB.note,
          whoShouldSkip: stateB.whoShouldSkip,
          url: stateUrl(stateB),
        },
        verdict: {
          cheaperStateCode: costWinner.fState.code,
          cheaperStateName: costWinner.fState.name,
          fiveYearSavingsUsd: savingsUsd,
          summary:
            savingsUsd === 0
              ? `${stateA.name} and ${stateB.name} tie at ${fmtUsd(calcA.total)} over 5 years for a ${hState.short} founder.`
              : `${costWinner.fState.name} beats ${costLoser.fState.name} by ${fmtUsd(savingsUsd)} over 5 years (${fmtUsd(costWinner.total)} vs ${fmtUsd(costLoser.total)}) for a ${hState.short} founder at ${fmtUsd(annualRevenue)} annual revenue.`,
        },
        links: {
          stateALedger: stateUrl(stateA),
          stateBLedger: stateUrl(stateB),
          compareHub: `${SITE.url}/compare/`,
          interactiveVault: `${SITE.url}/#vault`,
        },
      };
    },
  },
  {
    name: 'rank_cheapest_llc_states',
    title: 'Rank Cheapest US States to Form & Maintain an LLC (5-Year Total)',
    description:
      'Return a ranked 5-year LLC statutory cost table across all 50 US states + D.C. from lowest to highest 5-year maintenance cost, with optional filter for anonymous/high-privacy states (privacy >= 4). Read-only.',
    inputSchema: {
      type: 'object',
      properties: {
        limit: {
          type: 'integer',
          description: 'Maximum number of states to return (1 to 51). Default 10.',
        },
        require_anonymous: {
          type: 'boolean',
          description: 'If true, filter strictly to anonymous / high-privacy LLC states (privacy score >= 4: NM, WY, SD, NV, DE). Default false.',
        },
        use_registered_agent: {
          type: 'boolean',
          description: `If true, include $${RA_ANNUAL_FEE}/yr commercial Registered Agent cost ($${RA_ANNUAL_FEE * 5} over 5 years). Default false (pure state statutory fees).`,
        },
      },
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: (args) => {
      const limit = Math.round(clampNumber(args.limit, 10, 1, ALL_US_STATES.length));
      const requireAnonymous = args.require_anonymous === true;
      const useRA = args.use_registered_agent === true;

      const pool = requireAnonymous
        ? ALL_US_STATES.filter((s) => s.privacy >= 4)
        : ALL_US_STATES;

      const ranked = pool
        .map((s) => {
          const calc = calculateStructure(s.code, s.code, 100000, 5, useRA);
          return {
            code: s.code,
            name: s.name,
            filingFeeUsd: s.filing,
            annualReportUsd: s.annual,
            minimumAnnualTaxUsd: s.minTax,
            publicationFeeUsd: s.pubFee,
            fiveYearTotalUsd: calc.total,
            fiveYearTotalFormatted: fmtUsd(calc.total),
            year1CashUsd: calc.year1Cash,
            ongoingAnnualBurnUsd: calc.annualBurn,
            privacyScore: s.privacy,
            protectionScore: s.protection,
            vcFitScore: s.vcFit,
            reportCadence: s.reportCadence,
            incomeTax: s.incomeTax,
            url: stateUrl(s),
          };
        })
        .sort(
          (a, b) =>
            a.fiveYearTotalUsd - b.fiveYearTotalUsd ||
            a.filingFeeUsd - b.filingFeeUsd ||
            a.name.localeCompare(b.name)
        );

      return {
        dataAuditDate: DATA_AUDIT_DATE,
        filters: {
          limit,
          requireAnonymous,
          useRegisteredAgent: useRA,
          registeredAgentRateUsdPerYear: useRA ? RA_ANNUAL_FEE : 0,
          matchedStateCount: ranked.length,
        },
        rankings: ranked.slice(0, limit).map((row, idx) => ({ rank: idx + 1, ...row })),
        links: {
          allStatesDirectory: `${SITE.url}/states/`,
          interactiveVault: `${SITE.url}/#vault`,
          compareHub: `${SITE.url}/compare/`,
        },
      };
    },
  },
];
