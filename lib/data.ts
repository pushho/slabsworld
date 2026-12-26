export const CONTACT = {
  name: "Nazeer",
  email: "nazeer@slabsworld.com",
  phoneDisplay: "+971 56 604 3350",
  phoneHref: "tel:+971566043350",
  whatsapp: "971566043350",
  poBox: "P.O. Box 786",
  addressLines: [
    "RKM Warehouse No. 70 & 71,",
    "4th Street, Al Quoz,",
    "behind Tesla Showroom,",
    "Sheikh Zayed Road,",
    "Dubai, UAE",
  ],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=RKM+Warehouse+Al+Quoz+Sheikh+Zayed+Road+Dubai",
} as const;

export const WHATSAPP_NUMBER = CONTACT.whatsapp;
export const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export type Product = {
  id: string;
  name: string;
  material: "Porcelain" | "Quartz" | "Natural Stone";
  brand: string;
  colour: string;
  colourFamily: "White" | "Black" | "Beige" | "Grey" | "Blue";
  finish: "Glossy" | "Matt" | "Confirm";
  spec: string;
  applications: string[];
  image: string;
};

const img = (id: string, w = 1100) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

export const HERO_IMAGE = "/hero-villa.jpg";

export const products: Product[] = [
  {
    id: "statuario-pearl",
    name: "Statuario Pearl",
    material: "Porcelain",
    brand: "Leonith",
    colour: "White, silver-grey veining",
    colourFamily: "White",
    finish: "Glossy",
    spec: "1600 × 3200 mm · 12 mm · India · SKU 01SWLN1S2P",
    applications: ["Feature walls", "Vanity surrounds", "Furniture surfaces"],
    image: "/slabs/statuario-pearl.jpg",
  },
  {
    id: "statuario-pearl-matt",
    name: "Statuario Pearl — Matt",
    material: "Porcelain",
    brand: "Leonith",
    colour: "White, silver-grey veining",
    colourFamily: "White",
    finish: "Matt",
    spec: "1600 × 3200 mm · 12 mm · View Leonith catalogue",
    applications: ["Feature walls", "Vanity surrounds", "Furniture surfaces"],
    image: "/slabs/statuario-pearl-matt-2.jpg",
  },
  {
    id: "arabescato-gold",
    name: "Arabescato Gold",
    material: "Porcelain",
    brand: "Leonith",
    colour: "White, gold and grey veining",
    colourFamily: "White",
    finish: "Matt",
    spec: "Confirm format and availability with our team",
    applications: ["Feature walls", "Kitchen surfaces", "Bathrooms"],
    image: "/slabs/arabescato-gold.jpg",
  },
  {
    id: "marquina-nero",
    name: "Marquina Nero",
    material: "Porcelain",
    brand: "Leonith",
    colour: "Black, white veining",
    colourFamily: "Black",
    finish: "Matt",
    spec: "Confirm format and availability with our team",
    applications: ["Feature walls", "Commercial interiors", "Furniture surfaces"],
    image: "/slabs/marquina-nero.jpg",
  },
  {
    id: "luxor-blue",
    name: "Luxor Blue",
    material: "Porcelain",
    brand: "Leonith",
    colour: "Blue, gold and grey movement",
    colourFamily: "Blue",
    finish: "Confirm",
    spec: "Catalogue design · Confirm format, finish and availability",
    applications: ["Feature walls", "Hospitality interiors"],
    image: "/slabs/luxor-blue.jpg",
  },
  {
    id: "taj-mahal",
    name: "Taj Mahal",
    material: "Porcelain",
    brand: "Leonith",
    colour: "Warm cream stone look",
    colourFamily: "Beige",
    finish: "Matt",
    spec: "Warm stone-look design · Confirm format and availability",
    applications: ["Floors", "Walls", "Residential interiors"],
    image: "/slabs/taj-mahal.jpg",
  },
  {
    id: "specta-quartz",
    name: "SPECTA quartz",
    material: "Quartz",
    brand: "SPECTA",
    colour: "Compare designs in the SPECTA catalogue",
    colourFamily: "Grey",
    finish: "Confirm",
    spec: "Engineered quartz · Indoor kitchens, islands and vanities",
    applications: ["Kitchen countertops", "Kitchen islands", "Bathroom vanities"],
    image: "/slabs/quartz-slab.jpg",
  },
  {
    id: "crema-marfil",
    name: "Crema Marfil",
    material: "Natural Stone",
    brand: "Natural stone",
    colour: "Spanish cream-beige with natural variation",
    colourFamily: "Beige",
    finish: "Confirm",
    spec: "Natural stone · Typical origin Alicante, Spain · Confirm the supplied batch · Illustrative image",
    applications: ["Interior floors", "Wall cladding", "Stairs", "Bathroom vanity tops"],
    image: "/slabs/crema-marfil-close.jpg",
  },
];

export const brands = [
  {
    name: "LA FABBRICA AVA",
    full: "AVASTONE",
    material: "Italian porcelain",
    note: "Italian ceramic surfaces, with AVASTONE large-format porcelain for worktops, bathrooms, furniture and architectural slabs. Marble and stone names describe the look; the material is porcelain.",
    image: "/brands/ava.jpg",
    alt: "Large-format white porcelain slab displayed in a bright showroom",
  },
  {
    name: "ENERGIEKER",
    material: "Italian porcelain",
    note: "Italian porcelain for floors, walls, outdoor living and large-format design. Confirm suitability for the exact product.",
    image: "/brands/energieker.jpg",
    alt: "Living room with large-format porcelain floors and walls",
  },
  {
    name: "LEONITH",
    material: "Glossy & matt porcelain",
    note: "Porcelain from Morbi, Gujarat, India, in glossy and matt finishes, including Statuario Pearl, Arabescato Gold, Marquina Nero, Luxor Blue and Taj Mahal.",
    image: "/brands/leonith.jpg",
    alt: "Gold-veined porcelain slab displayed on a stone plinth in a showroom",
  },
  {
    name: "LIOLI",
    material: "Large-format porcelain",
    note: "Large-format porcelain for floors, walls, cladding and architectural interiors. Formats include 1600×3200 mm and 1200×2400 mm.",
    image: "/brands/lioli.jpg",
    alt: "Large-format porcelain slabs standing in a showroom",
  },
  {
    name: "SPECTA",
    material: "Engineered quartz",
    note: "Engineered quartz from India’s ARL Group for indoor kitchen countertops, islands and vanity tops.",
    image: "/brands/specta.jpg",
    alt: "Kitchen island finished in pale grey engineered quartz",
  },
];

export const applications = [
  {
    title: "Kitchens & Worktops",
    text: "Worktops, islands and splashbacks. Compare quartz, porcelain, granite and marble for the kitchen.",
    image: img("photo-1556912167-f556f1f39fdf"),
    tag: "Kitchens",
  },
  {
    title: "Bathrooms",
    text: "Vanity tops and shower walls for a coordinated bathroom palette.",
    image: img("photo-1584622650111-993a426fbf0a"),
    tag: "Bathrooms",
  },
  {
    title: "Floors & Stairs",
    text: "Flooring and stair treads. Confirm finish and slip suitability for the exact product.",
    image: "/slabs/natural-stone.jpg",
    tag: "Floors",
  },
  {
    title: "Walls & Features",
    text: "Feature walls and TV backdrops.",
    image: img("photo-1600210492486-724fe5c67fb0"),
    tag: "Walls",
  },
  {
    title: "Furniture",
    text: "Dining tables, coffee tables and fitted furniture tops.",
    image: img("photo-1616486338812-3dadae4b4ace"),
    tag: "Furniture",
  },
  {
    title: "Commercial",
    text: "Reception desks, retail counters and commercial interiors.",
    image: img("photo-1517248135467-4c7edcad34c4"),
    tag: "Commercial",
  },
  {
    title: "Outdoor",
    text: "Terraces and landscaping. Confirm outdoor suitability for the exact product.",
    image: img("photo-1600585154340-be6161a56a0c"),
    tag: "Outdoor",
  },
  {
    title: "Façades",
    text: "External cladding and path features. Confirm the product and installation system.",
    image: img("photo-1600566752355-35792bedcfea"),
    tag: "Façades",
  },
];

export const navLinks = [
  { label: "Collections", href: "/collections" },
  { label: "Brands", href: "/#brands" },
  { label: "Applications", href: "/#applications" },
  { label: "Showroom", href: "/about#showroom" },
  { label: "About", href: "/about" },
];
