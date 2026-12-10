export type Status = "buy" | "sold" | "projects";
export type Listing = {
  slug: string; address: string; city: string; country: string; region: string;
  price: number; status: Status; beds: number; baths: number; cars: number; size: number;
  image: string; gallery: string[]; record?: boolean; blurb: string;
};

const u = (id: string, w = 1800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMG = {
  villa1: "photo-1613490493576-7fde63acd811",
  villa2: "photo-1600596542815-ffad4c1539a9",
  villa3: "photo-1600607687939-ce8a6c25118c",
  pool: "photo-1512917774080-9991f1c4c750",
  modern: "photo-1564013799919-ab600027ffc6",
  white: "photo-1580587771525-78b9dba3b914",
  glass: "photo-1613977257363-707ba9348227",
  interior: "photo-1600585154340-be6161a56a0c",
  lounge: "photo-1502672260266-1c1ef2d93688",
  tower: "photo-1486406146926-c627a92ad1ab",
  dubai: "photo-1512453979798-5ea266f8880c",
  house: "photo-1523217582562-09d0def993a6",
  kitchen: "photo-1600566753190-17f0baa2a6c3",
  bedroom: "photo-1600210492486-724fe5c67fb0",
};
export const img = (k: keyof typeof IMG, w = 1800) => u(IMG[k], w);

const g = (...k: (keyof typeof IMG)[]) => k.map((x) => img(x, 1600));

export const listings: Listing[] = [
  { slug: "palm-jumeirah-signature-villa", address: "Signature Villa 14, Frond N", city: "Dubai", country: "UAE", region: "Middle East", price: 38500000, status: "buy", beds: 7, baths: 9, cars: 6, size: 1450, image: img("villa1"), gallery: g("villa1", "pool", "interior", "bedroom"), blurb: "A private beachfront estate on the Palm with panoramic Gulf views, a 25-metre pool and a seven-suite layout designed for entertaining at scale." },
  { slug: "difc-sky-residence", address: "Penthouse 62, Gate Avenue", city: "Dubai", country: "UAE", region: "Middle East", price: 12400000, status: "buy", beds: 4, baths: 5, cars: 3, size: 520, image: img("dubai"), gallery: g("dubai", "interior", "kitchen", "lounge"), blurb: "A full-floor sky residence above DIFC with double-height glazing and uninterrupted views to the Burj skyline." },
  { slug: "chelsea-garden-house", address: "14 Cheyne Walk", city: "London", country: "United Kingdom", region: "Europe", price: 21750000, status: "buy", beds: 6, baths: 6, cars: 2, size: 640, image: img("house"), gallery: g("house", "lounge", "kitchen", "bedroom"), blurb: "A rare Thames-side townhouse with a walled garden, restored period detailing and a lower-ground spa." },
  { slug: "quinta-do-lago-estate", address: "Rua das Dunas 8", city: "Algarve", country: "Portugal", region: "Europe", price: 9850000, status: "buy", beds: 5, baths: 6, cars: 4, size: 2100, image: img("white"), gallery: g("white", "pool", "interior", "bedroom"), blurb: "A contemporary whitewashed estate set within golf-course grounds, minutes from the Atlantic." },
  { slug: "cap-ferrat-belle-vue", address: "Avenue Jean Monnet 31", city: "Saint-Jean-Cap-Ferrat", country: "France", region: "Europe", price: 46000000, status: "buy", beds: 8, baths: 9, cars: 6, size: 3400, image: img("villa2"), gallery: g("villa2", "pool", "interior", "lounge"), blurb: "Belle Époque grandeur reimagined — terraced gardens fall to a private mooring on the Riviera's most coveted peninsula." },
  { slug: "uluwatu-cliff-villa", address: "Jalan Labuansait 77", city: "Uluwatu, Bali", country: "Indonesia", region: "Asia Pacific", price: 6200000, status: "buy", beds: 4, baths: 5, cars: 3, size: 1800, image: img("pool"), gallery: g("pool", "villa3", "bedroom", "interior"), blurb: "Cliff-edge tropical modernism with an infinity pool, open-air living pavilions and sunset views over the Indian Ocean." },
  { slug: "peak-tower-residence", address: "Residence 38A, 15 Plantation Road", city: "Hong Kong", country: "China (SAR)", region: "Asia Pacific", price: 29800000, status: "buy", beds: 4, baths: 5, cars: 3, size: 410, image: img("tower"), gallery: g("tower", "interior", "kitchen", "lounge"), blurb: "A refined residence on The Peak with harbour panoramas and concierge services of a five-star hotel." },
  { slug: "tribeca-loft-collection", address: "8 Hubert Street", city: "New York", country: "United States", region: "Americas", price: 17900000, status: "buy", beds: 4, baths: 4, cars: 2, size: 380, image: img("lounge"), gallery: g("lounge", "kitchen", "bedroom", "interior"), blurb: "A full-floor Tribeca loft with soaring ceilings, original cast-iron columns and a private elevator landing." },
  { slug: "star-island-waterfront", address: "35 Star Island Drive", city: "Miami Beach", country: "United States", region: "Americas", price: 52000000, status: "buy", beds: 7, baths: 9, cars: 8, size: 2300, image: img("glass"), gallery: g("glass", "pool", "interior", "bedroom"), blurb: "Glass-walled waterfront living on one of Miami's most private islands, with 150 feet of deep-water frontage." },
  { slug: "positano-terrace-villa", address: "Via Pasitea 112", city: "Positano", country: "Italy", region: "Europe", price: 14300000, status: "sold", beds: 5, baths: 5, cars: 1, size: 900, image: img("villa3"), gallery: g("villa3", "pool", "interior", "bedroom"), record: true, blurb: "A cascading Amalfi villa with lemon terraces and sea views from every suite. Sold off-market to a European buyer." },
  { slug: "mayfair-mews-house", address: "9 Hay's Mews", city: "London", country: "United Kingdom", region: "Europe", price: 11200000, status: "sold", beds: 4, baths: 4, cars: 1, size: 310, image: img("modern"), gallery: g("modern", "lounge", "kitchen", "bedroom"), record: true, blurb: "A landmark Mayfair mews — sold within eleven days to a Singapore-based family office, setting a street record." },
  { slug: "sentosa-cove-sold", address: "21 Ocean Drive", city: "Singapore", country: "Singapore", region: "Asia Pacific", price: 18600000, status: "sold", beds: 6, baths: 7, cars: 4, size: 1100, image: img("villa1"), gallery: g("villa1", "pool", "interior", "bedroom"), record: true, blurb: "Sentosa Cove waterfront residence sold above guide following a two-week international campaign." },
  { slug: "lisbon-chiado-sold", address: "Rua Garrett 40", city: "Lisbon", country: "Portugal", region: "Europe", price: 5400000, status: "sold", beds: 3, baths: 3, cars: 1, size: 260, image: img("interior"), gallery: g("interior", "kitchen", "bedroom", "lounge"), record: true, blurb: "A palatial Chiado apartment with original azulejo tiling, sold to a buyer from Dubai." },
  { slug: "the-monarch-dubai-hills", address: "The Monarch, Dubai Hills Estate", city: "Dubai", country: "UAE", region: "Middle East", price: 3200000, status: "projects", beds: 3, baths: 4, cars: 2, size: 240, image: img("tower"), gallery: g("tower", "interior", "lounge", "kitchen"), blurb: "A 64-residence collection overlooking the Dubai Hills golf course. Completion Q4 2028. Off-the-plan pricing available." },
  { slug: "casa-mar-tulum", address: "Carretera Tulum–Boca Paila km 7", city: "Tulum", country: "Mexico", region: "Americas", price: 1900000, status: "projects", beds: 2, baths: 2, cars: 1, size: 140, image: img("white"), gallery: g("white", "pool", "bedroom", "interior"), blurb: "Twelve architect-designed jungle residences moments from the beach. Completion Q2 2027." },
];

export const regions = ["Europe", "Middle East", "Asia Pacific", "Americas"] as const;

export const offices = [
  { name: "London", region: "Europe", hq: true, lat: 51.5, lng: -0.12 },
  { name: "Paris", region: "Europe", lat: 48.85, lng: 2.35 },
  { name: "Lisbon", region: "Europe", lat: 38.72, lng: -9.14 },
  { name: "Monaco", region: "Europe", lat: 43.73, lng: 7.42 },
  { name: "Milan", region: "Europe", lat: 45.46, lng: 9.19 },
  { name: "Dubai", region: "Middle East", lat: 25.2, lng: 55.27 },
  { name: "Abu Dhabi", region: "Middle East", lat: 24.45, lng: 54.37 },
  { name: "Singapore", region: "Asia Pacific", lat: 1.35, lng: 103.82 },
  { name: "Hong Kong", region: "Asia Pacific", lat: 22.32, lng: 114.17 },
  { name: "Bali", region: "Asia Pacific", lat: -8.65, lng: 115.21 },
  { name: "Sydney", region: "Asia Pacific", lat: -33.87, lng: 151.2 },
  { name: "New York", region: "Americas", lat: 40.71, lng: -74.0 },
  { name: "Miami", region: "Americas", lat: 25.76, lng: -80.19 },
  { name: "Los Angeles", region: "Americas", lat: 34.05, lng: -118.24 },
];

export const team = [
  { name: "Marco Spinelli", role: "Founder & Managing Director", office: "London" },
  { name: "Elena Rossi", role: "Director, Europe", office: "Monaco" },
  { name: "Omar Al-Farsi", role: "Director, Middle East", office: "Dubai" },
  { name: "Mei Lin Tan", role: "Director, Asia Pacific", office: "Singapore" },
  { name: "Daniel Whitfield", role: "Director, Americas", office: "New York" },
  { name: "Sofia Almeida", role: "Head of Private Clients", office: "Lisbon" },
  { name: "James Okafor", role: "Head of Projects", office: "Dubai" },
  { name: "Chloé Martin", role: "Head of Marketing", office: "Paris" },
];

export const news = [
  { slug: "record-year", tag: "COMPANY", title: "Spinelli International closes record year across four continents", excerpt: "More than US$1.4 billion of international property sold in 2026, driven by cross-border buyers from the Gulf, Asia and Europe.", image: img("villa2", 1400) },
  { slug: "mayfair-record", tag: "SOLD", title: "Mayfair mews sets a street record in eleven days", excerpt: "A single international campaign, a Singapore family office and a result well above guide.", image: img("modern", 1400) },
  { slug: "dubai-outlook", tag: "MARKET", title: "Dubai prime market outlook: what overseas buyers need to know", excerpt: "Off-plan, freehold zones and the residency benefits driving demand from Europe and Asia.", image: img("dubai", 1400) },
  { slug: "podcast-monaco", tag: "PODCAST", title: "THE DEAL: A year of Spinelli Monaco", excerpt: "Elena Rossi on building the Riviera desk and the buyers who shaped it.", image: img("pool", 1400) },
];

export const fmt = (n: number) =>
  n >= 1_000_000 ? `US$${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M` : `US$${n.toLocaleString("en-US")}`;
