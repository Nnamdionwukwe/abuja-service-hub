export const AREAS = [
  "Apo",
  "Lugbe",
  "Lokogoma",
  "Wuse",
  "Kubwa",
  "Karu",
  "Garki",
  "Gudu",
  "Galadimawa",
  "Kado",
  "Nyanya",
  "Central Business District",
];

export const SERVICES = [
  {
    slug: "housing-rentals",
    title: "Housing & Rentals",
    short:
      "Find rentals, short-lets and property managers in high-demand Abuja districts.",
    icon: "🏠",
    tagline:
      "The tightest rental market in Abuja — 25.9 searches per listing in Apo.",
    demandSignal:
      "Apo averages 25.9 rental searches per live listing — more than double the national average of 12.4. 31.9% of rental searches in Central Business District return zero results.",
    hotspots: [
      "Apo",
      "Lugbe District",
      "Lokogoma District",
      "Idu Industrial",
      "Karu",
      "Kubwa",
    ],
    color: "#0B6E4F",
    stats: [
      { label: "Searches per listing (Apo)", value: "25.9" },
      { label: "National average", value: "12.4" },
      { label: "FCT housing deficit", value: "1.7M units" },
    ],
    whatWeHelpWith: [
      "1–2 bedroom mid-budget rentals in Apo, Lugbe, Lokogoma",
      "Serviced and short-let apartments",
      "Property management and tenant matching",
      "Affordable housing development and finance referrals",
    ],
    ctaPhone: "+2348000000001",
    ctaWhatsApp: "2348000000001",
  },
  {
    slug: "solar-energy",
    title: "Solar & Alternative Energy",
    short:
      "Installers for hybrid systems, inverters and maintenance across Abuja.",
    icon: "☀️",
    tagline:
      "480 monthly searches, difficulty 6 — only 6 of 13 verified companies show up on Google.",
    demandSignal:
      "Nigeria ranks among the fastest-growing solar markets. Unreliable grid, rising tariffs and high generator fuel costs drive sustained demand. Supply of quality installers and reliable after-sales service lags the surge.",
    hotspots: [
      "Premium estates",
      "Jabi",
      "Maitama",
      "Asokoro",
      "Gwarinpa",
      "Wuse II",
    ],
    color: "#E9A23B",
    stats: [
      { label: "Monthly searches", value: "480" },
      { label: "Search difficulty", value: "6/100" },
      { label: "Verified firms visible", value: "6 of 13" },
    ],
    whatWeHelpWith: [
      "Hybrid solar + inverter installation",
      "Residential and C&I system sizing",
      "Maintenance and battery replacement",
      "Solar for estates, offices and malls",
    ],
    ctaPhone: "+2348000000002",
    ctaWhatsApp: "2348000000002",
  },
  {
    slug: "professional-cleaning",
    title: "Professional Cleaning",
    short: "Residential, office and post-construction cleaning services.",
    icon: "🧹",
    tagline:
      "Rapid urbanisation and dual-income households are outpacing provider coverage.",
    demandSignal:
      "New estate development, dual-income professional households and corporate presence create rising demand. Many families prefer scheduled professional cleaners over traditional house helps. Office and post-construction contracts are especially profitable.",
    hotspots: ["Lokogoma", "Lugbe", "Gwarinpa", "Jabi", "Wuse", "Kubwa"],
    color: "#3A86FF",
    stats: [
      { label: "Monthly searches", value: "480" },
      { label: "Search difficulty", value: "12/100" },
      { label: "Demand trend", value: "Rising" },
    ],
    whatWeHelpWith: [
      "Scheduled residential cleaning",
      "Office and commercial contracts",
      "Post-construction deep cleans",
      "Move-in / move-out cleaning",
    ],
    ctaPhone: "+2348000000003",
    ctaWhatsApp: "2348000000003",
  },
  {
    slug: "logistics-delivery",
    title: "Logistics & Delivery",
    short:
      "Last-mile, courier and haulage services, especially in satellite towns.",
    icon: "🚚",
    tagline:
      "Satellite towns like Kubwa, Lugbe and Nyanya are under-served relative to central districts.",
    demandSignal:
      "E-commerce growth, government, corporate, NGO and embassy needs, plus construction and retail distribution drive demand. Challenges include traffic, poor addressing, limited organised players and warehouse constraints.",
    hotspots: [
      "Kubwa",
      "Lugbe",
      "Nyanya",
      "Karu",
      "Central Abuja",
      "Inter-state routes",
    ],
    color: "#8B5CF6",
    stats: [
      { label: "Organised players", value: "Fewer than Lagos" },
      { label: "Satellite town coverage", value: "Under-served" },
      { label: "Same-day demand", value: "High" },
    ],
    whatWeHelpWith: [
      "Same-day and express delivery",
      "Corporate and NGO courier",
      "Inter-state haulage",
      "Warehouse and fulfilment referrals",
    ],
    ctaPhone: "+2348000000004",
    ctaWhatsApp: "2348000000004",
  },
  {
    slug: "quality-education",
    title: "Quality Education & Training",
    short:
      "Nursery, primary, specialised training and professional certification.",
    icon: "🎓",
    tagline:
      "Mid-tier quality options in expanding residential zones remain constrained.",
    demandSignal:
      "Demand for quality education exceeds reliable supply. Premium and international options exist but are expensive. Mid-tier quality options in Phase 2 and expanding residential zones remain constrained. Public schools face capacity and teacher shortages.",
    hotspots: ["Phase 2", "Gwarinpa", "Lugbe", "Kubwa", "Apo", "Karu"],
    color: "#EF476F",
    stats: [
      { label: "Schools on FCT register", value: "1,845" },
      { label: "Secondary share", value: "53%" },
      { label: "Mid-tier gap", value: "Constrained" },
    ],
    whatWeHelpWith: [
      "Nursery and primary school placement",
      "Coding and STEM programmes",
      "Professional certification referrals",
      "Specialised tutoring",
    ],
    ctaPhone: "+2348000000005",
    ctaWhatsApp: "2348000000005",
  },
  {
    slug: "private-healthcare",
    title: "Private Healthcare",
    short:
      "Diagnostics, specialist clinics, dental, physiotherapy and fertility.",
    icon: "🏥",
    tagline:
      "Population growth and public-system strain keep private demand strong.",
    demandSignal:
      "Population growth, a growing income base and public-system strains (bed and manpower shortages) sustain strong demand for private diagnostics, specialist clinics, dental, physiotherapy and fertility services.",
    hotspots: ["Wuse", "Garki", "Maitama", "Jabi", "Asokoro", "Gwarinpa"],
    color: "#06B6D4",
    stats: [
      { label: "Monthly searches", value: "1,600" },
      { label: "Search difficulty", value: "19/100" },
      { label: "Demand driver", value: "Public strain" },
    ],
    whatWeHelpWith: [
      "Diagnostics and lab referrals",
      "Specialist clinic appointments",
      "Dental and physiotherapy",
      "Fertility and maternal care",
    ],
    ctaPhone: "+2348000000006",
    ctaWhatsApp: "2348000000006",
  },
  {
    slug: "security-services",
    title: "Security Services",
    short: "Private guards, CCTV, access control and smart home security.",
    icon: "🛡️",
    tagline: "Strong demand in premium residential and commercial zones.",
    demandSignal:
      "Strong in premium residential and commercial zones. Private guards, CCTV, access control and smart home security are in steady demand as estates and businesses expand.",
    hotspots: ["Maitama", "Asokoro", "Wuse II", "Jabi", "Gwarinpa", "Guzape"],
    color: "#1D3557",
    stats: [
      { label: "Strongest zones", value: "Premium estates" },
      { label: "Demand trend", value: "Steady" },
      { label: "Service mix", value: "Guards + tech" },
    ],
    whatWeHelpWith: [
      "Private guard placement",
      "CCTV and access control",
      "Smart home security",
      "Estate security audits",
    ],
    ctaPhone: "+2348000000007",
    ctaWhatsApp: "2348000000007",
  },
];

export const getServiceBySlug = (slug) => SERVICES.find((s) => s.slug === slug);
