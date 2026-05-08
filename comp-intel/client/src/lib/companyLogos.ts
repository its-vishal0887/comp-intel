/**
 * Maps normalised company names → primary domain.
 * Used with Clearbit logo API + Google Favicon API as fallback.
 */
export const COMPANY_DOMAINS: Record<string, string> = {
  // ── Big Tech ──────────────────────────────────────────────
  google:          'google.com',
  alphabet:        'google.com',
  microsoft:       'microsoft.com',
  amazon:          'amazon.com',
  'amazon india':  'amazon.in',
  apple:           'apple.com',
  meta:            'meta.com',
  facebook:        'meta.com',
  netflix:         'netflix.com',
  nvidia:          'nvidia.com',
  twitter:         'twitter.com',
  x:               'x.com',
  linkedin:        'linkedin.com',
  salesforce:      'salesforce.com',
  adobe:           'adobe.com',
  oracle:          'oracle.com',
  ibm:             'ibm.com',
  intel:           'intel.com',
  qualcomm:        'qualcomm.com',
  amd:             'amd.com',
  sap:             'sap.com',
  servicenow:      'servicenow.com',
  workday:         'workday.com',
  snowflake:       'snowflake.com',
  databricks:      'databricks.com',
  palantir:        'palantir.com',
  openai:          'openai.com',
  stripe:          'stripe.com',
  shopify:         'shopify.com',
  uber:            'uber.com',
  airbnb:          'airbnb.com',
  lyft:            'lyft.com',
  atlassian:       'atlassian.com',
  slack:           'slack.com',
  zoom:            'zoom.us',
  twilio:          'twilio.com',
  datadog:         'datadoghq.com',
  hashicorp:       'hashicorp.com',
  gitlab:          'gitlab.com',
  github:          'github.com',
  docker:          'docker.com',
  cloudflare:      'cloudflare.com',

  // ── India Unicorns / Startups ─────────────────────────────
  flipkart:        'flipkart.com',
  swiggy:          'swiggy.com',
  zomato:          'zomato.com',
  razorpay:        'razorpay.com',
  phonepe:         'phonepe.com',
  paytm:           'paytm.com',
  cred:            'cred.club',
  meesho:          'meesho.com',
  zepto:           'zeptonow.com',
  blinkit:         'blinkit.com',
  ola:             'olacabs.com',
  'ola cabs':      'olacabs.com',
  groww:           'groww.in',
  zerodha:         'zerodha.com',
  upstox:          'upstox.com',
  'angel one':     'angelone.in',
  angelone:        'angelone.in',
  nykaa:           'nykaa.com',
  myntra:          'myntra.com',
  pepperfry:       'pepperfry.com',
  purplle:         'purplle.com',
  lenskart:        'lenskart.com',
  mamaearth:       'mamaearth.in',
  boat:            'boat-lifestyle.com',
  sharechat:       'sharechat.com',
  moj:             'sharechat.com',
  dream11:         'dream11.com',
  mpl:             'mpl.live',
  games24x7:       'games24x7.com',
  junglee:         'jungleegames.com',
  unacademy:       'unacademy.com',
  byju:            'byjus.com',
  "byju's":        'byjus.com',
  byjus:           'byjus.com',
  vedantu:         'vedantu.com',
  doubtnut:        'doubtnut.com',
  physicswaala:    'pw.live',
  'physics wallah': 'pw.live',
  dunzo:           'dunzo.com',
  urban:           'urbancompany.com',
  urbancompany:    'urbancompany.com',
  'urban company':  'urbancompany.com',
  mswipe:          'mswipeindia.com',
  bharatpe:        'bharatpe.com',
  mobikwik:        'mobikwik.com',
  freecharge:      'freecharge.in',
  lendingkart:     'lendingkart.com',
  ofbusiness:      'ofbusiness.com',
  infra:           'inframarket.in',
  delhivery:       'delhivery.com',
  ecom:            'ecomexpress.in',
  shiprocket:      'shiprocket.in',
  udaan:           'udaan.com',
  juspay:          'juspay.in',
  setu:            'setu.co',
  niyo:            'niyo.co',
  smallcase:       'smallcase.com',
  'india mart':    'indiamart.com',
  indiamart:       'indiamart.com',
  quikr:           'quikr.com',
  snapdeal:        'snapdeal.com',
  policybazaar:    'policybazaar.com',
  'policy bazaar': 'policybazaar.com',
  paisa:           'paisabazaar.com',
  paisabazaar:     'paisabazaar.com',
  acko:            'acko.com',
  digit:           'godigit.com',
  'go digit':      'godigit.com',
  mfine:           'mfine.co',
  practo:          'practo.com',
  healthifyme:     'healthifyme.com',
  cure:            'curefit.com',
  curefit:         'curefit.com',
  ninjacart:       'ninjacart.com',

  // ── Indian IT / Services ──────────────────────────────────
  tcs:             'tcs.com',
  'tata consultancy': 'tcs.com',
  infosys:         'infosys.com',
  wipro:           'wipro.com',
  hcl:             'hcltech.com',
  'hcl technologies': 'hcltech.com',
  hcltech:         'hcltech.com',
  techm:           'techmahindra.com',
  'tech mahindra': 'techmahindra.com',
  techmahindra:    'techmahindra.com',
  mphasis:         'mphasis.com',
  ltimindtree:     'ltimindtree.com',
  'lti mindtree':  'ltimindtree.com',
  'l&t':           'lntecc.com',
  persistent:      'persistent.com',
  'persistent systems': 'persistent.com',
  hexaware:        'hexaware.com',
  niit:            'niit.com',
  mastek:          'mastek.com',
  cyient:          'cyient.com',
  kpit:            'kpit.com',
  zensar:          'zensar.com',
  birlasoft:       'birlasoft.com',
  minda:           'unominda.com',
  tata:            'tata.com',
  'tata elxsi':    'tataelxsi.com',
  tataelxsi:       'tataelxsi.com',

  // ── India SaaS / Product ──────────────────────────────────
  freshworks:      'freshworks.com',
  zoho:            'zoho.com',
  postman:         'postman.com',
  browserstack:    'browserstack.com',
  hasura:          'hasura.io',
  chargebee:       'chargebee.com',
  cleartax:        'cleartax.in',
  razorthink:      'razorthink.ai',
  sprinklr:        'sprinklr.com',
  mindtickle:      'mindtickle.com',
  icertis:         'icertis.com',
  capillary:       'capillarytech.com',
  darwinbox:       'darwinbox.com',
  leadsquared:     'leadsquared.com',
  kissflow:        'kissflow.com',
  slashdot:        'slashdot.com',
  'hackerrank':    'hackerrank.com',
  hackerrank:      'hackerrank.com',
  haptik:          'haptik.ai',
  exotel:          'exotel.com',
  kaleyra:         'kaleyra.com',
  valueFirst:      'vfirst.com',
  eka:             'eka.ai',

  // ── Global Consulting ─────────────────────────────────────
  accenture:       'accenture.com',
  deloitte:        'deloitte.com',
  pwc:             'pwc.com',
  kpmg:            'kpmg.com',
  ey:              'ey.com',
  'ernst & young': 'ey.com',
  capgemini:       'capgemini.com',
  cognizant:       'cognizant.com',
  thoughtworks:    'thoughtworks.com',
  epam:            'epam.com',
  globant:         'globant.com',

  // ── Finance ────────────────────────────────────────────────
  'goldman sachs': 'goldmansachs.com',
  goldman:         'goldmansachs.com',
  jpmorgan:        'jpmorganchase.com',
  'jp morgan':     'jpmorganchase.com',
  'morgan stanley': 'morganstanley.com',
  morgan:          'morganstanley.com',
  citi:            'citigroup.com',
  citibank:        'citigroup.com',
  barclays:        'barclays.com',
  hsbc:            'hsbc.com',
  deutsche:        'db.com',
  'deutsche bank': 'db.com',
  ubs:             'ubs.com',
  blackrock:       'blackrock.com',
  'american express': 'americanexpress.com',
  amex:            'americanexpress.com',
  visa:            'visa.com',
  mastercard:      'mastercard.com',
  'wells fargo':   'wellsfargo.com',
  wellsfargo:      'wellsfargo.com',

  // ── Indian Banks / Finance ────────────────────────────────
  hdfc:            'hdfcbank.com',
  icici:           'icicibank.com',
  kotak:           'kotak.com',
  sbi:             'sbi.co.in',
  axis:            'axisbank.com',
  'yes bank':      'yesbank.in',
  yesbank:         'yesbank.in',
  rbl:             'rblbank.com',
  idfc:            'idfcfirstbank.com',
  bajajfinserv:    'bajajfinserv.in',
  'bajaj finserv': 'bajajfinserv.in',

  // ── Telecom / Hardware ────────────────────────────────────
  jio:             'jio.com',
  airtel:          'airtel.in',
  vodafone:        'vodafone.in',
  bsnl:            'bsnl.co.in',

  // ── Media / Entertainment ─────────────────────────────────
  hotstar:         'hotstar.com',
  'disney+ hotstar': 'hotstar.com',
  spotify:         'spotify.com',
  youtube:         'youtube.com',
  bytebytelab:     'bytedance.com',
  bytedance:       'bytedance.com',

  // ── Semiconductors ───────────────────────────────────────
  samsung:         'samsung.com',
  arm:             'arm.com',
  texas:           'ti.com',
  'texas instruments': 'ti.com',
  broadcom:        'broadcom.com',
  marvell:         'marvell.com',
  mediatek:        'mediatek.com',
  micron:          'micron.com',

  // ── Others ───────────────────────────────────────────────
  directi:         'directi.com',
  'times internet': 'timesinternet.in',
  timesinternet:   'timesinternet.in',
  makemytrip:      'makemytrip.com',
  'make my trip':  'makemytrip.com',
  cleartrip:       'cleartrip.com',
  ixigo:           'ixigo.com',
  yatra:           'yatra.com',
  goibibo:         'goibibo.com',
  oyo:             'oyorooms.com',
  oyorooms:        'oyorooms.com',
  truebeam:        'truebeamtech.com',
  zs:              'zsassociates.com',
  'zs associates': 'zsassociates.com',
};

/**
 * Resolve a company name to its domain.
 * First tries exact match, then prefix/substring match.
 */
function resolveDomain(companyNorm: string): string | null {
  const key = companyNorm.toLowerCase().trim();
  if (COMPANY_DOMAINS[key]) return COMPANY_DOMAINS[key];

  // Partial match — longest matching key wins
  let best: string | null = null;
  let bestLen = 0;
  for (const [name, domain] of Object.entries(COMPANY_DOMAINS)) {
    if (
      (key.startsWith(name) || name.startsWith(key)) &&
      name.length > bestLen
    ) {
      best = domain;
      bestLen = name.length;
    }
  }
  return best;
}

/**
 * Returns an ordered list of logo URLs to try (primary → fallback).
 * CompanyLogo component will attempt each in order until one loads.
 */
export function getLogoSources(companyNorm: string | undefined | null): string[] {
  if (!companyNorm) return [];
  const domain = resolveDomain(companyNorm);
  if (!domain) return [];

  return [
    // 1. Clearbit — high-quality SVG/PNG logos
    `https://logo.clearbit.com/${domain}`,
    // 2. Google Favicon — highly reliable fallback (128×128)
    `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
  ];
}

/**
 * Legacy helper kept for backward compat — returns first Clearbit URL only.
 * Prefer getLogoSources() for new usage.
 */
export function getLogoUrl(companyNorm: string | undefined | null): string | null {
  const sources = getLogoSources(companyNorm);
  return sources[0] ?? null;
}

/** Consistent background colours for avatar fallbacks */
const AVATAR_COLOURS = [
  'from-indigo-500 to-violet-600',
  'from-blue-500 to-cyan-600',
  'from-violet-500 to-purple-700',
  'from-pink-500 to-rose-600',
  'from-amber-500 to-orange-600',
  'from-emerald-500 to-teal-600',
  'from-sky-500 to-blue-700',
  'from-fuchsia-500 to-pink-700',
  'from-lime-500 to-green-600',
  'from-orange-500 to-red-600',
];

export function getAvatarGradient(companyNorm: string | undefined | null): string {
  if (!companyNorm) return AVATAR_COLOURS[0];
  let hash = 0;
  for (let i = 0; i < companyNorm.length; i++) {
    hash = companyNorm.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLOURS[Math.abs(hash) % AVATAR_COLOURS.length];
}
