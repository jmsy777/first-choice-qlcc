export const BUSINESS = {
  name: "First Choice QL&CC",
  legalName: "First Choice Quick Lube & Car Care",
  phone: "754-260-5807",
  phoneHref: "tel:754-260-5807",
  email: "firstchoiceqlcc@gmail.com",
  street: "5960 SW 23rd St",
  city: "West Park",
  region: "FL",
  postal: "33023",
  country: "US",
  lat: 25.985,
  lng: -80.205,
  hours: [
    { day: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], open: "10:00", close: "17:00" },
    { day: ["Saturday"], open: "10:00", close: "15:00" },
  ],
  mapEmbedSrc:
    "https://www.google.com/maps?q=5960+SW+23rd+St,+West+Park,+FL+33023&output=embed",
  mapLink:
    "https://maps.google.com/?q=5960+SW+23rd+St+West+Park+FL+33023",
} as const;

export type ServiceSlug =
  | "oil-change"
  | "tire-service"
  | "brake-service"
  | "air-filter"
  | "battery-service"
  | "fluid-flushes"
  | "ac-service"
  | "suspension-work";

export interface ServiceDef {
  slug: ServiceSlug;
  icon: string;
  title: string;
  shortDesc: string;
  // Per-service SEO page content
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  bullets: string[];
  body: string;
}

export const SERVICES: ServiceDef[] = [
  {
    slug: "oil-change",
    icon: "🛢️",
    title: "Oil Changes",
    shortDesc:
      "Premium full synthetic oil changes with filter replacement.",
    h1: "Oil Change in West Park, FL",
    metaTitle: "Oil Change West Park FL | First Choice Quick Lube & Car Care",
    metaDescription:
      "Fast, honest full synthetic oil changes in West Park, FL. Liqui Moly provider partner with new filter on every service. In and out in about 30-60 minutes. Call 754-260-5807.",
    intro:
      "Get a quick, professional oil change in West Park without the dealership wait or upsell. Most vehicles are in and out in about 30-60 minutes.",
    bullets: [
      "Full synthetic oil — provider partner of Liqui Moly",
      "New oil filter installed every service",
      "Top-off of essential fluids included",
      "Multi-point visual inspection at no extra cost",
      "Honest recommendations — no pressure",
    ],
    body:
      "Regular oil changes are the single most important thing you can do for the long-term health of your engine. Old, broken-down oil causes friction, heat, and sludge that wears down internal components and shortens the life of your vehicle. At First Choice QL&CC we use quality oil that meets or exceeds your manufacturer's specification, replace the oil filter every time, and top off your other essential fluids before you leave the bay.",
  },
  {
    slug: "tire-service",
    icon: "⚙️",
    title: "Tire Service",
    shortDesc:
      "Rotation, balancing, repair, and full replacement options available.",
    h1: "Tire Service in West Park, FL",
    metaTitle: "Tire Rotation, Repair & Replacement — West Park FL | First Choice QL&CC",
    metaDescription:
      "Tire rotation, balancing, flat repair, and new tire installation in West Park, FL. Fair prices, quick turnaround. Call 754-260-5807.",
    intro:
      "From a quick flat repair to a brand new set, we handle tire service the right way and the first time.",
    bullets: [
      "Tire rotation to extend tread life",
      "Computer wheel balancing",
      "Patch and flat repair",
      "New tire sales and installation - *New tires by appointment only*",
      "Tire pressure & TPMS reset",
    ],
    body:
      "Tires are the only part of your car touching the road, so keeping them rotated, balanced, and properly inflated directly affects safety, fuel economy, and how long they last. We rotate, balance, repair, and replace tires for every kind of vehicle West Park drives.",
  },
  {
    slug: "brake-service",
    icon: "🛑",
    title: "Brake Service",
    shortDesc:
      "Pads, rotors, caliper service, and complete brake system inspection.",
    h1: "Brake Repair in West Park, FL",
    metaTitle: "Brake Repair & Pad Replacement — West Park FL | First Choice QL&CC",
    metaDescription:
      "Brake pad replacement, rotor service, and complete brake inspections in West Park, FL. Quality parts, fair prices. Call 754-260-5807.",
    intro:
      "If your brakes are squealing, grinding, or pulsing, don't wait. We diagnose and repair brake systems the right way.",
    bullets: [
      "Brake pad replacement (front and rear)",
      "Rotor inspection, resurfacing, or replacement",
      "Caliper service and bleed",
      "Complete brake system inspection",
      "Brake fluid flush",
    ],
    body:
      "Your brake system is the most important safety system on your vehicle. We use quality pads and rotors, inspect calipers and hardware, and never push a part you don't actually need. Most pad-and-rotor jobs are same-day.",
  },
  {
    slug: "air-filter",
    icon: "🔧",
    title: "Air Filter",
    shortDesc:
      "Engine and cabin air filter replacements for optimal performance.",
    h1: "Air Filter Replacement in West Park, FL",
    metaTitle: "Engine & Cabin Air Filter Replacement — West Park FL | First Choice QL&CC",
    metaDescription:
      "Engine air filter and cabin air filter replacement in West Park, FL. Better airflow, better mileage, cleaner cabin air. Call 754-260-5807.",
    intro:
      "A clogged engine or cabin air filter quietly costs you gas mileage and air quality. We swap them quickly with the right part for your vehicle.",
    bullets: [
      "Engine air filter replacement",
      "Cabin / pollen air filter replacement",
      "Quick visual inspection on every oil change",
      "Quality OEM-grade filters",
    ],
    body:
      "Engine air filters protect your motor; cabin filters protect what you breathe inside the car. South Florida dust and pollen wear them out faster than most owners realize — most should be checked at every oil change and replaced about once a year.",
  },
  {
    slug: "battery-service",
    icon: "🔋",
    title: "Battery Service",
    shortDesc:
      "Testing, replacement, and terminal cleaning services available.",
    h1: "Car Battery Replacement in West Park, FL",
    metaTitle: "Car Battery Testing & Replacement — West Park FL | First Choice QL&CC",
    metaDescription:
      "Free battery testing and same-day replacement in West Park, FL. Terminal cleaning, alternator check, quality batteries. Call 754-260-5807.",
    intro:
      "Slow crank? Dash flicker? Stop by — we test batteries on the spot and most replacements are out the door in under 20 minutes.",
    bullets: [
      "Free battery load testing",
      "Same-day battery replacement",
      "Terminal cleaning and corrosion treatment",
      "Charging system / alternator check",
      "Starter system / starter checks",
    ],
    body:
      "Florida heat is rough on batteries — most last 3–4 years here. If yours is borderline, we'll tell you straight rather than wait for it to leave you stranded.",
  },
  {
    slug: "fluid-flushes",
    icon: "💧",
    title: "Fluid Flushes",
    shortDesc:
      "Coolant, transmission, power steering, and differential fluid flushes.",
    h1: "Fluid Flush Service in West Park, FL",
    metaTitle: "Coolant, Transmission & Power Steering Flush — West Park FL | First Choice QL&CC",
    metaDescription:
      "Coolant, transmission, power steering, and differential fluid flushes in West Park, FL. Keep your drivetrain healthy. Call 754-260-5807.",
    intro:
      "Old fluids wear out the parts they protect. We perform full flushes — not just drain-and-fill — for the systems that need them most.",
    bullets: [
      "Coolant / radiator flush",
      "Automatic transmission fluid flush",
      "Power steering fluid flush",
      "Differential fluid service",
      "Brake fluid flush",
    ],
    body:
      "Each fluid in your vehicle has a service interval — ignore them long enough and the damage costs more than the car. We follow manufacturer recommendations and only suggest a flush when your vehicle actually needs one.",
  },
  {
    slug: "ac-service",
    icon: "❄️",
    title: "A/C Service",
    shortDesc:
      "Recharge, leak detection, and full system repair to keep you cool in South Florida.",
    h1: "A/C Service & Repair in West Park, FL",
    metaTitle: "Car A/C Service & Repair — West Park FL | First Choice QL&CC",
    metaDescription:
      "A/C recharge, leak detection, compressor repair, and full system service in West Park, FL. Stay cool year-round. Call 754-260-5807.",
    intro:
      "South Florida heat is no joke. If your A/C is blowing warm, hissing, or not keeping up, we'll diagnose it honestly and get it blowing cold again.",
    bullets: [
      "A/C system performance test and recharge",
      "Leak detection with UV dye inspection",
      "Compressor, condenser, and line repair",
      "Cabin air filter replacement",
      "Same-day service on most recharges",
    ],
    body:
      "Your car's air conditioning works hard all year down here. Low refrigerant, worn seals, or a failing compressor can turn a pleasant drive into a sweaty ordeal. We test pressures, check for leaks, and repair or recharge the system the right way — so you stay comfortable every time you get behind the wheel.",
  },
  {
    slug: "suspension-work",
    icon: "🔩",
    title: "Suspension Work",
    shortDesc:
      "Shocks, struts, control arms, and alignment for a smooth, safe ride.",
    h1: "Suspension Repair in West Park, FL",
    metaTitle: "Suspension Repair & Alignment — West Park FL | First Choice QL&CC",
    metaDescription:
      "Shock and strut replacement, control arm repair, bushing service, and wheel alignment in West Park, FL. Smooth handling, honest prices. Call 754-260-5807.",
    intro:
      "If your ride feels bouncy, pulls to one side, or clunks over bumps, it's time to have the suspension checked. We'll pinpoint the issue and get it tightened up.",
    bullets: [
      "Shock and strut inspection & replacement",
      "Control arm and bushing repair",
      "Tie rod and ball joint service",
      "Wheel alignment after suspension work",
      "Steering system inspection",
    ],
    body:
      "A worn suspension doesn't just make the ride rough — it wears your tires faster, hurts fuel economy, and compromises safety in hard stops or quick maneuvers. We inspect the full system from shocks and struts down to bushings and ball joints, then handle the repair in-house so you leave with a car that rides and handles like it should.",
  },
];

export const SERVICE_BY_SLUG: Record<ServiceSlug, ServiceDef> = SERVICES.reduce(
  (acc, s) => {
    acc[s.slug] = s;
    return acc;
  },
  {} as Record<ServiceSlug, ServiceDef>,
);

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: BUSINESS.legalName,
    alternateName: BUSINESS.name,
    image: "/logo.png",
    telephone: `+1-${BUSINESS.phone}`,
    email: BUSINESS.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postal,
      addressCountry: BUSINESS.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.lat,
      longitude: BUSINESS.lng,
    },
    openingHoursSpecification: BUSINESS.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.day,
      opens: h.open,
      closes: h.close,
    })),
    areaServed: ["West Park, FL", "Hollywood, FL", "Pembroke Park, FL", "Miramar, FL"],
    priceRange: "$$",
  };
}
