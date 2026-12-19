// All storefront copy and products live here. Change BRAND and HOUSE to rename the house across the page.
export const BRAND = "VELORNE";
export const HOUSE = "Velorne";

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  alt: string;
};

export type Collection = {
  id: string;
  eyebrow: string;
  title: string;
  banner: { src: string; alt: string; position?: string };
  products: Product[];
  links: { label: string; href: string }[];
};

const p = (id: string, name: string, price: number, alt: string): Product => ({
  id,
  name,
  price,
  alt,
  image: `/images/products/${id}.webp`,
});

export const collections: Collection[] = [
  {
    id: "women",
    eyebrow: "Women",
    title: "Emblematic creations",
    banner: {
      src: "/images/women.jpg",
      alt: "Oxblood leather holdall resting beneath a tree",
      position: "50% 45%",
    },
    products: [
      p("tote", "Mirabel Tote", 1470, "Cognac leather tote with dark brown handles"),
      p("hobo", "Sera Hobo", 2000, "Burgundy leather hobo bag with a gold chain"),
      p("pochette", "Pochette Lune", 1250, "Forest green clutch with a gold chain strap"),
      p("dome", "Dôme Bag", 1480, "Cream domed handbag with tan trim and a gold padlock"),
    ],
    links: [
      { label: "Discover the selection", href: "#gifting" },
      { label: "Explore men’s pieces", href: "#men" },
    ],
  },
  {
    id: "perfume",
    eyebrow: "Perfume",
    title: "Iconic compositions",
    banner: {
      src: "/images/perfume.webp",
      alt: "Three perfume bottles on a lacquered ledge in front of an arch",
      position: "50% 70%",
    },
    products: [
      p("aube", "Aube Perfume", 265, "Pale aqua perfume bottle with a black cap"),
      p("rosier", "Rosier Perfume", 265, "Rose pink perfume bottle with a black cap"),
      p("ambre", "Ambre Perfume", 265, "Amber perfume bottle with a black cap"),
      p("nocturne", "Nocturne Perfume", 325, "Black perfume bottle with gold lettering"),
    ],
    links: [{ label: "Discover gifts", href: "#gifting" }],
  },
  {
    id: "men",
    eyebrow: "Men",
    title: "Signature pieces",
    banner: {
      src: "/images/men.jpg",
      alt: "Leather satchel open on navy cloth with a tie and notebooks",
      position: "50% 35%",
    },
    products: [
      p("wallet", "Carré Wallet", 385, "Charcoal grained leather wallet"),
      p("organiser", "Pocket Organiser", 365, "Tan leather organiser with a snap closure"),
      p("duffle", "Voyage Duffle 50", 2090, "Charcoal duffle bag with tan leather straps"),
      p("backpack", "Sentier Backpack", 2210, "Forest green leather backpack with tan straps"),
    ],
    links: [
      { label: "Explore women’s pieces", href: "#women" },
      { label: "Inside the house", href: "#house" },
    ],
  },
];

export const categories = [
  { name: "Bags", image: "/images/cat-bags.jpg", position: "52% 50%", href: "#women" },
  { name: "Small Leather Goods", image: "/images/cat-small.jpg", position: "32% 50%", href: "#men" },
  { name: "Jewellery", image: "/images/cat-jewellery.jpg", position: "76% 50%", href: "#women" },
  { name: "Travel", image: "/images/cat-travel.jpg", position: "50% 80%", href: "#men" },
  { name: "Backpacks", image: "/images/cat-backpacks.jpg", position: "30% 50%", href: "#men" },
  { name: "Women’s Shoes", image: "/images/cat-heels.jpg", position: "30% 50%", href: "#women" },
  { name: "Men’s Shoes", image: "/images/cat-shoes.jpg", position: "0% 50%", href: "#men" },
  { name: "Belts", image: "/images/cat-belts.jpg", position: "55% 50%", href: "#men" },
];

export const house = [
  {
    title: "History of the House",
    image: "/images/house-history.jpg",
    alt: "Stacked vintage travel trunks with paper labels",
    position: "50% 50%",
    link: "Explore",
    href: "#house",
  },
  {
    title: "Fashion Shows",
    image: "/images/house-shows.jpg",
    alt: "Guest in a pink belted coat and silver boots",
    position: "58% 50%",
    link: "Discover",
    href: "#women",
  },
  {
    title: "The Atelier",
    image: "/images/house-atelier.jpg",
    alt: "Hands finishing a piece of jewellery at a workbench",
    position: "50% 50%",
    link: "Step inside",
    href: "#house",
  },
];

export const navigation = [
  { label: "Gifts", href: "#gifting" },
  { label: "Women", href: "#women" },
  { label: "Perfume", href: "#perfume" },
  { label: "Men", href: "#men" },
  { label: "The House", href: "#house" },
];

export const allProducts = collections.flatMap((c) => c.products);

const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
export const formatPrice = (n: number) => gbp.format(n);
