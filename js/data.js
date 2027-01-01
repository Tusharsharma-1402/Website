/**
 * Luma Studio — Multi-Industry Services, Packages, Lead Benchmarks & Client Dashboard Data
 * Includes realistic Cost-Per-Lead (CPL) & conversion benchmarks in INR (default) and USD.
 */

export const CURRENCIES = {
  INR: {
    code: 'INR',
    symbol: '₹',
    minBudget: 10000,
    maxBudget: 300000,
    step: 5000,
    defaultBudget: 45000,
    usdRate: 84,
    format(amount) {
      return '₹' + Math.round(amount).toLocaleString('en-IN');
    }
  },
  USD: {
    code: 'USD',
    symbol: '$',
    minBudget: 250,
    maxBudget: 10000,
    step: 250,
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
    name: 'Balanced Growth',
    desc: 'Mix of website SEO, Instagram/Meta, and Google Search for steady qualified leads.',
    cplMultiplier: 1.0,
    convMultiplier: 1.0,
    mix: { google: 42, meta: 35, website: 23 }
  },
  volume: {
    id: 'volume',
    name: 'Maximum Leads',
    desc: 'High-intent ad focus to fill inquiries, walk-ins, and calls as fast as possible.',
    cplMultiplier: 0.82,
    convMultiplier: 0.88,
    mix: { google: 32, meta: 52, website: 16 }
  },
  premium: {
    id: 'premium',
    name: 'High-Ticket Quality',
    desc: 'Targeted search & premium brand funnels focused on higher-value clients.',
    cplMultiplier: 1.28,
    convMultiplier: 1.32,
    mix: { google: 54, meta: 22, website: 24 }
  }
};

export const INDUSTRIES = {
  education: {
    id: 'education',
    name: 'Education',
    shortSub: 'Schools & Colleges',
    fullTitle: 'Schools, Colleges & Universities',
    headline: 'Fill admissions seats with a modern campus website, smart inquiry flows, and predictable parent leads.',
    summary:
      'We build high-trust school websites, smooth admission & tour booking systems, and targeted parent lead campaigns—all tracked live inside your Client Dashboard.',
    image: 'assets/images/campus-hub.jpg',
    imageCaption: 'Modern admissions hub & parent inquiry ecosystem',
    sampleClient: 'Meridian Academy',
    // Rich, saturated jewel-toned accents against warm porcelain background
    accentHex: 0x2563eb,
    secondaryHex: 0xf59e0b,
    deepHex: 0x1e3a8a,
    sceneShape: 'campus',
    leadBenchmarks: {
      cplInr: 220, // avg cost per parent admission inquiry in INR
      conversionRate: 0.24, // 24% of leads book a campus visit / counseling call
      dealValueInr: 45000, // avg annual tuition / admission value
      leadUnit: 'Admission Inquiries',
      conversionUnit: 'Campus Visits Booked'
    },
    highlights: [
      { title: 'High-Trust Admissions Website', desc: 'Clear curriculum, facilities, fee guide, and fast mobile navigation built for busy parents.' },
      { title: 'Instant Campus Visit Scheduling', desc: 'Parents book tours or request a prospectus in 30 seconds with WhatsApp & email confirmations.' },
      { title: 'Predictable Admission Leads', desc: 'Targeted Google & Instagram parent campaigns synced straight to your counselor sheet.' }
    ],
    serviceExamples: {
      website: 'Fast 5-page school or college website with department pages, events calendar, and admissions guides.',
      booking: 'Online admission inquiry form, Saturday tour calendar, and automatic counselor follow-ups.',
      branding: 'Fresh institutional colors, digital prospectus PDF, admission banners, and social post kits.',
      automation: '24/7 parent Q&A assistant on web & WhatsApp plus automated reminders before campus visits.',
      growth: 'Local Google Search & Maps ranking plus targeted admission-season lead generation.'
    },
    dashboardItems: {
      starter: [
        { id: 'ed-1', title: '5-Page School Website Design & Launch', phase: 'Website', status: 'completed', updated: '2 days ago', note: 'Home, Admissions, Academics, Campus Life, and Contact live.' },
        { id: 'ed-2', title: 'Mobile Speed & Parent UX Polish', phase: 'Performance', status: 'completed', updated: 'Yesterday', note: 'Tested cleanly across Android, iPhone, and desktop.' },
        { id: 'ed-3', title: 'Online Admission Inquiry & Lead Form', phase: 'Leads', status: 'in_progress', updated: 'Today', note: 'Connecting instant WhatsApp & email alerts for counselors.' },
        { id: 'ed-4', title: 'Google Maps & Local Search Setup', phase: 'Visibility', status: 'scheduled', updated: 'Next week', note: 'Updating photos, admission dates, and local search tags.' }
      ],
      growth: [
        { id: 'ed-5', title: 'Campus Tour Calendar & Auto-Reminders', phase: 'Booking', status: 'in_progress', updated: 'Today', note: 'Parents can pick open Saturday tour slots automatically.' },
        { id: 'ed-6', title: 'Admission Ad Creatives & Social Kit', phase: 'Design', status: 'completed', updated: '3 days ago', note: '12 ready-to-run parent lead ads & Instagram templates.' },
        { id: 'ed-7', title: '24/7 Parent Admissions Helper', phase: 'Smart Tools', status: 'scheduled', updated: 'Next week', note: 'Answers fee, transport, and curriculum questions automatically.' }
      ],
      complete: [
        { id: 'ed-8', title: 'Full Admission Lead Funnel & Retargeting', phase: 'Lead Engine', status: 'in_progress', updated: 'Today', note: 'Live Meta + Google parent lead tracking inside this dashboard.' },
        { id: 'ed-9', title: 'Monthly Lead Reports & Priority Care', phase: 'Care Plan', status: 'scheduled', updated: 'Monthly', note: 'Monthly cost-per-lead optimization and ongoing site updates.' }
      ]
    },
    approvals: [
      { id: 'app-1', title: 'Admissions Landing Page & Inquiry Form', type: 'Design Review', summary: 'Updated Grade 1–12 overview and 1-tap tour booking button.', status: 'pending' },
      { id: 'app-2', title: 'Parent Welcome WhatsApp Message', type: 'Automation', summary: 'Sent immediately after a parent requests the school prospectus.', status: 'approved' }
    ]
  },

  hospitality: {
    id: 'hospitality',
    name: 'Hospitality',
    shortSub: 'Hotels & Resorts',
    fullTitle: 'Hotels, Resorts & Boutique Stays',
    headline: 'Drive commission-free direct room bookings with sunlit web craft and high-intent traveler campaigns.',
    summary:
      'Stop losing 20% to booking apps. We design irresistible hotel websites, seamless direct reservations, and measurable traveler lead engines tracked live.',
    image: 'assets/images/hotel-light.jpg',
    imageCaption: 'Sunlit boutique stay & direct booking platform',
    sampleClient: 'Solis Coastal Stay',
    accentHex: 0xd96b27,
    secondaryHex: 0x0d9488,
    deepHex: 0x7c2d12,
    sceneShape: 'resort',
    leadBenchmarks: {
      cplInr: 310,
      conversionRate: 0.28,
      dealValueInr: 18500,
      leadUnit: 'Stay & Event Inquiries',
      conversionUnit: 'Direct Bookings'
    },
    highlights: [
      { title: 'Direct-First Hotel Website', desc: 'Sunlit room galleries, dining highlights, and transparent stay packages built to convert.' },
      { title: 'Zero-Commission Booking Flow', desc: 'Fast date & room selection with airport transfer, spa, and dinner add-ons.' },
      { title: 'Targeted Weekend & Wedding Leads', desc: 'Attract high-value weekend travelers, retreats, and destination event inquiries.' }
    ],
    serviceExamples: {
      website: 'Editorial resort website showcasing suites, dining, spa, nearby experiences, and seasonal offers.',
      booking: 'Direct reservation flow with WhatsApp concierge handoff and instant room confirmation.',
      branding: 'Calm visual identity, in-room QR guides, welcome cards, and resort ad visuals.',
      automation: 'Multilingual guest FAQ assistant, pre-arrival check-in notes, and post-stay review prompts.',
      growth: 'Google Hotel profile optimization and direct weekend-getaway lead campaigns.'
    },
    dashboardItems: {
      starter: [
        { id: 'ho-1', title: '5-Page Hotel Website & Room Showcases', phase: 'Website', status: 'completed', updated: '2 days ago', note: 'Suites, Dining, Experiences, Location, and Direct Booking ready.' },
        { id: 'ho-2', title: 'Direct Stay Inquiry & Booking Flow', phase: 'Bookings', status: 'completed', updated: 'Yesterday', note: 'Synced cleanly to your front desk inbox and calendar.' },
        { id: 'ho-3', title: 'Mobile Speed & Gallery Optimization', phase: 'Performance', status: 'in_progress', updated: 'Today', note: 'Crisp fast-loading room imagery across all phones.' },
        { id: 'ho-4', title: 'Google Maps & Direct Stay Listing', phase: 'Visibility', status: 'scheduled', updated: 'Next week', note: 'Updating direct website link and suite highlights.' }
      ],
      growth: [
        { id: 'ho-5', title: 'Spa, Transfer & Dining Add-On Upsells', phase: 'Revenue', status: 'in_progress', updated: 'Today', note: 'Let guests add airport pickup and sunset dinners easily.' },
        { id: 'ho-6', title: 'In-Room QR Guide & Digital Menu', phase: 'Design', status: 'completed', updated: '3 days ago', note: 'Wi-Fi, dining menu, and local recommendations in one scan.' },
        { id: 'ho-7', title: '24/7 Guest WhatsApp & Web Helper', phase: 'Smart Tools', status: 'scheduled', updated: 'Next week', note: 'Instant answers for check-in, family suites, and pet policy.' }
      ],
      complete: [
        { id: 'ho-8', title: 'Weekend Getaway & Retreat Lead Ads', phase: 'Lead Engine', status: 'in_progress', updated: 'Today', note: 'Targeted high-intent traveler campaigns tracked live.' },
        { id: 'ho-9', title: 'Monthly Direct Booking Reports & Care', phase: 'Care Plan', status: 'scheduled', updated: 'Monthly', note: 'Monthly ROAS review, seasonal offers, and priority updates.' }
      ]
    },
    approvals: [
      { id: 'app-1', title: 'Ocean Suite Page & Direct Offer Banner', type: 'Website Review', summary: 'Updated suite pricing cards and complimentary breakfast badge.', status: 'pending' },
      { id: 'app-2', title: 'Pre-Arrival Guest Welcome Note', type: 'Automation', summary: 'Sent 24 hours before check-in with map pin and dining menu.', status: 'approved' }
    ]
  },

  cafes: {
    id: 'cafes',
    name: 'Cafés',
    shortSub: 'Cafés, Bakeries & Dining',
    fullTitle: 'Cafés, Bakeries & Artisanal Dining',
    headline: 'Turn local coffee lovers into daily regulars with an appetizing website, QR menus, and local footfall campaigns.',
    summary:
      'From visual digital menus and table bookings to hyper-local Instagram & Google Maps campaigns—see every reservation, order, and deliverable live.',
    image: 'assets/images/cafe-light.jpg',
    imageCaption: 'Warm specialty café website, QR menu & local growth',
    sampleClient: 'Sunbeam Coffee & Bakehouse',
    accentHex: 0xc2410c,
    secondaryHex: 0xd97706,
    deepHex: 0x7c2d12,
    sceneShape: 'cafe',
    leadBenchmarks: {
      cplInr: 95,
      conversionRate: 0.42,
      dealValueInr: 1200,
      leadUnit: 'Table & Catering Leads',
      conversionUnit: 'Confirmed Visits / Orders'
    },
    highlights: [
      { title: 'Appetizing Visual Menu & Story', desc: 'Clean mobile menu with signature drinks, pastries, dietary tags, and one-tap directions.' },
      { title: 'Quick Table & Pickup Ordering', desc: 'Let regulars pre-order morning coffee or book weekend brunch tables effortlessly.' },
      { title: 'Hyper-Local Footfall & Catering Leads', desc: 'Show up first on Google Maps & local Instagram feeds within 5 km of your café.' }
    ],
    serviceExamples: {
      website: 'Bright, appetizing café website featuring signature drinks, bakery items, hours, and map pin.',
      booking: 'Weekend table reservation flow, morning pickup ordering, and private catering inquiry form.',
      branding: 'Warm café identity, printable QR table stands, coffee bag labels, and Instagram reels/post kits.',
      automation: 'Instant WhatsApp replies for hours, vegan options, table availability, and review requests.',
      growth: 'Local "best café near me" Google Maps ranking plus geo-targeted neighborhood offers.'
    },
    dashboardItems: {
      starter: [
        { id: 'ca-1', title: 'Café Website & Mobile Visual Menu', phase: 'Website', status: 'completed', updated: '2 days ago', note: 'Coffee, Pastries, Brunch, Story, and Visit Us live.' },
        { id: 'ca-2', title: 'Print-Ready Table QR Stands', phase: 'Design', status: 'completed', updated: 'Yesterday', note: 'Clean cream & terracotta QR cards ready for tables.' },
        { id: 'ca-3', title: 'Table Booking & Catering Inquiry Form', phase: 'Leads', status: 'in_progress', updated: 'Today', note: 'Instant alerts for weekend brunch & event inquiries.' },
        { id: 'ca-4', title: 'Google Maps Menu & Local Ranking', phase: 'Visibility', status: 'scheduled', updated: 'Next week', note: 'Refreshing photos, popular items, and local keywords.' }
      ],
      growth: [
        { id: 'ca-5', title: 'Morning Pickup & Bean Bag Store', phase: 'Ordering', status: 'in_progress', updated: 'Today', note: 'Skip-the-line pickup slots & whole-bean checkout.' },
        { id: 'ca-6', title: 'Seasonal Drinks Social & Reel Kit', phase: 'Design', status: 'completed', updated: '3 days ago', note: '10 warm seasonal menu graphics ready to post.' },
        { id: 'ca-7', title: 'WhatsApp Quick-Reply & Review Helper', phase: 'Smart Tools', status: 'scheduled', updated: 'Next week', note: 'Answers timing/allergen questions and invites 5-star reviews.' }
      ],
      complete: [
        { id: 'ca-8', title: '5 km Neighborhood Footfall & Catering Ads', phase: 'Lead Engine', status: 'in_progress', updated: 'Today', note: 'Live local Instagram & Maps campaigns tracked daily.' },
        { id: 'ca-9', title: 'Monthly Seasonal Menu Swaps & Care', phase: 'Care Plan', status: 'scheduled', updated: 'Monthly', note: 'Fast menu updates, loyalty promos, and monthly reports.' }
      ]
    },
    approvals: [
      { id: 'app-1', title: 'Spring Matcha & Pastry Menu Layout', type: 'Menu Review', summary: 'Updated seasonal drinks, prices, and vegan badges.', status: 'pending' },
      { id: 'app-2', title: 'Printable Table QR Cards PDF', type: 'Brand Asset', summary: 'Ready for print with direct Google Review link included.', status: 'approved' }
    ]
  },

  healthcare: {
    id: 'healthcare',
    name: 'Healthcare',
    shortSub: 'Clinics & Wellness',
    fullTitle: 'Clinics, Dental & Wellness Studios',
    headline: 'Earn immediate patient trust and keep your appointment calendar steadily booked.',
    summary:
      'We build calm, reassuring clinic websites, effortless online appointment booking, and ethical local patient lead campaigns—with every metric tracked clearly.',
    image: 'assets/images/campus-hub.jpg',
    imageCaption: 'Calm clinic website & patient booking ecosystem',
    sampleClient: 'Verve Wellness Clinic',
    accentHex: 0x0f766e,
    secondaryHex: 0x0284c7,
    deepHex: 0x134e4a,
    sceneShape: 'wellness',
    leadBenchmarks: {
      cplInr: 185,
      conversionRate: 0.36,
      dealValueInr: 4800,
      leadUnit: 'Patient Inquiries',
      conversionUnit: 'Booked Consultations'
    },
    highlights: [
      { title: 'Reassuring Clinic & Doctor Pages', desc: 'Clear doctor credentials, plain-language treatment steps, and warm clinic photos.' },
      { title: 'Frictionless Online Appointments', desc: 'Patients choose their doctor and slot online with automated reminders.' },
      { title: 'Local High-Intent Patient Leads', desc: 'Appear first when nearby patients search for trusted dental, skin, or wellness care.' }
    ],
    serviceExamples: {
      website: 'Clean, accessible clinic website with treatments, doctor profiles, transparent info, and directions.',
      booking: 'Doctor-wise online appointment booking with quick pre-visit patient forms.',
      branding: 'Calm visual identity, care instruction sheets, clinic signage, and educational social posts.',
      automation: '24-hour SMS/WhatsApp reminders, easy rescheduling, and polite feedback requests.',
      growth: 'High-trust Google Maps & Search campaigns for local specialty consultations.'
    },
    dashboardItems: {
      starter: [
        { id: 'he-1', title: 'Clinic Website & Treatment Guides', phase: 'Website', status: 'completed', updated: '2 days ago', note: 'Clear, reassuring pages for every core treatment.' },
        { id: 'he-2', title: 'Doctor Profiles & Trust Credentials', phase: 'Content', status: 'completed', updated: 'Yesterday', note: 'Formatted degrees, timings, and patient reviews cleanly.' },
        { id: 'he-3', title: 'Online Consultation Booking Flow', phase: 'Booking', status: 'in_progress', updated: 'Today', note: 'Connecting appointment requests to reception.' },
        { id: 'he-4', title: 'Google Maps & Local Clinic SEO', phase: 'Visibility', status: 'scheduled', updated: 'Next week', note: 'Optimizing specialty treatments and clinic timings.' }
      ],
      growth: [
        { id: 'he-5', title: 'Mobile Pre-Visit Intake Form', phase: 'Patient Flow', status: 'in_progress', updated: 'Today', note: 'Cuts reception waiting time for new patients.' },
        { id: 'he-6', title: 'Automated 24-Hr Visit Reminders', phase: 'Smart Tools', status: 'completed', updated: '3 days ago', note: 'Reduces no-shows with polite one-tap confirmation.' },
        { id: 'he-7', title: 'Patient Care Guides & Clinic Kit', phase: 'Design', status: 'scheduled', updated: 'Next week', note: 'Clean post-treatment care PDFs and social cards.' }
      ],
      complete: [
        { id: 'he-8', title: 'Local Specialty Patient Lead Campaigns', phase: 'Lead Engine', status: 'in_progress', updated: 'Today', note: 'High-intent Google Search consultation campaigns live.' },
        { id: 'he-9', title: 'Monthly Consultation Reports & Care', phase: 'Care Plan', status: 'scheduled', updated: 'Monthly', note: 'Monthly booking summary and ongoing clinic updates.' }
      ]
    },
    approvals: [
      { id: 'app-1', title: 'Dental & Preventive Care Page', type: 'Content Review', summary: 'Simplified treatment overview and patient FAQ.', status: 'pending' },
      { id: 'app-2', title: 'Appointment Reminder Template', type: 'Patient Care', summary: 'Warm 24-hour reminder with parking instructions.', status: 'approved' }
    ]
  },

  retail: {
    id: 'retail',
    name: 'Retail',
    shortSub: 'Shops & Boutiques',
    fullTitle: 'Boutiques, D2C & Lifestyle Brands',
    headline: 'Turn casual scrollers into loyal buyers with a fast 3D-enhanced store and profitable ad funnels.',
    summary:
      'We build crisp online storefronts, interactive 3D hero showcases, cohesive packaging visuals, and trackable buyer lead & sales campaigns.',
    image: 'assets/images/studio-light.jpg',
    imageCaption: 'Modern boutique storefront & D2C growth studio',
    sampleClient: 'Milo Goods & Studio',
    accentHex: 0xbe185d,
    secondaryHex: 0xf59e0b,
    deepHex: 0x831843,
    sceneShape: 'boutique',
    leadBenchmarks: {
      cplInr: 140,
      conversionRate: 0.31,
      dealValueInr: 3400,
      leadUnit: 'Shopper Inquiries & Carts',
      conversionUnit: 'Completed Orders'
    },
    highlights: [
      { title: 'Fast, Joyful Online Storefront', desc: 'Clean collections, crisp zoom galleries, and frictionless 2-step mobile checkout.' },
      { title: '3D Signature Product Highlights', desc: 'Interactive hero pieces shoppers can spin and admire up close.' },
      { title: 'Trackable Shopper Growth Engine', desc: 'Instagram, Google Shopping, and WhatsApp restock alerts built for repeat orders.' }
    ],
    serviceExamples: {
      website: 'High-converting online store with curated collections, size guides, and instant UPI/card checkout.',
      booking: 'Smooth cart checkout, gift-wrap add-ons, and private boutique styling appointments.',
      branding: 'Distinctive visual palette, packaging mockups, thank-you cards, and collection launch creatives.',
      automation: 'Order tracking alerts, size/gift helper, and gentle abandoned-cart recovery.',
      growth: 'Meta catalog ads, Google Shopping feed, and seasonal collection launch campaigns.'
    },
    dashboardItems: {
      starter: [
        { id: 're-1', title: 'Boutique Storefront & Collections', phase: 'Website', status: 'completed', updated: '2 days ago', note: 'Home, New Arrivals, Collections, and Cart live.' },
        { id: 're-2', title: 'Fast Mobile UPI & Card Checkout', phase: 'Commerce', status: 'completed', updated: 'Yesterday', note: 'Tested end-to-end payment and order confirmations.' },
        { id: 're-3', title: 'Product Cards & Clear Size Guide', phase: 'Design', status: 'in_progress', updated: 'Today', note: 'Adding fit guidance and fabric care highlights.' },
        { id: 're-4', title: 'Store SEO & Google Listing', phase: 'Visibility', status: 'scheduled', updated: 'Next week', note: 'Product schema and clean search previews.' }
      ],
      growth: [
        { id: 're-5', title: 'Interactive 3D Signature Showcase', phase: '3D Craft', status: 'in_progress', updated: 'Today', note: 'Rotatable 3D hero piece for your flagship item.' },
        { id: 're-6', title: 'Packaging & Thank-You Card Kit', phase: 'Design', status: 'completed', updated: '3 days ago', note: 'Print-ready box sleeve and QR care card.' },
        { id: 're-7', title: 'WhatsApp Size & Gift Assistant', phase: 'Smart Tools', status: 'scheduled', updated: 'Next week', note: 'Helps shoppers pick sizes and gifts quickly.' }
      ],
      complete: [
        { id: 're-8', title: 'Instagram Catalog & Cart Recovery Flows', phase: 'Lead Engine', status: 'in_progress', updated: 'Today', note: 'Live ROAS and order tracking inside this dashboard.' },
        { id: 're-9', title: 'Monthly Collection Drops & Store Care', phase: 'Care Plan', status: 'scheduled', updated: 'Monthly', note: 'Fresh launch banners and monthly growth reports.' }
      ]
    },
    approvals: [
      { id: 'app-1', title: 'New Season Collection Hero', type: 'Storefront Review', summary: 'Updated blush palette and quick-add buttons.', status: 'pending' },
      { id: 'app-2', title: 'Thank-You Insert Card PDF', type: 'Packaging', summary: 'Print-ready card with repeat-buyer discount QR.', status: 'approved' }
    ]
  },

  architecture: {
    id: 'architecture',
    name: 'Real Estate',
    shortSub: 'Homes & Developers',
    fullTitle: 'Real Estate Developers & Studios',
    headline: 'Generate qualified site visits with crisp property showcases, instant brochures, and verified buyer funnels.',
    summary:
      'We create high-trust project websites, clean floorplan filters, instant WhatsApp brochure delivery, and targeted buyer lead campaigns tracked live.',
    image: 'assets/images/hotel-light.jpg',
    imageCaption: 'Modern residence showcase & verified buyer lead hub',
    sampleClient: 'Aurelia Residences',
    accentHex: 0xb45309,
    secondaryHex: 0x0f766e,
    deepHex: 0x78350f,
    sceneShape: 'spaces',
    leadBenchmarks: {
      cplInr: 480,
      conversionRate: 0.18,
      dealValueInr: 250000, // avg commission/margin contribution or booking token value
      leadUnit: 'Verified Buyer Leads',
      conversionUnit: 'Booked Site Visits'
    },
    highlights: [
      { title: 'Clean Project & Floorplan Hub', desc: 'Buyers filter 2BHK, 3BHK, and penthouse layouts clearly without messy PDFs.' },
      { title: 'Instant Brochure & Site-Visit Flow', desc: 'OTP/verified buyer inquiries receive the brochure instantly and book a site visit.' },
      { title: 'Qualified Local & NRI Buyer Leads', desc: 'High-intent Google & Meta property campaigns tracked transparently by cost per visit.' }
    ],
    serviceExamples: {
      website: 'Project showcase site with residence configurations, amenities, neighborhood map, and progress updates.',
      booking: 'Private site-visit scheduler, instant brochure download, and sales CRM lead routing.',
      branding: 'Refined architectural identity, shareable digital brochure PDF, and ad creatives.',
      automation: '24/7 buyer FAQ assistant answering carpet area, RERA details, and possession timeline.',
      growth: 'High-intent property search & retargeting campaigns for local and NRI buyers.'
    },
    dashboardItems: {
      starter: [
        { id: 'ar-1', title: 'Project Website & Amenities Showcase', phase: 'Website', status: 'completed', updated: '2 days ago', note: 'Overview, Floorplans, Amenities, Location, and Contact live.' },
        { id: 'ar-2', title: 'Interactive Floorplan Filter Tabs', phase: 'Experience', status: 'completed', updated: 'Yesterday', note: 'Easy comparison across 2BHK, 3BHK, and Duplexes.' },
        { id: 'ar-3', title: 'Site-Visit Booking & Brochure Funnel', phase: 'Leads', status: 'in_progress', updated: 'Today', note: 'Routing verified buyer leads directly to your sales desk.' },
        { id: 'ar-4', title: 'Neighborhood Map & Local SEO', phase: 'Visibility', status: 'scheduled', updated: 'Next week', note: 'Highlighting schools, metro links, and landmarks.' }
      ],
      growth: [
        { id: 'ar-5', title: 'Live Unit Availability & Price Sheet', phase: 'Sales Tools', status: 'in_progress', updated: 'Today', note: 'Easy-to-update availability table for buyers.' },
        { id: 'ar-6', title: 'Shareable Digital Brochure & Ad Kit', phase: 'Design', status: 'completed', updated: '3 days ago', note: 'Clean mobile PDF dossier and property lead creatives.' },
        { id: 'ar-7', title: '24/7 Buyer FAQ & Visit Helper', phase: 'Smart Tools', status: 'scheduled', updated: 'Next week', note: 'Answers carpet area, possession date, and payment schedule.' }
      ],
      complete: [
        { id: 'ar-8', title: 'Verified Buyer Google & Meta Lead Engine', phase: 'Lead Engine', status: 'in_progress', updated: 'Today', note: 'Live buyer leads and site-visit count tracked here.' },
        { id: 'ar-9', title: 'Monthly Construction Feed & Lead Reports', phase: 'Care Plan', status: 'scheduled', updated: 'Monthly', note: 'Monthly site progress updates and CPL optimization.' }
      ]
    },
    approvals: [
      { id: 'app-1', title: '3BHK Floorplan Comparison Cards', type: 'Website Review', summary: 'Updated carpet area callouts and instant brochure CTA.', status: 'pending' },
      { id: 'app-2', title: 'Shareable Digital Brochure v2', type: 'Brand Asset', summary: 'Polished amenities spread ready for WhatsApp sharing.', status: 'approved' }
    ]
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

export const CORE_SERVICES = [
  {
    id: 'website',
    title: 'Modern 3D-Enhanced Websites',
    tag: 'Foundation',
    summary: 'Fast, light, mobile-first websites with crisp interactive 3D visuals that earn instant trust.'
  },
  {
    id: 'booking',
    title: 'Online Booking, Ordering & Menus',
    tag: 'Conversions',
    summary: 'Direct hotel bookings, café pickup & table reservations, school tours, or clinic appointments.'
  },
  {
    id: 'branding',
    title: 'Brand Design & Visual Identity',
    tag: 'Aesthetics',
    summary: 'Cohesive logos, colors, QR menus, brochures, and high-performing ad & social templates.'
  },
  {
    id: 'automation',
    title: 'Smart 24/7 Helper & Follow-Ups',
    tag: 'Time Saver',
    summary: 'Instant WhatsApp & website replies plus automated reminders so zero leads go cold.'
  },
  {
    id: 'growth',
    title: 'Lead Generation & Ongoing Care',
    tag: 'ROI Engine',
    summary: 'Google Maps, Search & Instagram lead campaigns tracked live in your Client Dashboard.'
  }
];

export const PACKAGES = {
  starter: {
    id: 'starter',
    name: 'Starter',
    badge: 'Best for launching cleanly',
    priceInr: 29999,
    priceUsd: 990,
    timeline: '2–3 Weeks',
    recommendedMaxInr: 35000,
    summary: 'A bright, modern 5-page website, lead capture form, local Google setup, and your live Client Dashboard.',
    layerCount: 2,
    features: [
      'Custom 5-page modern website with light 3D hero',
      'Mobile speed & local Google Maps setup',
      'Online inquiry, menu, or booking form setup',
      'WhatsApp & email instant lead notifications',
      'Live Client Dashboard link to track every step'
    ],
    sharedFiles: [
      { name: 'Live Staging Website Preview', type: 'Web Link', updated: 'Updated today' },
      { name: 'Website Launch & SEO Checklist', type: 'Progress Doc', updated: 'Updated yesterday' }
    ]
  },
  growth: {
    id: 'growth',
    name: 'Growth',
    badge: 'Most Popular',
    priceInr: 59999,
    priceUsd: 1950,
    timeline: '4–5 Weeks',
    recommendedMaxInr: 120000,
    summary: 'Complete website, online booking/ordering, cohesive brand & ad creatives, and a 24/7 smart assistant.',
    layerCount: 4,
    features: [
      'Everything included in Starter',
      'Full online booking, ordering, or tour calendar',
      'Brand kit, QR cards & 12 social/ad templates',
      '24/7 smart website & WhatsApp lead helper',
      'Live Client Dashboard with one-click approvals'
    ],
    sharedFiles: [
      { name: 'Live Staging Website Preview', type: 'Web Link', updated: 'Updated today' },
      { name: 'Brand Kit & 12 Lead Ad Creatives (ZIP)', type: 'Brand Assets', updated: '3 days ago' },
      { name: 'QR Stands & Printable Templates (PDF)', type: 'Print Ready', updated: 'Yesterday' }
    ]
  },
  complete: {
    id: 'complete',
    name: 'Complete Partner',
    badge: 'Full Lead & Studio Engine',
    priceInr: 99999,
    priceUsd: 3400,
    timeline: '6–7 Weeks + Monthly Care',
    recommendedMaxInr: Infinity,
    summary: 'End-to-end website, managed Google & Instagram lead engine, retargeting, and monthly live ROI reporting.',
    layerCount: 5,
    features: [
      'Everything included in Growth',
      'Managed Google Search & Instagram lead campaigns',
      'Automated follow-up & review generation flows',
      'Priority monthly updates, banners & A/B testing',
      'Live Client Dashboard with real-time Lead & ROI tracker'
    ],
    sharedFiles: [
      { name: 'Live Staging Website Preview', type: 'Web Link', updated: 'Updated today' },
      { name: 'Brand Kit & Lead Ad Creatives (ZIP)', type: 'Brand Assets', updated: '3 days ago' },
      { name: 'QR Stands & Printable Templates (PDF)', type: 'Print Ready', updated: 'Yesterday' },
      { name: 'Monthly Leads, CPL & ROI Report', type: 'Analytics PDF', updated: 'Auto-updated monthly' }
    ]
  }
};

export const PACKAGE_ORDER = ['starter', 'growth', 'complete'];

/**
 * Computes realistic monthly lead projections for a given industry, budget, currency, and strategy.
 */
export function calculateLeadForecast(industryId, budgetAmount, currencyCode = 'INR', strategyId = 'balanced') {
  const ind = INDUSTRIES[industryId] || INDUSTRIES.education;
  const cur = CURRENCIES[currencyCode] || CURRENCIES.INR;
  const strat = STRATEGIES[strategyId] || STRATEGIES.balanced;
  const bench = ind.leadBenchmarks;

  // Convert budget to INR internally for unified benchmark math
  const budgetInr = currencyCode === 'USD' ? budgetAmount * CURRENCIES.INR.usdRate : budgetAmount;

  // Gentle efficiency improvement at moderate-to-higher budgets (better optimization data)
  const scaleEfficiency = budgetInr >= 150000 ? 0.9 : budgetInr >= 60000 ? 0.95 : 1.0;

  const effectiveCplInr = Math.max(45, bench.cplInr * strat.cplMultiplier * scaleEfficiency);
  const midLeads = Math.max(8, Math.round(budgetInr / effectiveCplInr));
  const minLeads = Math.max(5, Math.round(midLeads * 0.85));
  const maxLeads = Math.round(midLeads * 1.18);

  const convRate = Math.min(0.65, bench.conversionRate * strat.convMultiplier);
  const conversions = Math.max(2, Math.round(midLeads * convRate));
  const reach = Math.round(midLeads * 48);

  const estRevenueInr = conversions * bench.dealValueInr;
  const estRevenueDisplay = currencyCode === 'USD' ? estRevenueInr / CURRENCIES.INR.usdRate : estRevenueInr;
  const cplDisplay = currencyCode === 'USD' ? effectiveCplInr / CURRENCIES.INR.usdRate : effectiveCplInr;
  const roiRatio = Math.max(1.4, Math.min(18, estRevenueInr / Math.max(1, budgetInr)));

  const channelLeads = {
    google: Math.round((midLeads * strat.mix.google) / 100),
    meta: Math.round((midLeads * strat.mix.meta) / 100),
    website: Math.max(2, midLeads - Math.round((midLeads * strat.mix.google) / 100) - Math.round((midLeads * strat.mix.meta) / 100))
  };

  let recommendedPkgId = 'starter';
  if (budgetInr >= 110000) recommendedPkgId = 'complete';
  else if (budgetInr >= 35000) recommendedPkgId = 'growth';

  return {
    industry: ind,
    currency: cur,
    strategy: strat,
    budgetAmount,
    budgetFormatted: cur.format(budgetAmount),
    minLeads,
    midLeads,
    maxLeads,
    conversions,
    reach,
    cplDisplay,
    cplFormatted: cur.format(cplDisplay),
    estRevenueFormatted: cur.format(estRevenueDisplay),
    roiText: `${roiRatio.toFixed(1)}×`,
    channelLeads,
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

export function getDashboardDeliverables(industryId, packageId) {
  const ind = INDUSTRIES[industryId] || INDUSTRIES.education;
  const items = [];
  const tiers = packageId === 'complete'
    ? ['starter', 'growth', 'complete']
    : packageId === 'growth'
      ? ['starter', 'growth']
      : ['starter'];

  tiers.forEach((tier) => {
    (ind.dashboardItems[tier] || []).forEach((item) => {
      items.push({ ...item, tier });
    });
  });

  const locked = [];
  const higherTiers = packageId === 'starter'
    ? ['growth', 'complete']
    : packageId === 'growth'
      ? ['complete']
      : [];

  higherTiers.forEach((tier) => {
    (ind.dashboardItems[tier] || []).forEach((item) => {
      locked.push({ ...item, tier });
    });
  });

  return { items, locked };
}
