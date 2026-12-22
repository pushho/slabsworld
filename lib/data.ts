export const WHATSAPP_NUMBER = "971500000000"; // TODO: replace with the Slabs World WhatsApp number
export const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export type Product = {
  id: string;
  name: string;
  material: "Porcelain" | "Quartz";
  brand: string;
  colour: string;
  colourFamily: "White" | "Black" | "Beige" | "Grey";
  finish: "Polished" | "Matte" | "Satin";
  applications: string[];
  image: string;
};

const img = (id: string, w = 1000) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

export const HERO_IMAGE = img("photo-1600566752355-35792bedcfea", 1800);

export const products: Product[] = [
  {
    id: "white-gold-veining",
    name: "White with gold veining",
    material: "Porcelain",
    brand: "Ava Stone",
    colour: "White, gold veining",
    colourFamily: "White",
    finish: "Polished",
    applications: ["Feature walls", "Kitchen islands", "Wall cladding"],
    image: img("photo-1556911220-bff31c812dba"),
  },
  {
    id: "white-grey-veining",
    name: "White with grey veining",
    material: "Porcelain",
    brand: "EK · Energieker",
    colour: "White, grey veining",
    colourFamily: "White",
    finish: "Polished",
    applications: ["Kitchen countertops", "Bathroom vanities", "Flooring"],
    image: img("photo-1484154218962-a197022b5858"),
  },
  {
    id: "black-gold-veining",
    name: "Black with gold veining",
    material: "Porcelain",
    brand: "Leonith",
    colour: "Black, gold veining",
    colourFamily: "Black",
    finish: "Polished",
    applications: ["Feature walls", "Commercial spaces", "Hospitality"],
    image: img("photo-1616486338812-3dadae4b4ace"),
  },
  {
    id: "beige-linear",
    name: "Beige with linear texture",
    material: "Porcelain",
    brand: "Leoli",
    colour: "Beige, linear",
    colourFamily: "Beige",
    finish: "Matte",
    applications: ["Flooring", "Wall cladding", "Residential interiors"],
    image: img("photo-1600607687939-ce8a6c25118c"),
  },
  {
    id: "charcoal-stone",
    name: "Charcoal stone effect",
    material: "Porcelain",
    brand: "EK · Energieker",
    colour: "Charcoal, stone effect",
    colourFamily: "Grey",
    finish: "Matte",
    applications: ["Flooring", "Feature walls", "Commercial spaces"],
    image: img("photo-1517248135467-4c7edcad34c4"),
  },
  {
    id: "ivory-soft",
    name: "Ivory",
    material: "Porcelain",
    brand: "Ava Stone",
    colour: "Ivory",
    colourFamily: "Beige",
    finish: "Satin",
    applications: ["Bathroom vanities", "Feature walls", "Hospitality"],
    image: img("photo-1584622650111-993a426fbf0a"),
  },
  {
    id: "quartz-white-gold",
    name: "White quartz with gold veining",
    material: "Quartz",
    brand: "Specta",
    colour: "White, gold veining",
    colourFamily: "White",
    finish: "Polished",
    applications: ["Kitchen countertops", "Kitchen islands", "Bathroom vanities"],
    image: img("photo-1556912167-f556f1f39fdf"),
  },
  {
    id: "quartz-white-grey",
    name: "White quartz with grey veining",
    material: "Quartz",
    brand: "Specta",
    colour: "White, grey veining",
    colourFamily: "Grey",
    finish: "Polished",
    applications: ["Kitchen countertops", "Bathroom vanities", "Residential interiors"],
    image: img("photo-1620626011761-996317b8d101"),
  },
];

export const brands = [
  {
    name: "Ava Stone",
    material: "Porcelain Slabs",
  },
  {
    name: "EK",
    full: "Energieker",
    material: "Porcelain Slabs",
  },
  {
    name: "Leonith",
    material: "Porcelain Slabs",
  },
  {
    name: "Leoli",
    material: "Porcelain Slabs",
  },
  {
    name: "Specta",
    material: "Quartz Slabs",
  },
];

export const applications = [
  {
    title: "Kitchen Countertops & Islands",
    text: "Slabs for kitchen counters and islands.",
    image: img("photo-1556911220-bff31c812dba", 1100),
    tag: "Kitchens",
  },
  {
    title: "Bathroom Vanities",
    text: "Slabs for bathroom vanities and wet areas.",
    image: img("photo-1620626011761-996317b8d101", 1100),
    tag: "Bathrooms",
  },
  {
    title: "Wall Cladding & Feature Walls",
    text: "Porcelain slabs for interior walls.",
    image: img("photo-1600210492486-724fe5c67fb0", 1100),
    tag: "Walls",
  },
  {
    title: "Flooring",
    text: "Porcelain slabs for residential and commercial floors.",
    image: img("photo-1600607687920-ce8a6c25118c", 1100),
    tag: "Floors",
  },
  {
    title: "Commercial & Hospitality",
    text: "Slabs for hotels, restaurants, retail and workplaces.",
    image: img("photo-1517248135467-4c7edcad34c4", 1100),
    tag: "Commercial",
  },
  {
    title: "Residential Interiors",
    text: "Slabs for villas, apartments and home renovations.",
    image: img("photo-1615874959474-d609969a20ed", 1100),
    tag: "Residential",
  },
];

export const navLinks = [
  { label: "Products", href: "#products" },
  { label: "Brands", href: "#brands" },
  { label: "Applications", href: "#applications" },
  { label: "About", href: "#about" },
];
