/**
 * Luma Studio — Services, Packages, Multi-Industry & Client Dashboard Data
 * Drives all 5 pages: Home, Services, Packages, Client Dashboard, and Get Started.
 */

export const INDUSTRIES = {
  education: {
    id: 'education',
    name: 'Education',
    shortSub: 'Schools & Colleges',
    fullTitle: 'For Schools, Colleges & Universities',
    headline: 'A warm, clear digital presence that helps families choose your institution with confidence.',
    summary:
      'We build modern websites, smooth online admission inquiry flows, brand visuals, and smart 24/7 parent support—all tracked cleanly in your live client dashboard.',
    image: 'assets/images/campus-hub.jpg',
    imageCaption: 'Modern school & college digital ecosystem',
    sampleClient: 'Meridian Academy',
    accentHex: 0x5c90e0,
    pastelHex: 0xdce9fc,
    sceneShape: 'campus',
    highlights: [
      { title: 'Modern Admissions Website', desc: 'Clear program pages, fee guides, faculty highlights, and fast mobile navigation for parents.' },
      { title: 'Online Inquiry & Visit Booking', desc: 'Parents can book a campus visit or request a prospectus in seconds with automatic confirmations.' },
      { title: '24/7 Parent & Student Helper', desc: 'Friendly chat replies for admissions dates, transport routes, and course questions anytime.' }
    ],
    serviceExamples: {
      website: 'Multi-page school or college website with clean department pages, events calendar, and photo galleries.',
      booking: 'Online admission inquiry form, campus tour scheduler, and automatic counselor notifications.',
      branding: 'Fresh digital color palette, admission brochure templates, social post designs, and welcome kits.',
      automation: '24/7 parent Q&A assistant on web & WhatsApp plus automatic reminder messages before campus visits.',
      growth: 'Local Google Search & Maps visibility so families searching for top schools find you first.'
    },
    dashboardItems: {
      starter: [
        { id: 'ed-1', title: '5-Page School Website Design & Build', phase: 'Website', status: 'completed', updated: '2 days ago', note: 'Home, Admissions, Academics, Campus Life, and Contact live on staging.' },
        { id: 'ed-2', title: 'Mobile & Fast-Load Optimization', phase: 'Performance', status: 'completed', updated: 'Yesterday', note: 'Tested across iPhone, Android, and desktop screens.' },
        { id: 'ed-3', title: 'Online Admission Inquiry Form', phase: 'Admissions', status: 'in_progress', updated: 'Today', note: 'Connecting instant email alerts to your admissions office.' },
        { id: 'ed-4', title: 'Google Maps & Search Setup', phase: 'Visibility', status: 'scheduled', updated: 'Next week', note: 'Updating school hours, photos, and local search keywords.' }
      ],
      growth: [
        { id: 'ed-5', title: 'Campus Tour Calendar & Auto-Reminders', phase: 'Booking', status: 'in_progress', updated: 'Today', note: 'Parents can pick open Saturday tour times automatically.' },
        { id: 'ed-6', title: 'Brand Colors, Fonts & Social Templates', phase: 'Design', status: 'completed', updated: '3 days ago', note: '12 ready-to-use Instagram & circular announcement templates uploaded.' },
        { id: 'ed-7', title: '24/7 Parent Admissions Helper', phase: 'Smart Tools', status: 'scheduled', updated: 'Next week', note: 'Trained on your verified prospectus, fees, and academic calendar.' }
      ],
      complete: [
        { id: 'ed-8', title: 'Student & Parent Notice Portal', phase: 'Portal', status: 'in_progress', updated: 'Today', note: 'Clean announcements, circulars, and calendar board.' },
        { id: 'ed-9', title: 'Monthly Content Updates & Analytics Report', phase: 'Care Plan', status: 'scheduled', updated: 'Monthly', note: 'Ongoing event updates, backups, and inquiry tracking every month.' }
      ]
    },
    approvals: [
      { id: 'app-1', title: 'Admissions Page Layout & Copy', type: 'Design Review', summary: 'Updated Grade 1–12 overview and scholarship FAQ section.', status: 'pending' },
      { id: 'app-2', title: 'Parent Welcome Email Template', type: 'Automation', summary: 'Friendly confirmation sent immediately after a tour is booked.', status: 'approved' }
    ]
  },

  hospitality: {
    id: 'hospitality',
    name: 'Hospitality',
    shortSub: 'Hotels & Resorts',
    fullTitle: 'For Hotels, Resorts & Boutique Stays',
    headline: 'Turn curious travelers into direct room bookings with a bright, welcoming digital experience.',
    summary:
      'We craft sunlit hotel websites, seamless direct reservation flows, guest messaging tools, and consistent brand styling—with every deliverable tracked transparently.',
    image: 'assets/images/hotel-light.jpg',
    imageCaption: 'Sunlit boutique stay website & direct booking experience',
    sampleClient: 'Solis Coastal Stay',
    accentHex: 0xe38b54,
    pastelHex: 0xfdebd9,
    sceneShape: 'resort',
    highlights: [
      { title: 'High-Trust Hotel & Suite Showcase', desc: 'Crisp room galleries, clear amenities, and sunlit storytelling that inspire direct bookings.' },
      { title: 'Commission-Free Direct Reservations', desc: 'Smooth date & room selection connected cleanly to your booking system.' },
      { title: 'Warm Multilingual Guest Concierge', desc: 'Answers check-in, airport pickup, dining, and local activity questions automatically.' }
    ],
    serviceExamples: {
      website: 'Editorial hotel website showcasing rooms, dining, spa, nearby experiences, and seasonal packages.',
      booking: 'Direct room inquiry & reservation engine with add-ons like airport transfers and breakfast.',
      branding: 'Refined digital identity, welcome cards, in-room QR guides, and calm photography direction.',
      automation: 'Pre-arrival welcome messages, multilingual guest FAQ helper, and post-stay review requests.',
      growth: 'Google Hotel visibility and direct-booking optimization to reduce OTA commission dependency.'
    },
    dashboardItems: {
      starter: [
        { id: 'ho-1', title: '5-Page Hotel Website & Room Galleries', phase: 'Website', status: 'completed', updated: '2 days ago', note: 'Suites, Dining, Experiences, Location, and Booking pages ready.' },
        { id: 'ho-2', title: 'Direct Inquiry & Reservation Setup', phase: 'Bookings', status: 'completed', updated: 'Yesterday', note: 'Connected smoothly to your front-desk inbox and booking calendar.' },
        { id: 'ho-3', title: 'Mobile Speed & Photo Optimization', phase: 'Performance', status: 'in_progress', updated: 'Today', note: 'Optimizing high-resolution suite photos for instant loading.' },
        { id: 'ho-4', title: 'Google Maps & Local Stay Profile', phase: 'Visibility', status: 'scheduled', updated: 'Next week', note: 'Refreshing descriptions, room tags, and direct booking link.' }
      ],
      growth: [
        { id: 'ho-5', title: 'Spa, Airport Pickup & Dining Add-Ons', phase: 'Upsells', status: 'in_progress', updated: 'Today', note: 'Guests can request transfers and sunset tables during booking.' },
        { id: 'ho-6', title: 'In-Room QR Guide & Digital Menu', phase: 'Design', status: 'completed', updated: '3 days ago', note: 'Clean guest guide for Wi-Fi, room service, and local tips.' },
        { id: 'ho-7', title: '24/7 Multilingual Guest Helper', phase: 'Smart Tools', status: 'scheduled', updated: 'Next week', note: 'Instant replies for check-in times, parking, and family stays.' }
      ],
      complete: [
        { id: 'ho-8', title: 'Seasonal Offer Campaigns & Direct Promo Pages', phase: 'Growth', status: 'in_progress', updated: 'Today', note: 'Weekend getaway and holiday stay landing templates ready.' },
        { id: 'ho-9', title: 'Monthly Booking Insights & Priority Care', phase: 'Care Plan', status: 'scheduled', updated: 'Monthly', note: 'Monthly conversion summary and unlimited seasonal updates.' }
      ]
    },
    approvals: [
      { id: 'app-1', title: 'Ocean Suite Page & Gallery Order', type: 'Website Review', summary: 'Updated suite highlights, sunrise photos, and direct book CTA.', status: 'pending' },
      { id: 'app-2', title: 'Pre-Arrival Welcome Note', type: 'Guest Experience', summary: 'Sent 24 hours before check-in with directions and dining menu.', status: 'approved' }
    ]
  },

  cafes: {
    id: 'cafes',
    name: 'Cafés',
    shortSub: 'Cafés, Bakeries & Dining',
    fullTitle: 'For Cafés, Bakeries & Cozy Dining',
    headline: 'A sweet, irresistible website and digital menu that brings more regulars through your doors.',
    summary:
      'From visual digital menus and quick pickup ordering to table bookings and cozy brand design—see every piece of work we deliver for your café in one live dashboard.',
    image: 'assets/images/cafe-light.jpg',
    imageCaption: 'Warm specialty café website, menu & ordering system',
    sampleClient: 'Sunbeam Coffee & Bakehouse',
    accentHex: 0xd4765b,
    pastelHex: 0xfce7df,
    sceneShape: 'cafe',
    highlights: [
      { title: 'Appetizing Visual Menu & Story', desc: 'Clean mobile-first menu with dietary tags, seasonal specials, and your café story.' },
      { title: 'Quick Table & Pickup Ordering', desc: 'Let morning regulars pre-order coffee or book a weekend brunch table in two taps.' },
      { title: 'Cohesive Café Brand & QR Cards', desc: 'Matching colors, table QR stands, loyalty prompts, and fresh social media graphics.' }
    ],
    serviceExamples: {
      website: 'Bright, appetizing café website featuring signature drinks, bakery items, hours, and directions.',
      booking: 'Easy table reservation widget, morning pickup pre-order menu, and catering inquiry form.',
      branding: 'Sweet visual identity, printable QR table menus, coffee bag labels, and Instagram templates.',
      automation: 'Instant replies for hours, vegan/gluten-free options, party bookings, and automatic review invites.',
      growth: 'Local "best café near me" SEO and Google Maps menu integration to attract daily walk-ins.'
    },
    dashboardItems: {
      starter: [
        { id: 'ca-1', title: 'Café Website & Interactive Digital Menu', phase: 'Website', status: 'completed', updated: '2 days ago', note: 'Coffee, Pastries, Brunch, Story, and Visit Us pages live.' },
        { id: 'ca-2', title: 'QR Table Menu Design (Print Ready)', phase: 'Design', status: 'completed', updated: 'Yesterday', note: 'Clean QR stand cards ready to place on every table.' },
        { id: 'ca-3', title: 'Table Booking & Catering Form', phase: 'Bookings', status: 'in_progress', updated: 'Today', note: 'Setting up instant notifications for group brunch requests.' },
        { id: 'ca-4', title: 'Google Maps Menu & Local SEO', phase: 'Visibility', status: 'scheduled', updated: 'Next week', note: 'Adding menu highlights, fresh photos, and opening hours.' }
      ],
      growth: [
        { id: 'ca-5', title: 'Online Pickup & Coffee Bean Shop', phase: 'Ordering', status: 'in_progress', updated: 'Today', note: 'Skip-the-line morning pickup & whole-bean bag checkout.' },
        { id: 'ca-6', title: 'Monthly Seasonal Menu & Social Kit', phase: 'Design', status: 'completed', updated: '3 days ago', note: '10 warm café story & post templates for new drinks.' },
        { id: 'ca-7', title: 'WhatsApp & Web Quick-Reply Helper', phase: 'Smart Tools', status: 'scheduled', updated: 'Next week', note: 'Answers allergen, parking, and table availability questions.' }
      ],
      complete: [
        { id: 'ca-8', title: 'Loyalty Punch Card & Regulars Club', phase: 'Retention', status: 'in_progress', updated: 'Today', note: 'Simple digital coffee rewards that keep regulars returning.' },
        { id: 'ca-9', title: 'Ongoing Menu Swaps & Monthly Care', phase: 'Care Plan', status: 'scheduled', updated: 'Monthly', note: 'Fast updates for seasonal pastries, events, and promos.' }
      ]
    },
    approvals: [
      { id: 'app-1', title: 'Spring Drinks & Pastry Menu Page', type: 'Menu Review', summary: 'Updated iced matcha, cardamom bun, and allergen icons.', status: 'pending' },
      { id: 'app-2', title: 'Printable Table QR Cards', type: 'Brand Asset', summary: 'Cream & terracotta print PDF ready for your local printer.', status: 'approved' }
    ]
  },

  healthcare: {
    id: 'healthcare',
    name: 'Healthcare',
    shortSub: 'Clinics & Wellness',
    fullTitle: 'For Clinics, Dental & Wellness Studios',
    headline: 'A calm, trustworthy website that makes booking care effortless for every patient.',
    summary:
      'We design reassuring clinic websites, simple online appointment booking, clear treatment pages, and automated visit reminders—all visible in your client dashboard.',
    image: 'assets/images/campus-hub.jpg',
    imageCaption: 'Calm clinic website & stress-free appointment flow',
    sampleClient: 'Verve Wellness Clinic',
    accentHex: 0x3ea68e,
    pastelHex: 0xdff5ef,
    sceneShape: 'wellness',
    highlights: [
      { title: 'Reassuring Clinic & Doctor Pages', desc: 'Clear credentials, friendly doctor profiles, and easy-to-understand treatment guides.' },
      { title: 'Simple Online Appointments', desc: 'Patients choose their doctor and time slot calmly without waiting on hold.' },
      { title: 'Gentle Reminders & Waitlist Care', desc: 'Reduces missed visits with timely reminders and easy rescheduling.' }
    ],
    serviceExamples: {
      website: 'Clean, accessible clinic website with services, doctor bios, insurance/fee info, and directions.',
      booking: 'Doctor-specific online booking calendar with short pre-visit intake forms.',
      branding: 'Calm color system, reception signage templates, patient care guides, and clinic stationery.',
      automation: 'Automated appointment reminders, follow-up check-ins, and 24/7 FAQ replies.',
      growth: 'Trusted local healthcare search setup so nearby patients find your clinic easily.'
    },
    dashboardItems: {
      starter: [
        { id: 'he-1', title: 'Clinic Website & Treatment Guides', phase: 'Website', status: 'completed', updated: '2 days ago', note: 'Clear, calm pages for every core consultation and care service.' },
        { id: 'he-2', title: 'Doctor Profiles & Clinic Trust Badges', phase: 'Content', status: 'completed', updated: 'Yesterday', note: 'Formatted qualifications, languages, and clinic hours clearly.' },
        { id: 'he-3', title: 'Online Appointment Request Flow', phase: 'Booking', status: 'in_progress', updated: 'Today', note: 'Connecting appointment requests to your front-desk calendar.' },
        { id: 'he-4', title: 'Local Clinic Maps & Search Profile', phase: 'Visibility', status: 'scheduled', updated: 'Next week', note: 'Optimizing specialty keywords and clinic directions.' }
      ],
      growth: [
        { id: 'he-5', title: 'Pre-Visit Digital Intake Form', phase: 'Patient Flow', status: 'in_progress', updated: 'Today', note: 'Short mobile-friendly form patients complete before arrival.' },
        { id: 'he-6', title: 'Automated SMS/Email Visit Reminders', phase: 'Smart Tools', status: 'completed', updated: '3 days ago', note: '24-hour gentle reminder with one-tap reschedule option.' },
        { id: 'he-7', title: 'Clinic Brand & Care Guide PDFs', phase: 'Design', status: 'scheduled', updated: 'Next week', note: 'Matching after-care instructions and welcome sheets.' }
      ],
      complete: [
        { id: 'he-8', title: 'Waitlist Auto-Fill & Recall Reminders', phase: 'Retention', status: 'in_progress', updated: 'Today', note: 'Automatically notifies waitlisted patients when slots open.' },
        { id: 'he-9', title: 'Monthly Website Care & Patient Insights', phase: 'Care Plan', status: 'scheduled', updated: 'Monthly', note: 'Security checks, doctor updates, and booking summaries.' }
      ]
    },
    approvals: [
      { id: 'app-1', title: 'Preventive Care Service Page', type: 'Content Review', summary: 'Simplified treatment steps and clear FAQ accordion.', status: 'pending' },
      { id: 'app-2', title: 'Appointment Reminder Text', type: 'Patient Care', summary: 'Warm 24-hour reminder with clinic parking tip.', status: 'approved' }
    ]
  },

  retail: {
    id: 'retail',
    name: 'Retail',
    shortSub: 'Shops & Boutiques',
    fullTitle: 'For Boutiques, Shops & Lifestyle Brands',
    headline: 'A clean, joyful online store that makes shoppers excited to browse and buy.',
    summary:
      'We build fast online storefronts, interactive 3D product highlights, cohesive brand packaging visuals, and smart shopping assistance—tracked step-by-step in your client portal.',
    image: 'assets/images/studio-light.jpg',
    imageCaption: 'Modern boutique storefront & cohesive brand identity',
    sampleClient: 'Milo Goods & Studio',
    accentHex: 0xd16a86,
    pastelHex: 0xfbe5ec,
    sceneShape: 'boutique',
    highlights: [
      { title: 'Fast, Clutter-Free Online Store', desc: 'Beautiful product pages with crisp photography, size guides, and quick checkout.' },
      { title: 'Playful 3D Product Highlights', desc: 'Interactive hero showcase pieces shoppers can spin and admire up close.' },
      { title: 'Sweet Brand & Packaging Cohesion', desc: 'Consistent look across your storefront, gift boxes, emails, and social feeds.' }
    ],
    serviceExamples: {
      website: 'Boutique e-commerce storefront with curated collections, lookbooks, and seamless mobile checkout.',
      booking: 'Online shopping cart, gift-wrapping add-ons, and private showroom appointment booking.',
      branding: 'Distinctive brand palette, packaging mockups, thank-you cards, and launch graphics.',
      automation: 'Order tracking notifications, helpful sizing/gift assistant, and gentle cart reminders.',
      growth: 'Product SEO, Google Shopping feed setup, and seasonal drop landing pages.'
    },
    dashboardItems: {
      starter: [
        { id: 're-1', title: 'Boutique Storefront & Collection Pages', phase: 'Website', status: 'completed', updated: '2 days ago', note: 'Home, New Arrivals, Collections, About, and Cart live.' },
        { id: 're-2', title: 'Fast Mobile Checkout & Payments', phase: 'Commerce', status: 'completed', updated: 'Yesterday', note: 'Tested card, UPI/Apple Pay, and order confirmation emails.' },
        { id: 're-3', title: 'Product Photography Layout & Size Guide', phase: 'Design', status: 'in_progress', updated: 'Today', note: 'Adding clear sizing charts and fabric care notes.' },
        { id: 're-4', title: 'Store SEO & Google Listing', phase: 'Visibility', status: 'scheduled', updated: 'Next week', note: 'Structured product metadata for cleaner search results.' }
      ],
      growth: [
        { id: 're-5', title: 'Interactive 3D Signature Product Viewer', phase: '3D Craft', status: 'in_progress', updated: 'Today', note: 'Rotatable 3D showcase for your flagship collection piece.' },
        { id: 're-6', title: 'Packaging & Thank-You Card Design Kit', phase: 'Design', status: 'completed', updated: '3 days ago', note: 'Print-ready box sleeve, tissue sticker, and insert card.' },
        { id: 're-7', title: 'Gift Finder & Size Assistant', phase: 'Smart Tools', status: 'scheduled', updated: 'Next week', note: 'Helps shoppers pick the right size or gift bundle quickly.' }
      ],
      complete: [
        { id: 're-8', title: 'Automated Launch & Restock Emails', phase: 'Retention', status: 'in_progress', updated: 'Today', note: 'Branded email flows for welcome, shipping, and restocks.' },
        { id: 're-9', title: 'Monthly Collection Updates & Store Care', phase: 'Care Plan', status: 'scheduled', updated: 'Monthly', note: 'New seasonal banners, analytics, and ongoing store support.' }
      ]
    },
    approvals: [
      { id: 'app-1', title: 'Autumn Collection Hero & Cards', type: 'Storefront Review', summary: 'Updated blush palette and clean 2-tap quick-add buttons.', status: 'pending' },
      { id: 'app-2', title: 'Thank-You Insert Card PDF', type: 'Packaging', summary: 'Ready for print with your QR care guide link.', status: 'approved' }
    ]
  },

  architecture: {
    id: 'architecture',
    name: 'Real Estate',
    shortSub: 'Homes & Spaces',
    fullTitle: 'For Real Estate, Developers & Studios',
    headline: 'Present properties with clarity, warmth, and effortless viewing bookings.',
    summary:
      'We build clear property showcase websites, interactive floorplan filters, brochure downloads, and instant viewing schedulers—with full transparency in your live dashboard.',
    image: 'assets/images/hotel-light.jpg',
    imageCaption: 'Modern property showcase & buyer viewing platform',
    sampleClient: 'Aurelia Residences',
    accentHex: 0xc48f45,
    pastelHex: 0xf9eedb,
    sceneShape: 'spaces',
    highlights: [
      { title: 'Clean Property & Floorplan Hub', desc: 'Buyers filter by bedrooms, floor, and amenities without digging through messy PDFs.' },
      { title: 'Instant Site-Visit Scheduling', desc: 'Interested buyers pick a showroom or video tour time directly on the page.' },
      { title: 'Polished Digital Brochure & Branding', desc: 'Shareable online dossiers that investors and families can forward in one click.' }
    ],
    serviceExamples: {
      website: 'Project showcase site with residence types, neighborhood map, amenities, and construction updates.',
      booking: 'Private site-visit scheduler, instant brochure download, and CRM lead routing.',
      branding: 'Refined architectural identity, digital brochure PDF, hoarding visuals, and presentation decks.',
      automation: '24/7 buyer inquiry helper answering pricing bands, possession dates, and loan queries.',
      growth: 'High-intent local property search optimization and clean lead tracking.'
    },
    dashboardItems: {
      starter: [
        { id: 'ar-1', title: 'Property Showcase Website & Gallery', phase: 'Website', status: 'completed', updated: '2 days ago', note: 'Overview, Residences, Amenities, Location, and Contact ready.' },
        { id: 'ar-2', title: 'Clean Floorplan & Unit Filter', phase: 'Experience', status: 'completed', updated: 'Yesterday', note: 'Easy tabs for 2BHK, 3BHK, and Penthouse layouts.' },
        { id: 'ar-3', title: 'Site-Visit Booking & Brochure Form', phase: 'Leads', status: 'in_progress', updated: 'Today', note: 'Routing verified buyer leads directly to your sales team.' },
        { id: 'ar-4', title: 'Location Map & Local Search Setup', phase: 'Visibility', status: 'scheduled', updated: 'Next week', note: 'Highlighting nearby schools, parks, and transit links.' }
      ],
      growth: [
        { id: 'ar-5', title: 'Interactive Availability & Price Sheet', phase: 'Sales Tools', status: 'in_progress', updated: 'Today', note: 'Easy-to-update unit status so buyers see accurate openness.' },
        { id: 'ar-6', title: 'Digital Investor Brochure & Brand Kit', phase: 'Design', status: 'completed', updated: '3 days ago', note: 'Clean shareable PDF dossier matching the website.' },
        { id: 'ar-7', title: '24/7 Buyer FAQ & Viewing Helper', phase: 'Smart Tools', status: 'scheduled', updated: 'Next week', note: 'Answers carpet area, possession timeline, and payment plans.' }
      ],
      complete: [
        { id: 'ar-8', title: 'Construction Milestone Update Feed', phase: 'Trust', status: 'in_progress', updated: 'Today', note: 'Monthly progress photos and timeline updates for buyers.' },
        { id: 'ar-9', title: 'Monthly Lead Analytics & Priority Support', phase: 'Care Plan', status: 'scheduled', updated: 'Monthly', note: 'Monthly inquiry conversion overview and ongoing updates.' }
      ]
    },
    approvals: [
      { id: 'app-1', title: 'Floorplan Comparison Layout', type: 'Website Review', summary: 'Clean side-by-side cards for 2BHK and 3BHK residences.', status: 'pending' },
      { id: 'app-2', title: 'Shareable Digital Brochure v2', type: 'Brand Asset', summary: 'Updated cover typography and amenities spread.', status: 'approved' }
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
    summary: 'Clean, bright, mobile-first websites with tasteful interactive 3D visuals that make your business unforgettable.'
  },
  {
    id: 'booking',
    title: 'Online Booking, Ordering & Menus',
    tag: 'Conversions',
    summary: 'Simple reservations, direct room bookings, café pickup ordering, admission inquiries, or clinic appointments.'
  },
  {
    id: 'branding',
    title: 'Brand Design & Visual Identity',
    tag: 'Aesthetics',
    summary: 'Cohesive colors, fonts, logos, QR menus, brochures, and social media templates that match your real-world vibe.'
  },
  {
    id: 'automation',
    title: 'Smart 24/7 Helper & Reminders',
    tag: 'Time Saver',
    summary: 'Friendly automated replies on your website or WhatsApp plus automatic booking confirmations and reminders.'
  },
  {
    id: 'growth',
    title: 'Search Visibility & Ongoing Care',
    tag: 'Long-Term',
    summary: 'Google Maps setup, fast loading speeds, monthly updates, and your own live Client Work Dashboard.'
  }
];

export const PACKAGES = {
  starter: {
    id: 'starter',
    name: 'Starter',
    badge: 'Best for launching cleanly',
    price: '$1,490',
    timeline: '2–3 Weeks',
    summary: 'Everything you need for a bright, trustworthy online presence with live progress tracking.',
    layerCount: 2,
    layerColor: 0x6b9ce6,
    features: [
      'Custom 5-page modern website with light 3D hero',
      'Mobile & speed optimization across all devices',
      'Online inquiry, menu, or booking form setup',
      'Google Maps & basic search visibility setup',
      'Live Client Dashboard link to track every step'
    ],
    sharedFiles: [
      { name: 'Live Staging Website Preview', type: 'Web Link', updated: 'Updated today' },
      { name: 'Website Launch Checklist', type: 'Progress Doc', updated: 'Updated yesterday' }
    ]
  },
  growth: {
    id: 'growth',
    name: 'Growth',
    badge: 'Most Popular',
    price: '$2,950',
    timeline: '4–5 Weeks',
    summary: 'Full website, automated booking/ordering, cohesive brand visuals, and a 24/7 smart assistant.',
    layerCount: 4,
    layerColor: 0xe38b54,
    features: [
      'Everything included in Starter',
      'Full online booking, ordering, or tour calendar',
      'Complete brand kit, QR cards & social templates',
      '24/7 smart website & WhatsApp helper setup',
      'Live Client Dashboard with one-click design approvals'
    ],
    sharedFiles: [
      { name: 'Live Staging Website Preview', type: 'Web Link', updated: 'Updated today' },
      { name: 'Brand Colors, Logo & Social Kit (ZIP)', type: 'Brand Assets', updated: '3 days ago' },
      { name: 'QR Cards & Printable Templates (PDF)', type: 'Print Ready', updated: 'Yesterday' }
    ]
  },
  complete: {
    id: 'complete',
    name: 'Complete Partner',
    badge: 'Full Studio Support',
    price: '$4,800',
    timeline: '6–7 Weeks + Monthly Care',
    summary: 'End-to-end digital ecosystem, custom portals or loyalty tools, plus ongoing monthly updates & reports.',
    layerCount: 5,
    layerColor: 0x3ea68e,
    features: [
      'Everything included in Growth',
      'Custom member portal, loyalty, or live status tools',
      'Automated email/SMS reminders & review flows',
      'Priority monthly content updates & performance care',
      'Full Client Dashboard with monthly growth reports'
    ],
    sharedFiles: [
      { name: 'Live Staging Website Preview', type: 'Web Link', updated: 'Updated today' },
      { name: 'Brand Colors, Logo & Social Kit (ZIP)', type: 'Brand Assets', updated: '3 days ago' },
      { name: 'QR Cards & Printable Templates (PDF)', type: 'Print Ready', updated: 'Yesterday' },
      { name: 'Monthly Traffic & Inquiry Report', type: 'Analytics PDF', updated: 'Auto-updated monthly' }
    ]
  }
};

export const PACKAGE_ORDER = ['starter', 'growth', 'complete'];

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

  // Also return locked/upgrade preview items from higher tiers so the client clearly sees package scope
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
