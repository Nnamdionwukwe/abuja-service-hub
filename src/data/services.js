import {
  FaHome,
  FaSolarPanel,
  FaBroom,
  FaTruck,
  FaGraduationCap,
  FaHospital,
  FaShieldAlt,
  FaCar,
  FaHotel,
  FaUtensils,
  FaHardHat,
} from "react-icons/fa";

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
    icon: FaHome,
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
    icon: FaSolarPanel,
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
    icon: FaBroom,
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
    icon: FaTruck,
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
    icon: FaGraduationCap,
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
    icon: FaHospital,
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
    icon: FaShieldAlt,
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
  {
    slug: "car-hire-abuja",
    title: "Car Hire Services",
    short:
      "Reliable car hire, airport transfers and chauffeur services across Abuja.",
    icon: FaCar,
    tagline:
      "1,600 monthly searches — one of the highest-volume service queries in Abuja.",
    demandSignal:
      "Car hire is consistently one of the top searched services in Abuja, driven by government, corporate, diplomatic and airport transfer needs. Search volume sits at 1,600/month with low difficulty (12/100), meaning providers who appear early can capture significant traffic.",
    hotspots: [
      "Airport",
      "Central Business District",
      "Maitama",
      "Wuse",
      "Asokoro",
      "Garki",
    ],
    color: "#2B6CB0",
    stats: [
      { label: "Monthly searches", value: "1,600" },
      { label: "Search difficulty", value: "12/100" },
      { label: "Demand driver", value: "Corporate + airport" },
    ],
    whatWeHelpWith: [
      "Airport pick-up and drop-off",
      "Corporate and diplomatic car hire",
      "Self-drive and chauffeur options",
      "Long-term and daily rentals",
    ],
    ctaPhone: "+2348000000008",
    ctaWhatsApp: "2348000000008",
  },
  {
    slug: "hotels-abuja",
    title: "Hotels in Abuja",
    short: "Find hotels and short-stay accommodation across Abuja districts.",
    icon: FaHotel,
    tagline: "1,600 monthly searches for hotels in Abuja districts.",
    demandSignal:
      'Hotel searches in Abuja are consistently high, especially around Garki, Wuse and Maitama. Both business travellers and tourists search "hotels in Abuja Garki" with ~1,600 searches/month (difficulty 20/100).',
    hotspots: [
      "Garki",
      "Wuse",
      "Maitama",
      "Asokoro",
      "Jabi",
      "Central Business District",
    ],
    color: "#B7791F",
    stats: [
      { label: "Monthly searches", value: "1,600" },
      { label: "Search difficulty", value: "20/100" },
      { label: "Key district", value: "Garki" },
    ],
    whatWeHelpWith: [
      "Hotels in Garki, Wuse, Maitama and Asokoro",
      "Short-stay and serviced apartments",
      "Business and conference accommodation",
      "Airport-area lodging",
    ],
    ctaPhone: "+2348000000009",
    ctaWhatsApp: "2348000000009",
  },
  {
    slug: "restaurant-abuja",
    title: "Restaurants in Abuja",
    short:
      "Discover restaurants across Abuja — from quick bites to fine dining.",
    icon: FaUtensils,
    tagline: '590 monthly searches for "restaurant in Abuja" — steady demand.',
    demandSignal:
      "Restaurant searches in Abuja average ~590/month with difficulty 20/100. The city's growing professional and expatriate population keeps demand steady for both local and international cuisine.",
    hotspots: ["Wuse", "Maitama", "Garki", "Jabi", "Asokoro", "Gwarinpa"],
    color: "#C53030",
    stats: [
      { label: "Monthly searches", value: "590" },
      { label: "Search difficulty", value: "20/100" },
      { label: "Demand trend", value: "Steady" },
    ],
    whatWeHelpWith: [
      "Local and continental dining",
      "Corporate and event catering",
      "Quick-service and delivery-friendly spots",
      "Fine dining and hotel restaurants",
    ],
    ctaPhone: "+2348000000010",
    ctaWhatsApp: "2348000000010",
  },
  {
    slug: "construction-company-abuja",
    title: "Construction Companies",
    short:
      "Find construction companies for building, renovation and infrastructure in Abuja.",
    icon: FaHardHat,
    tagline:
      "320 monthly searches — strong demand for reliable builders in FCT.",
    demandSignal:
      "Abuja's housing deficit (~1.7 million units) and rapid estate development drive steady demand for construction companies. Search volume is ~320/month with difficulty 21/100, and clients often search by area and project type.",
    hotspots: ["Lugbe", "Apo", "Kubwa", "Gwarinpa", "Maitama", "Lokogoma"],
    color: "#4A5568",
    stats: [
      { label: "Monthly searches", value: "320" },
      { label: "Search difficulty", value: "21/100" },
      { label: "Housing deficit", value: "1.7M units" },
    ],
    whatWeHelpWith: [
      "Residential building and estates",
      "Renovation and remodelling",
      "Commercial and office construction",
      "Infrastructure and civil works",
    ],
    ctaPhone: "+2348000000011",
    ctaWhatsApp: "2348000000011",
  },
];

export const getServiceBySlug = (slug) => SERVICES.find((s) => s.slug === slug);
