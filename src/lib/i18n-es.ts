import { SITE } from '../config/site';
import {
  STATES,
  RA_ANNUAL_FEE,
  calculateStructure,
  fmtUsd,
  type StateFeeRecord,
} from '../data/states';

export interface HreflangLink {
  lang: 'en' | 'es' | 'x-default';
  href: string;
}

function normalizeSlashPath(path: string): string {
  const clean = String(path || '/').trim();
  if (!clean || clean === '/') return '/';
  const withLeading = clean.startsWith('/') ? clean : `/${clean}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

/**
 * Build strict bidirectional hreflang annotations matching canonical URLs with trailing slash.
 * x-default always points to the canonical English route.
 */
export function buildHreflang(enPath: string, esPath: string): HreflangLink[] {
  const enHref = `${SITE.url}${normalizeSlashPath(enPath)}`;
  const esHref = `${SITE.url}${normalizeSlashPath(esPath)}`;
  return [
    { lang: 'en', href: enHref },
    { lang: 'es', href: esHref },
    { lang: 'x-default', href: enHref },
  ];
}

/** Standard Spanish state & jurisdiction names (natural US Hispanic / LatAm / Spain usage) */
export const ES_STATE_NAMES: Record<string, string> = {
  INTL: 'No residente (Latinoamérica / España / Internacional)',
  AL: 'Alabama',
  AK: 'Alaska',
  AZ: 'Arizona',
  AR: 'Arkansas',
  CA: 'California',
  CO: 'Colorado',
  CT: 'Connecticut',
  DE: 'Delaware',
  DC: 'Distrito de Columbia',
  FL: 'Florida',
  GA: 'Georgia',
  HI: 'Hawái',
  ID: 'Idaho',
  IL: 'Illinois',
  IN: 'Indiana',
  IA: 'Iowa',
  KS: 'Kansas',
  KY: 'Kentucky',
  LA: 'Luisiana',
  ME: 'Maine',
  MD: 'Maryland',
  MA: 'Massachusetts',
  MI: 'Míchigan',
  MN: 'Minnesota',
  MS: 'Misisipi',
  MO: 'Misuri',
  MT: 'Montana',
  NE: 'Nebraska',
  NV: 'Nevada',
  NH: 'Nuevo Hampshire',
  NJ: 'Nueva Jersey',
  NM: 'Nuevo México',
  NY: 'Nueva York',
  NC: 'Carolina del Norte',
  ND: 'Dakota del Norte',
  OH: 'Ohio',
  OK: 'Oklahoma',
  OR: 'Oregón',
  PA: 'Pensilvania',
  RI: 'Rhode Island',
  SC: 'Carolina del Sur',
  SD: 'Dakota del Sur',
  TN: 'Tennessee',
  TX: 'Texas',
  UT: 'Utah',
  VT: 'Vermont',
  VA: 'Virginia',
  WA: 'Washington',
  WV: 'Virginia Occidental',
  WI: 'Wisconsin',
  WY: 'Wyoming',
};

export const ES_STATE_SHORT: Record<string, string> = {
  INTL: 'No residente',
  DC: 'D.C.',
  NC: 'Carolina del Norte',
  SC: 'Carolina del Sur',
  ND: 'Dakota del Norte',
  SD: 'Dakota del Sur',
  WV: 'Virginia Occ.',
  NH: 'Nuevo Hampshire',
  NJ: 'Nueva Jersey',
  NM: 'Nuevo México',
  NY: 'Nueva York',
  PA: 'Pensilvania',
};

export function getEsStateName(code: string): string {
  return ES_STATE_NAMES[code] || STATES[code]?.name || code;
}

export function getEsStateShort(code: string): string {
  return ES_STATE_SHORT[code] || ES_STATE_NAMES[code] || STATES[code]?.short || code;
}

export function fmtUsdEs(n: number): string {
  return fmtUsd(n);
}

/** Concise Spanish cadence summary derived from each state's statutory rules */
export function getEsCadence(s: StateFeeRecord): string {
  if (s.code === 'DE') return 'Impuesto anual fijo ($400/año, sin informe)';
  if (s.code === 'WY') return 'Impuesto anual de licencia ($60/año mín.)';
  if (s.code === 'CA') return 'Informe bienal ($20/2 años) + FTB $800/año';
  if (s.code === 'NY') return 'Informe bienal ($9/2 años) + tarifa IT-204-LL';
  if (s.code === 'TX') return 'Informe PIR anual ($0 bajo $2.47M ingresos)';
  if (s.code === 'FL') return 'Informe anual Sunbiz ($138.75/año)';
  if (s.code === 'NV') return 'Lista anual ($150) + Licencia ($200/año)';
  if (s.code === 'NM') return 'Sin informe anual ($0/año)';
  if (s.code === 'DC') return 'Informe bienal ($300/2 años) + $250/año mín.';
  if (s.code === 'KY') return 'Informe anual ($15) + LLET $175/año mín.';
  if (s.code === 'RI') return 'Informe anual ($50) + impuesto LLC $400/año';
  if (s.code === 'VT') return 'Informe anual ($35) + impuesto entidad $250/año';
  if (s.code === 'TN') return 'Informe anual ($300 mín.) + franquicia $100/año';
  if (s.code === 'AR') return 'Impuesto anual de franquicia ($150/año)';
  if (s.code === 'AL') return 'Impuesto anual de privilegio comercial ($100 base)';
  if (s.annual === 0 && s.minTax === 0) {
    if (s.reportCadence.toLowerCase().includes('no annual')) {
      return 'Sin informe anual ($0/año)';
    }
    return 'Informe anual obligatorio ($0/año)';
  }
  if (s.reportCadence.toLowerCase().includes('biennial')) {
    return `Informe bienal (${fmtUsd(s.annual * 2)} cada 2 años · ${fmtUsd(s.annual)}/año)`;
  }
  if (s.minTax > 0) {
    return `Informe anual (${fmtUsd(s.annual)}/año) + impuesto mín. ${fmtUsd(s.minTax)}/año`;
  }
  return `Informe anual (${fmtUsd(s.annual)}/año)`;
}

/** Spanish due-date summary */
export function getEsDueDate(s: StateFeeRecord): string {
  const custom: Record<string, string> = {
    DE: '1 de junio de cada año (año fiscal anterior)',
    WY: 'Primer día del mes de aniversario de constitución',
    TX: '15 de mayo cada año (Public Information Report)',
    FL: '1 de mayo de cada año (sin prórroga)',
    CA: 'Formulario FTB 3522: día 15 del 4.º mes fiscal',
    NY: 'IT-204-LL el 15 de marzo; publicación obligatoria en 120 días',
    NV: 'Último día del mes de aniversario',
    NM: 'No requiere informe anual',
    AZ: 'No requiere informe anual',
    MO: 'No requiere informe anual',
    OH: 'No requiere informe anual',
    SC: 'No requiere informe anual para LLC estándar',
    PA: '30 de septiembre cada año (vigente desde 2025)',
    DC: '1 de abril (ciclo bienal) + Formulario D-30 el 15 de abril',
    MA: 'Fecha de aniversario cada año',
    MD: '15 de abril cada año',
    NJ: 'Último día del mes de aniversario',
    IL: 'Antes del 1.º del mes de aniversario',
    GA: '1 de abril cada año',
    NC: '15 de abril cada año',
    WA: 'Último día del mes de aniversario',
    VA: 'Último día del mes de aniversario',
    CO: 'Ventana del mes de aniversario cada año',
    KY: 'Informe el 30 de junio + impuesto LLET el 15 de abril',
    RI: 'Informe el 1 de noviembre + impuesto de $400 el 15 de abril',
    TN: 'Día 1 del 4.º mes tras el cierre fiscal',
  };
  if (custom[s.code]) return custom[s.code];
  const raw = s.dueDate;
  if (/no annual/i.test(raw)) return 'No requiere informe anual';
  if (/anniversary month/i.test(raw)) return 'Mes de aniversario de la LLC';
  if (/anniversary date/i.test(raw)) return 'Fecha de aniversario cada año';
  if (/anniversary quarter/i.test(raw)) return 'Cierre del trimestre de aniversario';
  if (/april 15/i.test(raw)) return '15 de abril cada año';
  if (/april 1/i.test(raw)) return '1 de abril (según ciclo vigente)';
  if (/may 1/i.test(raw)) return '1 de mayo cada año';
  if (/june 1/i.test(raw)) return '1 de junio cada año';
  if (/july 1/i.test(raw)) return '1 de julio cada año';
  if (/march 31/i.test(raw)) return '31 de marzo cada año';
  if (/february 15/i.test(raw)) return '15 de febrero cada año';
  if (/november 15/i.test(raw)) return '15 de noviembre cada año';
  if (/december 31/i.test(raw)) return '31 de diciembre cada año';
  if (/january 2/i.test(raw)) return '2 de enero cada 2 años';
  return raw;
}

/** Spanish income tax summary */
export function getEsIncomeTax(s: StateFeeRecord): string {
  const custom: Record<string, string> = {
    WY: '0% impuesto estatal sobre la renta',
    DE: '0% sobre ingresos de LLC generados fuera de Delaware',
    TX: '0% impuesto estatal sobre la renta personal',
    FL: '0% impuesto estatal sobre la renta personal',
    NV: '0% impuesto estatal sobre la renta personal y corporativa',
    SD: '0% impuesto estatal sobre la renta personal y corporativa',
    AK: '0% impuesto estatal sobre la renta personal',
    WA: '0% impuesto personal (aplica impuesto B&O sobre ingresos brutos)',
    TN: '0% renta personal (6.5% Excise Tax sobre utilidad neta de LLC)',
    NH: '0% renta personal (aplica BPT/BET sobre utilidades comerciales)',
    CA: 'Hasta 13.3% renta personal + tarifa sobre ingresos brutos ($250k+)',
    NY: '4%–10.9% estatal (+ hasta 3.876% en la ciudad de Nueva York)',
    NM: '1.7%–5.9% solo sobre ingresos generados dentro de Nuevo México',
    OH: '0% sobre los primeros $250,000 de utilidad comercial (deducción estatal)',
    IL: '4.95% renta personal + 1.5% Replacement Tax sobre LLC',
    DC: '4%–10.75% + 8.25% impuesto de franquicia para negocios no incorporados',
    PA: '3.07% tasa fija estatal sobre renta personal',
    CO: '4.4% tasa fija estatal sobre renta personal',
    AZ: '2.5% tasa fija estatal sobre renta personal',
    GA: '5.39% tasa fija estatal sobre renta personal',
    NC: '4.25% tasa fija estatal sobre renta personal',
    NJ: '1.4%–10.75% impuesto estatal sobre renta personal',
    MA: '5% tasa fija (+ 4% recargo sobre ingresos superiores a $1M)',
  };
  if (custom[s.code]) return custom[s.code];
  return s.incomeTax
    .replace(/personal income tax/gi, 'impuesto estatal sobre renta personal')
    .replace(/flat personal/gi, 'tasa fija estatal')
    .replace(/Up to/gi, 'Hasta')
    .replace(/state \+ county tax/gi, 'estatal + impuesto de condado')
    .replace(/General Excise Tax/gi, 'impuesto general al consumo (GET)');
}

/** Spanish late penalty summary */
export function getEsLatePenalty(s: StateFeeRecord): string {
  const custom: Record<string, string> = {
    DE: 'Multa fija de $200 USD + 1.5% de interés mensual',
    WY: 'Disolución administrativa tras 60 días de mora',
    TX: 'Multa de $50 USD por presentación tardía + riesgo de revocación',
    FL: 'Multa estatutaria estricta de $400 USD a partir del 2 de mayo (no negociable)',
    CA: 'Multa FTB de 5% + 0.5%/mes + suspensión administrativa de la LLC',
    NY: 'Suspensión de autoridad para operar si no se cumple la publicación',
    NV: 'Multa total de $175 USD ($75 lista + $100 licencia)',
    NM: 'Ninguna (no exige informe anual)',
    AZ: 'Ninguna (no exige informe anual)',
    MO: 'Ninguna (no exige informe anual)',
    OH: 'Ninguna (no exige informe anual)',
    SC: 'Ninguna (no exige informe anual)',
  };
  if (custom[s.code]) return custom[s.code];
  if (/none/i.test(s.latePenalty)) return 'Ninguna (no requiere informe anual)';
  if (/administrative dissolution/i.test(s.latePenalty)) {
    return `Riesgo de disolución administrativa por mora (${s.latePenalty})`;
  }
  return s.latePenalty
    .replace(/late fee/gi, 'multa por mora')
    .replace(/late penalty/gi, 'recargo por mora')
    .replace(/dissolution/gi, 'disolución administrativa')
    .replace(/forfeiture/gi, 'revocación');
}

/** Authoritative Spanish state analytical intro built strictly from SSOT numbers */
export function getEsStateIntro(s: StateFeeRecord): string {
  const esName = getEsStateName(s.code);
  const dom = calculateStructure(s.code, s.code, 150000, 5, false);
  const intl = calculateStructure(s.code, 'INTL', 150000, 5, true);
  const wyDom = calculateStructure('WY', 'WY', 150000, 5, false);

  const custom: Record<string, string> = {
    WY: `Wyoming combina un registro en línea de ${fmtUsd(s.filing)} USD con un impuesto anual mínimo de ${fmtUsd(s.annual)} USD (sobre hasta $300,000 en activos ubicados en el estado), manteniendo el gasto estatal en 5 años en apenas ${fmtUsd(dom.total)} USD — ${fmtUsd(calculateStructure('DE', 'DE', 150000, 5, false).total - dom.total)} USD menos que Delaware. Para fundadores de Latinoamérica o España sin oficina física en EE. UU., el costo total en 5 años con Agente Registrado ($${RA_ANNUAL_FEE}/año) es de ${fmtUsd(intl.total)} USD, con anonimato 5/5 y protección estatutaria de charging order para LLC de un solo miembro.`,
    DE: `Tras la reforma House Bill 400, toda LLC en Delaware paga un impuesto anual fijo de ${fmtUsd(s.minTax)} USD cada 1 de junio — gane $0 o $10M — lo que eleva el costo estatal a ${fmtUsd(dom.total)} USD en 5 años (${fmtUsd(intl.total)} USD incluyendo Agente Registrado a $${RA_ANNUAL_FEE}/año). Aunque la Court of Chancery sigue siendo el estándar para empresas que levantan capital de riesgo (como C-Corp), para fundadores hispanos o independientes una LLC en Delaware cuesta ${fmtUsd(dom.total - wyDom.total)} USD más que Wyoming sin ventaja fiscal real.`,
    NM: `Nuevo México es la jurisdicción más económica de Estados Unidos para constituir y mantener una LLC anónima: un pago único de ${fmtUsd(s.filing)} USD al registrarla, $0 USD en informes anuales de por vida y sin publicar los nombres de los socios en registros públicos. Para fundadores no residentes en Latinoamérica o España, el desembolso total de 5 años incluyendo Agente Registrado comercial ($${RA_ANNUAL_FEE}/año) se queda en ${fmtUsd(intl.total)} USD.`,
    FL: `Florida es uno de los destinos favoritos de emprendedores hispanos por su 0% de impuesto estatal sobre la renta personal y su registro rápido en Sunbiz por ${fmtUsd(s.filing)} USD. Sin embargo, el informe anual de $138.75 USD eleva el total estatutario a 5 años a ${fmtUsd(dom.total)} USD, los nombres de socios/gerentes son públicos en Sunbiz y existe una multa automática e innegociable de $400 USD si te retrasas después del 1 de mayo.`,
    TX: `Texas concentra el costo al inicio con ${fmtUsd(s.filing)} USD por el Certificate of Formation y cobra $0 USD al año en el Public Information Report (y $0 de franchise tax si facturas menos de $2.47M anuales). En contraste, registrar en Texas una LLC formada fuera del estado cuesta ${fmtUsd(s.foreignQual)} USD de Foreign Qualification — 2.5 veces más que constituir directamente en Texas.`,
    CA: `Detrás de una tarifa inicial aparente de ${fmtUsd(s.filing)} USD ($70 Articles + $20 Statement of Information), California impone el piso fiscal más alto de EE. UU.: toda LLC que opere desde California debe pagar ${fmtUsd(s.minTax)} USD al año al Franchise Tax Board (${fmtUsd(dom.total)} USD en 5 años en ingresos bajo $250k) más tarifas escalonadas sobre ingresos brutos desde $250,000 ($900, $2,500, $6,000 o $11,790/año).`,
    NY: `En Nueva York la tarifa estatal de ${fmtUsd(s.filing)} USD es solo el principio: la Sección 206 exige publicar avisos de constitución durante 6 semanas consecutivas en dos periódicos del condado (~${fmtUsd(s.pubFee)} USD usando un Agente Registrado en el condado de Albany o $1,200–$1,800 USD en Manhattan/NYC), más la cuota anual IT-204-LL según ingresos de fuente neoyorquina.`,
    NV: `Nevada ofrece 0% de impuesto estatal y buena privacidad, pero sus tarifas estatutarias suman ${fmtUsd(s.filing)} USD el primer año ($75 Articles + $150 Lista Inicial + $200 Licencia Comercial) y ${fmtUsd(s.annual)} USD cada año siguiente — alcanzando ${fmtUsd(dom.total)} USD en 5 años antes de Agente Registrado, más de 5 veces el costo estatutario de Wyoming (${fmtUsd(wyDom.total)} USD).`,
  };

  if (custom[s.code]) return custom[s.code];

  const parts: string[] = [];
  parts.push(
    `En 2026, constituir y mantener una LLC doméstica en ${esName} cuesta ${fmtUsd(dom.year1Cash)} USD en el Año 1 y ${fmtUsd(dom.total)} USD acumulados en 5 años de tarifas estatales (${fmtUsd(s.filing)} USD de registro inicial`
  );
  if (s.pubFee > 0) {
    parts[0] += `, ~${fmtUsd(s.pubFee)} USD de publicación obligatoria en prensa`;
  }
  if (s.annual > 0 && s.minTax > 0) {
    parts[0] += `, ${fmtUsd(s.annual)} USD/año de informe estatal y ${fmtUsd(s.minTax)} USD/año de impuesto mínimo obligatorio).`;
  } else if (s.minTax > 0) {
    parts[0] += ` y ${fmtUsd(s.minTax)} USD/año de impuesto mínimo de franquicia o entidad).`;
  } else if (s.annual > 0) {
    parts[0] += ` y ${fmtUsd(s.annual)} USD/año de renovación anual o bienal prorrateada).`;
  } else {
    parts[0] += ` y $0 USD al año en informes anuales estatales).`;
  }

  parts.push(
    `Si resides u operas físicamente desde ${esName} y registras tu empresa en otro estado como Wyoming o Delaware, ${s.sosAgency} exige completar el registro como LLC extranjera (Foreign Qualification: ${fmtUsd(s.foreignQual)} USD) y seguir pagando las obligaciones locales de ${esName}.`
  );

  return parts.join(' ');
}

/** Decisive Spanish "Quién debe evitar formar su LLC en [Estado]" verdict — zero hedging */
export function getEsWhoShouldSkip(s: StateFeeRecord): string {
  const esName = getEsStateName(s.code);
  const domWithRA = calculateStructure(s.code, s.code, 150000, 5, true);
  const wyTrap = calculateStructure('WY', s.code, 150000, 5, true);
  const deTrap = calculateStructure('DE', s.code, 150000, 5, true);
  const wyWaste = wyTrap.total - domWithRA.total;
  const deWaste = deTrap.total - domWithRA.total;

  const custom: Record<string, string> = {
    WY: `Evita Wyoming si vives y trabajas físicamente dentro de otro estado de EE. UU. (como California, Texas, Florida o Nueva York) para un negocio operativo normal: tu estado de residencia te obligará a tramitar Foreign Qualification, duplicando cuotas estatales y agentes registrados y borrando por completo el ahorro de Wyoming. También evita una LLC de Wyoming si planeas levantar capital de venture capital institucional en EE. UU. (los inversionistas exigen una Delaware C-Corp).`,
    DE: `Evita formar una LLC en Delaware si eres un fundador independiente (bootstrapped), consultor o emprendedor de Latinoamérica/España que no levantará rondas de capital de riesgo: pagarás $400 USD/año de impuesto fijo bajo HB 400 (${fmtUsd(calculateStructure('DE', 'INTL', 150000, 5, true).total)} USD en 5 años con Agente Registrado) frente a $965 USD en Wyoming o $675 USD en Nuevo México. Y si vives en otro estado de EE. UU., Delaware suma doble registro y doble agente sin ningún beneficio fiscal.`,
    NM: `Evita Nuevo México si necesitas jurisprudencia robusta de protección patrimonial (charging order para LLC de un solo miembro, donde Wyoming lleva ventaja estatutaria clara), si buscas levantar capital institucional (requiere Delaware C-Corp), o si resides físicamente en otro estado de EE. UU. donde igualmente tendrás que pagar Foreign Qualification.`,
    FL: `Evita Florida si eres fundador no residente (desde Latinoamérica o España) buscando privacidad de socios o menor costo anual: Sunbiz hace públicos los nombres de los administradores, cobra $138.75 USD cada año con una multa inmediata de $400 USD tras el 1 de mayo y ofrece menor protección frente a acreedores para LLC de un solo miembro (precedente Olmstead v. FTC) que Wyoming. Si vives físicamente en Florida, en cambio, constituye directamente en Florida y evita la trampa de Wyoming.`,
    TX: `Evita Texas si no vives ni tienes presencia física en el estado y buscas anonimato o menor desembolso inicial: los $300 USD upfront y el Public Information Report público no superan a Wyoming ($100 inicial, anonimato 5/5) ni a Nuevo México ($50 único). Por el contrario, si resides en Texas, jamás abras en Wyoming o Delaware: la Foreign Qualification de regreso a Texas cuesta $750 USD upfront (2.5× el registro local).`,
    CA: `Jamás abras una LLC en California si no vives, no tienes oficina, ni empleados ni inventario en el estado: el impuesto mínimo de $800 USD/año del Franchise Tax Board ($4,000 USD en 5 años aunque no factures) destruye la rentabilidad de cualquier proyecto remoto. Y si sí vives en California, no caigas en el mito de abrir en Wyoming o Delaware: la sección §23101 del Código Fiscal de California te obliga igualmente a pagar los $800/año más la Foreign Qualification.`,
    NY: `Evita Nueva York si no operas físicamente en el estado: la publicación obligatoria de 6 semanas en dos periódicos ($450 USD vía Albany o $1,400+ USD en NYC) añade fricción innecesaria frente a Wyoming o Nuevo México. Y si resides en Nueva York, no abras fuera pensando en esquivar la publicación: las LLC extranjeras que hacen Foreign Qualification en NY ($250 USD) también están obligadas a publicar los mismos 6 anuncios.`,
    NV: `Descarta Nevada a menos que vivas u operes físicamente dentro del estado. Con $425 USD el Año 1 y $350 USD cada año siguiente ($1,825 USD en 5 años solo en cuotas estatales), Nevada cuesta más de 5 veces lo que cobra Wyoming ($340 USD en 5 años) ofreciendo prácticamente el mismo nivel de privacidad y protección patrimonial.`,
  };

  if (custom[s.code]) return custom[s.code];

  if (s.minTax > 0) {
    return `Evita constituir en ${esName} si vives fuera del estado (en otro estado de EE. UU. o en Latinoamérica/España): su impuesto mínimo obligatorio de ${fmtUsd(s.minTax)} USD/año encarece el mantenimiento a 5 años sin aportar anonimato ni ventajas fiscales frente a Wyoming ($340 USD estatutarios) o Nuevo México ($50 USD). En cambio, si vives físicamente en ${esName}, evita abrir en Wyoming o Delaware: la Foreign Qualification de ${fmtUsd(s.foreignQual)} USD te hará desperdiciar +${fmtUsd(wyWaste)} USD (con Wyoming) o +${fmtUsd(deWaste)} USD (con Delaware) en 5 años.`;
  }

  return `Evita constituir en ${esName} si eres fundador no residente en el extranjero o vives en otro estado: ${esName} tiene privacidad ${s.privacy}/5 y no ofrece ventajas sobre Wyoming (anonimato 5/5, 0% impuesto estatal) o Nuevo México ($50 USD único). Pero si vives y diriges tu negocio desde ${esName}, forma tu LLC directamente aquí: usar una LLC de Wyoming o Delaware activa la Foreign Qualification (${fmtUsd(s.foreignQual)} USD) y te cuesta +${fmtUsd(wyWaste)} USD a +${fmtUsd(deWaste)} USD extra en 5 años por duplicar trámites.`;
}

/** Spanish affiliate partner descriptions (matching exact /api/go slugs from affiliates.ts) */
export const ES_PARTNERS = {
  northwest: {
    slug: 'northwest',
    name: 'Northwest Registered Agent',
    badge: 'Líder en Privacidad',
    priceHint: '$39 + tarifa estatal · 1.er año de AR incluido ($125/año después)',
    desc: 'Utiliza su dirección física comercial en los registros públicos del estado por defecto, evita ventas agresivas ocultas y mantiene una renovación fija de $125 USD/año.',
    cta: 'Registrar con Northwest →',
  },
  bizee: {
    slug: 'bizee',
    name: 'Bizee (Incfile)',
    badge: 'Menor Costo Año 1',
    priceHint: '$0 + tarifa estatal · 1.er año de AR gratis ($119/año después)',
    desc: 'Desembolso inicial mínimo ($0 de comisión de servicio + 12 meses de Agente Registrado sin costo) para fundadores que buscan reducir la inversión inicial.',
    cta: 'Ver plan $0 en Bizee →',
  },
  zenbusiness: {
    slug: 'zenbusiness',
    name: 'ZenBusiness',
    badge: 'Registro Guiado EE. UU.',
    priceHint: '$0 + tarifa estatal plan Starter · $199/año AR',
    desc: 'Asistente en línea guiado para residentes en Estados Unidos que forman su LLC en su propio estado con recordatorios automáticos de informes anuales.',
    cta: 'Empezar en ZenBusiness →',
  },
  'stripe-atlas': {
    slug: 'stripe-atlas',
    name: 'Stripe Atlas',
    badge: 'VC y Startups Globales',
    priceHint: '$500 USD tarifa única (Delaware C-Corp / LLC + EIN + documentos)',
    desc: 'Diseñado para startups tecnológicas internacionales que buscan constituir en Delaware (especialmente C-Corp para inversionistas) con EIN acelerado y acceso directo a Stripe.',
    cta: 'Explorar Stripe Atlas →',
  },
  mercury: {
    slug: 'mercury',
    name: 'Mercury Business Banking',
    badge: 'Cuenta Bancaria USD',
    priceHint: '$0/mes sin comisiones · ACH, wire y tarjetas virtuales',
    desc: 'Banca empresarial en EE. UU. 100% en línea pensada para LLC estadounidenses y de fundadores extranjeros una vez que recibes tus Articles of Organization y tu EIN del IRS.',
    cta: 'Abrir cuenta en Mercury →',
  },
} as const;

export function pickEsPartner(formationCode: string, homeCode: string) {
  if (homeCode === 'INTL' && formationCode === 'DE') return ES_PARTNERS['stripe-atlas'];
  if (['WY', 'NM', 'DE', 'NV'].includes(formationCode) || homeCode === 'INTL') return ES_PARTNERS.northwest;
  return ES_PARTNERS.bizee;
}
