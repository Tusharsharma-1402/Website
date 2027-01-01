/**
 * LUMA STUDIO — Structured Agency Data, 12 Capabilities, Transparent Lead Projector,
 * Consistent Packages, Internal Concept Projects & Illustrative Demo Data.
 *
 * INTEGRITY STANDARD:
 * - Zero fabricated client awards, reviews, or claimed past performance outcomes.
 * - All lead calculator outputs are explicitly labeled as illustrative planning projections.
 * - All concept portfolio items are explicitly labeled as Internal Concept Projects.
 */

export const CURRENCIES = {
  INR: {
    code: 'INR',
    symbol: '₹',
    minBudget: 15000,
    maxBudget: 300000,
    step: 5000,
    defaultBudget: 50000,
    usdRate: 84,
    format(amount) {
      return '₹' + Math.round(amount).toLocaleString('en-IN');
    }
  },
  USD: {
    code: 'USD',
    symbol: '$',
    minBudget: 300,
    maxBudget: 10000,
    step: 100,
    defaultBudget: 1500,
    usdRate: 1,
    format(amount) {
      return '$' + Math.round(amount).toLocaleString('en-US');
    }
  }
};

export const STRATEGIES = {
  balanced: {
    id: 'balanced',
    name: 'Balanced Funnel',
    desc: 'Combined Google Search, Meta Ads, and organic conversion landing pages.',
    cplMultiplier: 1.0,
    convMultiplier: 1.0,
    mix: { google: 42, meta: 36, website: 22 }
  },
  volume: {
    id: 'volume',
    name: 'Enquiry Volume Focus',
    desc: 'Higher social & lead-form allocation aimed at broader top-of-funnel volume.',
    cplMultiplier: 0.85,
    convMultiplier: 0.88,
    mix: { google: 30, meta: 54, website: 16 }
  },
  quality: {
    id: 'quality',
    name: 'High-Intent Search Focus',
    desc: 'Greater Google Search & qualification friction focused on ready-to-buy prospects.',
    cplMultiplier: 1.25,
    convMultiplier: 1.28,
    mix: { google: 58, meta: 20, website: 22 }
  }
};

/**
 * All 12 Core Digital Growth & Technology Capabilities of LUMA STUDIO.
 */
export const ALL_SERVICES = [
  {
    id: 'website-dev',
    visualGroup: 'website',
    category: 'Web & Product',
    title: 'Website Design & Development',
    shortDesc: 'High-speed, accessible, conversion-engineered websites with selective 3D craft and clean technical SEO.'
  },
  {
    id: 'ecommerce',
    visualGroup: 'website',
    category: 'Web & Product',
    title: 'E-commerce Development',
    shortDesc: 'Frictionless online storefronts with crisp product architecture, fast mobile checkout, and analytics.'
  },
  {
    id: 'digital-marketing',
    visualGroup: 'growth',
    category: 'Performance',
    title: 'Digital Marketing Strategy',
    shortDesc: 'Full-funnel customer acquisition roadmaps aligned to realistic budgets, channels, and measurable KPIs.'
  },
  {
    id: 'paid-ads',
    visualGroup: 'growth',
    category: 'Performance',
    title: 'Meta Ads & Google Ads',
    shortDesc: 'Structured paid search and paid social campaigns with conversion tracking, creative testing, and transparent spend.'
  },
  {
    id: 'seo',
    visualGroup: 'growth',
    category: 'Performance',
    title: 'Search Engine Optimisation',
    shortDesc: 'Technical SEO, structured schema, local Google Maps visibility, and search-aligned landing page architecture.'
  },
  {
    id: 'social-media',
    visualGroup: 'branding',
    category: 'Brand & Creative',
    title: 'Social Media Management',
    shortDesc: 'Consistent editorial calendars, visual storytelling systems, and campaign-aligned social content.'
  },
  {
    id: 'branding',
    visualGroup: 'branding',
    category: 'Brand & Creative',
    title: 'Branding & Creative Design',
    shortDesc: 'Distinctive visual identities, typography systems, ad creatives, brochures, and digital collateral.'
  },
  {
    id: 'lead-systems',
    visualGroup: 'booking',
    category: 'Conversion',
    title: 'Lead Generation Systems',
    shortDesc: 'Dedicated landing pages, validated enquiry forms, WhatsApp routing, and structured CRM pipelines.'
  },
  {
    id: 'automation',
    visualGroup: 'automation',
    category: 'Systems & AI',
    title: 'Business Automation',
    shortDesc: 'Automated enquiry routing, appointment confirmations, follow-up sequences, and operational workflows.'
  },
  {
    id: 'ai-solutions',
    visualGroup: 'automation',
    category: 'Systems & AI',
    title: 'AI-Powered Business Solutions',
    shortDesc: 'Policy-grounded AI assistants for 24/7 FAQ support, lead qualification, and internal workflow acceleration.'
  },
  {
    id: 'crm-dashboards',
    visualGroup: 'booking',
    category: 'Systems & AI',
    title: 'CRM & Client Dashboard Development',
    shortDesc: 'Secure authenticated portals for project tracking, deliverable approvals, private file vaults, and verified reporting.'
  },
  {
    id: 'ui-ux-cro',
    visualGroup: 'website',
    category: 'Conversion',
    title: 'UI/UX & Conversion Optimisation',
    shortDesc: 'Evidence-based interface refinement, funnel friction audits, accessibility compliance, and A/B landing experiments.'
  }
];

export const INDUSTRIES = {
  education: {
    id: 'education',
    name: 'Education',
    shortSub: 'Schools & Colleges',
    fullTitle: 'Schools, Colleges & Institutions',
    headline: 'Structured admissions websites, parent enquiry flows, and transparent seasonal lead systems.',
    summary:
      'Built for schools, colleges, and training institutes seeking clear programme architecture, fast mobile usability, automated campus-visit scheduling, and trackable admission campaigns.',
    imageWebp: 'assets/images/campus-hub.webp',
    imageJpg: 'assets/images/campus-hub.jpg',
    imageAlt: 'Bright modern educational campus atrium with natural oak and daylight skylight',
    accentHex: 0x2563eb,
    secondaryHex: 0xf59e0b,
    sceneShape: 'campus',
    planningAssumptions: {
      assumedCplInr: 260,
      assumedConvRate: 0.22,
      leadUnit: 'Admission Enquiries',
      conversionUnit: 'Qualified Visit / Counselling Requests'
    },
    highlights: [
      { title: 'Structured Admissions Architecture', desc: 'Clear programme pages, fee/process clarity, and mobile-first navigation for busy parents.' },
      { title: 'Validated Enquiry & Tour Booking', desc: 'Spam-protected forms with instant enquiry reference IDs and automated admissions routing.' },
      { title: 'Search & Paid Admissions Campaigns', desc: 'Local SEO and seasonal Google/Meta campaigns tracked against verified enquiry counts.' }
    ],
    serviceNotes: {
      website: 'Multi-page academic website with clear curriculum paths, faculty highlights, and fast mobile speed.',
      booking: 'Validated online admission forms, campus tour scheduling, and structured CRM handoff.',
      branding: 'Cohesive institutional design system, digital prospectus layouts, and admission ad creatives.',
      automation: 'Automated confirmation messages, visit reminders, and grounded FAQ assistants.',
      growth: 'Local search optimisation and transparent Google/Meta admissions funnels.'
    }
  },

  hospitality: {
    id: 'hospitality',
    name: 'Hospitality',
    shortSub: 'Hotels & Resorts',
    fullTitle: 'Hotels, Resorts & Boutique Stays',
    headline: 'Direct-booking websites, sunlit visual storytelling, and high-intent traveller acquisition.',
    summary:
      'Designed for boutique hotels, villas, and resorts aiming to strengthen direct reservation share, streamline guest communication, and track marketing spend clearly.',
    imageWebp: 'assets/images/hotel-light.webp',
    imageJpg: 'assets/images/hotel-light.jpg',
    imageAlt: 'Bright coastal boutique resort terrace with travertine stone and ocean view',
    accentHex: 0xd96b27,
    secondaryHex: 0x0d9488,
    sceneShape: 'resort',
    planningAssumptions: {
      assumedCplInr: 340,
      assumedConvRate: 0.24,
      leadUnit: 'Stay & Event Enquiries',
      conversionUnit: 'Direct Booking / Proposal Requests'
    },
    highlights: [
      { title: 'Direct-First Property Website', desc: 'Fast-loading room showcases, amenity clarity, and mobile-optimised reservation journeys.' },
      { title: 'Event, Retreat & Stay Funnels', desc: 'Dedicated enquiry flows for weekend stays, group retreats, and destination celebrations.' },
      { title: 'Search & Social Traveller Reach', desc: 'Google Hotel visibility and targeted Meta campaigns with separate transparent ad budgets.' }
    ],
    serviceNotes: {
      website: 'Editorial hospitality site highlighting suites, dining, experiences, and clear direct-booking paths.',
      booking: 'Structured reservation enquiry forms, stay package selectors, and front-desk notifications.',
      branding: 'Cohesive digital identity, in-room QR guides, and calm seasonal campaign visuals.',
      automation: 'Pre-arrival information flows, multilingual FAQ helpers, and review follow-ups.',
      growth: 'Direct-booking search campaigns and destination SEO.'
    }
  },

  cafes: {
    id: 'cafes',
    name: 'Cafés & Dining',
    shortSub: 'Cafés, Bakeries & Dining',
    fullTitle: 'Cafés, Bakeries & Hospitality Dining',
    headline: 'Mobile-first menus, effortless table & catering enquiries, and local neighbourhood visibility.',
    summary:
      'Crafted for specialty cafés, bakeries, and restaurants looking for clean digital menus, stronger Google Maps discovery, and consistent visual branding.',
    imageWebp: 'assets/images/cafe-light.webp',
    imageJpg: 'assets/images/cafe-light.jpg',
    imageAlt: 'Bright sunlit minimalist specialty café with pale oak counter and ceramic cups',
    accentHex: 0xc2410c,
    secondaryHex: 0xd97706,
    sceneShape: 'cafe',
    planningAssumptions: {
      assumedCplInr: 120,
      assumedConvRate: 0.35,
      leadUnit: 'Table, Order & Catering Enquiries',
      conversionUnit: 'Confirmed Reservations / Orders'
    },
    highlights: [
      { title: 'Fast Mobile Visual Menu', desc: 'Clear menu categories, dietary badges, hours, and one-tap directions without clunky PDFs.' },
      { title: 'Table & Catering Lead Capture', desc: 'Structured weekend booking and group catering forms with WhatsApp quick-contact.' },
      { title: 'Local Maps & Neighbourhood Ads', desc: 'Geo-targeted local discovery campaigns built for nearby footfall and repeat visits.' }
    ],
    serviceNotes: {
      website: 'Bright, appetizing café website with structured digital menu, story, hours, and directions.',
      booking: 'Table reservation requests, catering enquiry forms, and simple online ordering integration.',
      branding: 'Cohesive café identity, print-ready QR table cards, packaging templates, and social kits.',
      automation: 'Instant hours/allergen replies, catering follow-ups, and guest feedback workflows.',
      growth: 'Local Google Maps optimisation and radius-targeted neighbourhood Meta campaigns.'
    }
  },

  healthcare: {
    id: 'healthcare',
    name: 'Healthcare',
    shortSub: 'Clinics & Wellness',
    fullTitle: 'Clinics, Dental & Wellness Practices',
    headline: 'Calm, accessible clinic websites, structured appointment requests, and ethical local search.',
    summary:
      'Engineered for clinics, dental practices, and wellness studios needing WCAG-conscious clarity, doctor profile structure, and dependable appointment booking systems.',
    imageWebp: 'assets/images/campus-hub.webp',
    imageJpg: 'assets/images/campus-hub.jpg',
    imageAlt: 'Bright airy architectural interior representing modern healthcare and wellness',
    accentHex: 0x0f766e,
    secondaryHex: 0x0284c7,
    sceneShape: 'wellness',
    planningAssumptions: {
      assumedCplInr: 220,
      assumedConvRate: 0.32,
      leadUnit: 'Consultation Enquiries',
      conversionUnit: 'Booked Appointments'
    },
    highlights: [
      { title: 'Accessible Clinic & Doctor Pages', desc: 'Plain-language treatment guides, doctor qualifications, and reassuring visual hierarchy.' },
      { title: 'Structured Appointment Flows', desc: 'Validated consultation booking requests with privacy consent and automated confirmations.' },
      { title: 'Local Specialty Search Visibility', desc: 'High-intent Google Maps and search optimisation aligned to patient care guidelines.' }
    ],
    serviceNotes: {
      website: 'Accessible, calm clinic website with treatment guides, doctor bios, and clear contact paths.',
      booking: 'Online appointment request flows, pre-visit reminders, and front-desk notifications.',
      branding: 'Restorative visual system, patient care guides, and educational social templates.',
      automation: 'Appointment confirmations, polite visit reminders, and clinic FAQ assistance.',
      growth: 'Local healthcare SEO and compliant search campaigns.'
    }
  },

  retail: {
    id: 'retail',
    name: 'Retail & D2C',
    shortSub: 'E-commerce & Boutiques',
    fullTitle: 'Retail Brands, Boutiques & E-commerce',
    headline: 'Conversion-focused storefronts, tactile product presentation, and disciplined performance ads.',
    summary:
      'Built for D2C brands and retail boutiques wanting faster mobile storefronts, clearer product pages, cohesive creative assets, and measurable ad funnels.',
    imageWebp: 'assets/images/studio-light.webp',
    imageJpg: 'assets/images/studio-light.jpg',
    imageAlt: 'Minimalist studio still life of ceramic, gold, and frosted glass brand design objects',
    accentHex: 0xbe185d,
    secondaryHex: 0xf59e0b,
    sceneShape: 'boutique',
    planningAssumptions: {
      assumedCplInr: 170,
      assumedConvRate: 0.26,
      leadUnit: 'Product & Wholesale Enquiries',
      conversionUnit: 'Qualified Buyer Actions'
    },
    highlights: [
      { title: 'High-Speed E-commerce UX', desc: 'Clean collection filtering, crisp imagery, and streamlined mobile checkout flows.' },
      { title: 'Brand & Creative Systems', desc: 'Consistent packaging visuals, ad creatives, and launch landing pages.' },
      { title: 'Conversion Tracking & Analytics', desc: 'Event-level tracking across product views, cart starts, and verified enquiries.' }
    ],
    serviceNotes: {
      website: 'Fast e-commerce storefront or boutique showcase engineered for mobile conversion.',
      booking: 'Streamlined checkout, showroom appointment booking, and wholesale enquiry capture.',
      branding: 'Distinctive visual system, packaging templates, and paid-social creative kits.',
      automation: 'Order status workflows, sizing/product assistants, and CRM lead tagging.',
      growth: 'Google Shopping, Meta catalog campaigns, and conversion rate optimisation.'
    }
  },

  architecture: {
    id: 'architecture',
    name: 'Real Estate',
    shortSub: 'Developers & Studios',
    fullTitle: 'Real Estate Developers & Architecture Studios',
    headline: 'High-trust project showcases, structured floorplan exploration, and qualified site-visit pipelines.',
    summary:
      'Tailored for developers, brokerages, and architectural practices seeking polished project websites, gated brochure workflows, and verified buyer lead tracking.',
    imageWebp: 'assets/images/hotel-light.webp',
    imageJpg: 'assets/images/hotel-light.jpg',
    imageAlt: 'Modern architectural living space with natural light and travertine finishes',
    accentHex: 0xb45309,
    secondaryHex: 0x0f766e,
    sceneShape: 'spaces',
    planningAssumptions: {
      assumedCplInr: 520,
      assumedConvRate: 0.16,
      leadUnit: 'Qualified Buyer Enquiries',
      conversionUnit: 'Site Visit Requests'
    },
    highlights: [
      { title: 'Structured Project & Floorplan UI', desc: 'Clean configuration comparisons, amenity highlights, and location clarity.' },
      { title: 'Verified Site-Visit Lead Capture', desc: 'Validated buyer enquiries routed straight into your sales pipeline with reference IDs.' },
      { title: 'High-Intent Search & Retargeting', desc: 'Google Search and Meta property campaigns with transparent spend vs. lead reporting.' }
    ],
    serviceNotes: {
      website: 'Architectural project showcase with configurations, location map, and milestone updates.',
      booking: 'Site-visit scheduling, digital brochure requests, and CRM lead routing.',
      branding: 'Refined project identity, shareable digital dossiers, and campaign visuals.',
      automation: 'Instant brochure delivery workflows and buyer FAQ assistants.',
      growth: 'Targeted local and NRI search & social buyer campaigns.'
    }
  }
};

export const INDUSTRY_ORDER = [
  'education',
  'hospitality',
  'cafes',
  'healthcare',
  'retail',
  'architecture'
];

export const PACKAGES = {
  starter: {
    id: 'starter',
    name: 'Starter',
    badge: 'Foundation Launch',
    priceInr: 29999,
    priceUsd: 990,
    timeline: '2–3 Weeks',
    reportingFrequency: 'Milestone updates at kickoff, staging review, and launch',
    summary: 'For growing businesses needing a fast, credible, SEO-ready website and verified lead capture.',
    layerCount: 2,
    included: [
      'Custom 5-page responsive website with selective 3D hero',
      'Technical SEO setup (meta tags, schema, sitemap, robots.txt)',
      'Backend-validated contact & lead enquiry system',
      'WhatsApp & strategy-call CTA integration',
      'Authenticated Client Dashboard for task tracking & files'
    ],
    excluded: [
      'Paid advertising spend (paid directly to Google or Meta)',
      'Custom e-commerce checkout or multi-role portals',
      'Ongoing monthly ad management or content retainers'
    ],
    additionalCharges: 'Domain registration, paid third-party SaaS tools, extra pages beyond 5, or on-site photography are billed separately at actuals or agreed scope.'
  },
  growth: {
    id: 'growth',
    name: 'Growth',
    badge: 'Most Recommended',
    priceInr: 59999,
    priceUsd: 1950,
    timeline: '4–5 Weeks',
    reportingFrequency: 'Weekly dashboard updates + bi-weekly performance summary',
    summary: 'For brands ready to pair a conversion-focused website with branding, automation, and structured lead funnels.',
    layerCount: 4,
    included: [
      'Everything included in Starter',
      'Conversion-optimised landing pages & booking/menu flows',
      'Brand visual kit & 12 campaign-ready creative templates',
      'Automated enquiry notifications, follow-ups & AI FAQ setup',
      'Client Dashboard with deliverable approval workflow & private file vault'
    ],
    excluded: [
      'Paid media ad spend (billed directly by Google / Meta to client)',
      'Custom ERP / legacy enterprise software integrations',
      'Video production or studio product shoots'
    ],
    additionalCharges: 'Optional monthly ad-management retainer, paid third-party API usage (e.g. WhatsApp Business API / AI tokens), and bespoke integrations are quoted transparently upfront.'
  },
  complete: {
    id: 'complete',
    name: 'Complete Partner',
    badge: 'Full Digital & Growth System',
    priceInr: 99999,
    priceUsd: 3400,
    timeline: '6–7 Weeks + Optional Monthly Retainer',
    reportingFrequency: 'Weekly live dashboard sync + monthly verified KPI & strategy review',
    summary: 'End-to-end digital platform, e-commerce or custom CRM portal, full funnel launch, and conversion optimisation.',
    layerCount: 5,
    included: [
      'Everything included in Growth',
      'E-commerce storefront or custom authenticated client/CRM workflows',
      'Meta Ads & Google Ads campaign architecture + conversion tracking',
      'UI/UX conversion audit, speed optimisation & event analytics',
      'Dedicated monthly reports archive & priority agency support'
    ],
    excluded: [
      'Direct advertising media spend paid to ad networks',
      'External legal compliance audits or paid software licences'
    ],
    additionalCharges: 'Ongoing monthly campaign management and priority engineering care continue via a separate transparent monthly retainer after initial build handover.'
  }
};

export const PACKAGE_ORDER = ['starter', 'growth', 'complete'];

/**
 * Internal Concept Case Studies (Clearly labelled as Concept Projects — zero fabricated clients/results).
 */
export const CONCEPT_PROJECTS = [
  {
    id: 'concept-campus',
    badge: 'Internal Concept Project',
    title: 'Meridian Academic Admissions Platform',
    industry: 'Education',
    industryId: 'education',
    imageWebp: 'assets/images/campus-hub.webp',
    imageJpg: 'assets/images/campus-hub.jpg',
    imageAlt: 'Concept visual of a modern daylight school and college admissions atrium',
    problem: 'Prospective parents often struggle with cluttered institutional websites, buried fee/curriculum PDFs, and slow enquiry follow-ups during peak admission windows.',
    strategy: 'Restructure information architecture around parent decision milestones: programme clarity, transparent admissions timeline, validated enquiry capture, and structured CRM follow-up.',
    designSolution: 'Warm daylight visual hierarchy pairing high-legibility typography with sunlit architectural photography and clear WCAG AA contrast on mobile.',
    technicalImplementation: 'Semantic HTML5, WebP responsive media, lazy-loaded Three.js accent scene, Supabase Edge Function lead intake with rate limiting, and authenticated parent/admin dashboard.',
    deliverables: [
      'Responsive Admissions Website & Programme Architecture',
      'Validated Enquiry Form with Reference ID & Spam Protection',
      'Admissions Team Notification & CRM Pipeline Schema',
      'Local SEO & Structured Organization/Service Schema'
    ],
    outcomeNote: 'Internal concept demonstration built to illustrate Luma Studio architecture. No live client metrics are claimed.'
  },
  {
    id: 'concept-hospitality',
    badge: 'Internal Concept Project',
    title: 'Solis Coastal Direct-Booking Experience',
    industry: 'Hospitality',
    industryId: 'hospitality',
    imageWebp: 'assets/images/hotel-light.webp',
    imageJpg: 'assets/images/hotel-light.jpg',
    imageAlt: 'Concept visual of a sunlit coastal boutique resort lounge',
    problem: 'Independent boutique stays frequently lose margin to third-party OTAs because their own websites are slow on mobile and lack clear direct-booking confidence.',
    strategy: 'Lead with fast visual atmosphere, clear suite inclusions, frictionless direct enquiry flows, and transparent seasonal offer landing pages.',
    designSolution: 'Calm travertine-and-warm-apricot editorial palette designed for relaxed readability and direct reservation focus across smartphones and desktops.',
    technicalImplementation: 'Progressive WebP gallery pipeline, accessible reservation enquiry validation, privacy-safe conversion event tracking, and an authenticated owner reporting portal.',
    deliverables: [
      'Direct-First Property Website & Suite Showcases',
      'Stay & Private Event Enquiry Funnel',
      'In-Room Digital Guide Architecture',
      'Client Reporting Portal & Approval Workflow'
    ],
    outcomeNote: 'Internal concept demonstration built to illustrate Luma Studio architecture. No live client metrics are claimed.'
  },
  {
    id: 'concept-cafe',
    badge: 'Internal Concept Project',
    title: 'Sunbeam Roastery Menu & Local Growth Kit',
    industry: 'Cafés & Dining',
    industryId: 'cafes',
    imageWebp: 'assets/images/cafe-light.webp',
    imageJpg: 'assets/images/cafe-light.jpg',
    imageAlt: 'Concept visual of a sunlit specialty coffee bar and minimalist café interior',
    problem: 'Many local cafés rely solely on social feeds or unreadable PDF menus, missing local search discovery and group catering enquiries.',
    strategy: 'Unite a fast mobile web menu, clear Google Maps structured data, one-tap WhatsApp/catering capture, and cohesive visual branding.',
    designSolution: 'Inviting warm porcelain and terracotta craft palette that reflects physical café warmth while staying fast on cellular networks.',
    technicalImplementation: 'Lightweight static frontend on global CDN, structured local SEO metadata, event-tracked WhatsApp & enquiry CTAs, and private creative asset delivery.',
    deliverables: [
      'Mobile-First Café Website & Interactive Menu Layout',
      'Table Reservation & Catering Enquiry System',
      'Printable QR Table Card & Social Creative System',
      'Local Discovery SEO & Conversion Event Setup'
    ],
    outcomeNote: 'Internal concept demonstration built to illustrate Luma Studio architecture. No live client metrics are claimed.'
  },
  {
    id: 'concept-retail',
    badge: 'Internal Concept Project',
    title: 'Milo Goods Brand System & Storefront Concept',
    industry: 'Retail & D2C',
    industryId: 'retail',
    imageWebp: 'assets/images/studio-light.webp',
    imageJpg: 'assets/images/studio-light.jpg',
    imageAlt: 'Concept visual of sculpted ceramic, champagne gold, and frosted glass brand objects',
    problem: 'Emerging D2C brands struggle to differentiate on generic storefront templates while keeping ad spend, creative approvals, and conversion funnels aligned.',
    strategy: 'Combine tactile 3D hero storytelling, clean product UX, structured ad creative templates, and a shared client approval & file vault.',
    designSolution: 'Gallery-inspired light porcelain backdrop with crisp contrast accents and tactile depth that keeps products central.',
    technicalImplementation: 'Deferred Three.js hero with reduced-motion fallback, modular CSS tokens, Supabase private storage vault with signed URLs, and server-verified client approvals.',
    deliverables: [
      'Brand Design System & Visual Guidelines',
      'High-Speed Storefront & Conversion UX Architecture',
      'Shared Deliverable Approval & Private File Vault',
      'Paid Social & Search Funnel Blueprint'
    ],
    outcomeNote: 'Internal concept demonstration built to illustrate Luma Studio architecture. No live client metrics are claimed.'
  }
];

/**
 * Transparent Lead Projection Engine
 * Returns Low, Expected, and High illustrative scenarios — NEVER guarantees.
 * Explicitly separates Advertising Budget (media spend) from Agency Fees.
 */
export function calculateLeadForecast(industryId, adBudgetAmount, currencyCode = 'INR', strategyId = 'balanced') {
  const ind = INDUSTRIES[industryId] || INDUSTRIES.education;
  const cur = CURRENCIES[currencyCode] || CURRENCIES.INR;
  const strat = STRATEGIES[strategyId] || STRATEGIES.balanced;
  const assumptions = ind.planningAssumptions;

  const safeBudget = Math.max(cur.minBudget, Number(adBudgetAmount) || cur.defaultBudget);
  const budgetInr = currencyCode === 'USD' ? safeBudget * CURRENCIES.INR.usdRate : safeBudget;

  const baseCplInr = Math.max(60, assumptions.assumedCplInr * strat.cplMultiplier);
  const baseConvRate = Math.min(0.55, Math.max(0.05, assumptions.assumedConvRate * strat.convMultiplier));

  const toDisplayMoney = (inrVal) => (currencyCode === 'USD' ? inrVal / CURRENCIES.INR.usdRate : inrVal);

  // Three explicit planning scenarios: Low (conservative), Expected (baseline), High (optimised)
  const lowCplInr = baseCplInr * 1.3;
  const expCplInr = baseCplInr;
  const highCplInr = baseCplInr * 0.78;

  const lowLeads = Math.max(3, Math.floor(budgetInr / lowCplInr));
  const expectedLeads = Math.max(lowLeads + 1, Math.round(budgetInr / expCplInr));
  const highLeads = Math.max(expectedLeads + 1, Math.round(budgetInr / highCplInr));

  const lowConv = Math.max(1, Math.round(lowLeads * (baseConvRate * 0.8)));
  const expectedConv = Math.max(1, Math.round(expectedLeads * baseConvRate));
  const highConv = Math.max(expectedConv, Math.round(highLeads * Math.min(0.6, baseConvRate * 1.2)));

  let recommendedPkgId = 'starter';
  if (budgetInr >= 120000) recommendedPkgId = 'complete';
  else if (budgetInr >= 40000) recommendedPkgId = 'growth';

  return {
    isProjection: true,
    industry: ind,
    currency: cur,
    strategy: strat,
    adBudgetAmount: safeBudget,
    adBudgetFormatted: cur.format(safeBudget),
    assumedCplFormatted: cur.format(toDisplayMoney(expCplInr)),
    assumedConvRatePercent: `${Math.round(baseConvRate * 100)}%`,
    scenarios: {
      low: {
        label: 'Low Scenario (Conservative)',
        leads: lowLeads,
        enquiries: lowConv,
        cplFormatted: cur.format(toDisplayMoney(lowCplInr))
      },
      expected: {
        label: 'Expected Scenario (Baseline)',
        leads: expectedLeads,
        enquiries: expectedConv,
        cplFormatted: cur.format(toDisplayMoney(expCplInr))
      },
      high: {
        label: 'High Scenario (Optimised)',
        leads: highLeads,
        enquiries: highConv,
        cplFormatted: cur.format(toDisplayMoney(highCplInr))
      }
    },
    mix: strat.mix,
    recommendedPkgId,
    recommendedPkg: PACKAGES[recommendedPkgId]
  };
}

export function getPackagePrice(pkgId, currencyCode = 'INR') {
  const pkg = PACKAGES[pkgId] || PACKAGES.growth;
  return currencyCode === 'USD'
    ? CURRENCIES.USD.format(pkg.priceUsd)
    : CURRENCIES.INR.format(pkg.priceInr);
}

/**
 * STRICTLY ILLUSTRATIVE DEMO DATA (Used ONLY when user explicitly views Demo Mode).
 * Never presented as real client performance or persisted as authentic records.
 */
export const DEMO_WORKSPACE = {
  isDemo: true,
  client: {
    business_name: 'Sample Demo Organisation (Illustrative)',
    contact_name: 'Demo Reviewer',
    industry: 'education',
    active_package: 'growth',
    currency: 'INR',
    status: 'active'
  },
  project: {
    title: 'Sample Website & Lead Funnel (Demo)',
    package_tier: 'growth',
    status: 'in_progress',
    target_launch_date: 'Illustrative Timeline',
    summary: 'This demonstration illustrates how authorised clients inspect verified project deliverables, approvals, files, and campaign metrics.'
  },
  tasks: [
    { id: 'demo-t1', title: 'Discovery, Sitemap & Conversion Wireframes', phase: 'Strategy', status: 'completed', description: 'Illustrative completed milestone showing scope alignment.' },
    { id: 'demo-t2', title: 'Responsive Website UI & Technical SEO Build', phase: 'Engineering', status: 'in_progress', description: 'Illustrative active build task synced from agency tracker.' },
    { id: 'demo-t3', title: 'Lead Capture Form & CRM Integration', phase: 'Conversion', status: 'review', description: 'Illustrative deliverable awaiting client verification.' },
    { id: 'demo-t4', title: 'Pre-Launch QA, Accessibility & Analytics Audit', phase: 'Launch', status: 'scheduled', description: 'Illustrative upcoming launch milestone.' }
  ],
  campaign_metrics: {
    note: 'Illustrative sample values only — Authentic Client Mode displays strictly verified database metrics or "Data unavailable".',
    period: 'Sample 30-Day Window (Illustrative)',
    actual_ad_spend: '₹50,000 (Sample)',
    actual_leads: '185 (Sample)',
    actual_cpl: '₹270 (Sample)',
    actual_conversions: '41 (Sample)'
  },
  approvals: [
    {
      id: 'demo-a1',
      title: 'Sample Homepage Design Concept (Illustrative)',
      deliverable_type: 'UI/UX Review',
      description: 'In Authentic Client Mode, clicking Approve or Request Changes writes directly to PostgreSQL and notifies the agency team.',
      status: 'pending'
    },
    {
      id: 'demo-a2',
      title: 'Sample Brand Typography & Colour Spec (Illustrative)',
      deliverable_type: 'Brand Identity',
      description: 'Demonstrates persisted approval history across devices.',
      status: 'approved'
    }
  ],
  files: [
    { id: 'demo-f1', file_name: 'Sample-Brand-Guidelines-Demo.pdf', category: 'Brand Asset', file_size_bytes: 2450000, note: 'Illustrative item — real downloads use 60-second signed private URLs.' },
    { id: 'demo-f2', file_name: 'Sample-Monthly-Report-Demo.pdf', category: 'Report', file_size_bytes: 1180000, note: 'Illustrative item — real reports are stored in private Supabase Storage.' }
  ]
};
