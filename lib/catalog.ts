import families from "./products.json";

// Change BRAND and HOUSE to rename the house across the site. Products live in products.json.
export const BRAND = "VELORNE";
export const HOUSE = "Velorne";

export type Product = {
  id: string;
  name: string;
  price: number;
  group: string;
  type: string;
  colour: string;
  tag?: string;
  alt: string;
  /** Studio shot, styled shot, close-up. */
  images: [string, string, string];
};

/** `category` is the slug of the page the photo opens when clicked. */
export type Photo = { src: string; alt: string; position?: string; category: string };

export const allProducts: Product[] = families.flatMap((f) =>
  f.colours.map((colour): Product => {
    const id = `${f.model}-${colour}`;
    return {
      id,
      name: f.name,
      price: f.price,
      group: f.group,
      type: f.type,
      colour,
      tag: f.tag,
      alt: `${colour[0].toUpperCase()}${colour.slice(1)} ${f.noun}`,
      images: [1, 2, 3].map((n) => `/images/products/${id}-${n}.webp`) as Product["images"],
    };
  }),
);

export const swatches: Record<string, string> = {
  aqua: "#a9d8d3",
  amber: "#e3b04f",
  black: "#17171a",
  burgundy: "#6d1b2a",
  charcoal: "#474b53",
  cognac: "#9c5028",
  cream: "#eadfc8",
  forest: "#2c5746",
  gold: "#cfa350",
  navy: "#22335c",
  rose: "#dba3a0",
  silver: "#c9ccd1",
  tan: "#bd7a45",
  violet: "#bfaedd",
  white: "#ffffff",
};

const photo = (category: string, name: string, alt: string, position?: string): Photo => ({
  src: `/images/${name}`,
  alt,
  position,
  category,
});

export const photos = {
  holdall: photo("bags", "women.jpg", "Oxblood leather holdall resting beneath a tree", "50% 45%"),
  satchel: photo("bags", "cat-bags.jpg", "Brown leather satchel on a stone wall", "52% 50%"),
  traveller: photo("backpacks", "hero.jpg", "Woman with windswept hair carrying a mustard backpack", "38% 30%"),
  coat: photo("womens-shoes", "house-shows.jpg", "Guest in a pink belted coat and silver boots", "58% 50%"),
  notes: photo("small-leather-goods", "men.jpg", "Leather satchel open on navy cloth with a tie and notebooks", "30% 35%"),
  coffee: photo("small-leather-goods", "cat-small.jpg", "Leather card case beside a cup of coffee", "32% 50%"),
  rings: photo("jewellery", "cat-jewellery.jpg", "Diamond ring and gold bands on blue cloth", "76% 50%"),
  suitcase: photo("travel", "cat-travel.jpg", "Hand carrying a vintage leather suitcase", "50% 80%"),
  trunks: photo("travel", "house-history.jpg", "Stacked vintage travel trunks with paper labels"),
  rucksack: photo("backpacks", "cat-backpacks.jpg", "Canvas rucksack with leather straps at sunset", "30% 50%"),
  heels: photo("womens-shoes", "cat-heels.jpg", "Black strappy heels beside a pink flower", "30% 50%"),
  brogues: photo("mens-shoes", "cat-shoes.jpg", "Tan leather brogues on a slatted crate", "50% 30%"),
  buckle: photo("belts", "cat-belts.jpg", "Leather belt with a steel buckle", "55% 50%"),
  atelier: photo("jewellery", "house-atelier.jpg", "Hands finishing a piece of jewellery at a workbench"),
  perfume: photo("perfume", "perfume.webp", "Three perfume bottles on a ledge in front of an arch", "50% 70%"),
};

export type Category = {
  slug: string;
  title: string;
  parent?: { label: string; slug: string };
  groups: string[];
  /** Large photo set inside the product grid. */
  feature: Photo;
  /** Wide photo with the closing message. */
  banner: Photo;
  heading: string;
  text: string;
  /** Tile on the home page. */
  tile?: Photo;
};

const women = { label: "Women", slug: "women" };
const men = { label: "Men", slug: "men" };

export const categories: Category[] = [
  {
    slug: "bags", title: "Handbags", parent: women, groups: ["bags"],
    feature: photos.satchel, banner: photos.holdall, tile: photos.satchel,
    heading: "Handbags for every journey",
    text: "Signature silhouettes in full-grain leather, finished with hand-set gold hardware.",
  },
  {
    slug: "small-leather-goods", title: "Small Leather Goods", parent: men, groups: ["small-leather-goods"],
    feature: photos.coffee, banner: photos.notes, tile: photos.coffee,
    heading: "Everyday companions",
    text: "Wallets, organisers and card holders cut from the same leather as our bags.",
  },
  {
    slug: "jewellery", title: "Jewellery", parent: women, groups: ["jewellery"],
    feature: photos.rings, banner: photos.atelier, tile: photos.rings,
    heading: "Light, held in metal",
    text: "Rings, hoops and chains shaped around the petals of the house emblem.",
  },
  {
    slug: "travel", title: "Travel", parent: men, groups: ["travel"],
    feature: photos.suitcase, banner: photos.trunks, tile: photos.suitcase,
    heading: "Made to be carried far",
    text: "Suitcases and duffles with reinforced corners, for weekends and long crossings.",
  },
  {
    slug: "backpacks", title: "Backpacks", parent: men, groups: ["backpacks"],
    feature: photos.rucksack, banner: photos.traveller, tile: photos.rucksack,
    heading: "Hands free, eyes up",
    text: "Structured leather backpacks with buckled pockets and padded straps.",
  },
  {
    slug: "womens-shoes", title: "Women’s Shoes", parent: women, groups: ["womens-shoes"],
    feature: photos.heels, banner: photos.coat, tile: photos.heels,
    heading: "A considered step",
    text: "Sculpted pumps and easy sneakers in supple calf leather.",
  },
  {
    slug: "mens-shoes", title: "Men’s Shoes", parent: men, groups: ["mens-shoes"],
    feature: photos.brogues, banner: photos.brogues, tile: photos.brogues,
    heading: "Built from the sole up",
    text: "Loafers and sneakers designed to look better with every wear.",
  },
  {
    slug: "belts", title: "Belts", parent: men, groups: ["belts"],
    feature: photos.buckle, banner: photos.buckle, tile: photos.buckle,
    heading: "The finishing line",
    text: "One strip of leather, one solid buckle, and stitching that follows every edge.",
  },
  {
    slug: "women", title: "Women", groups: ["bags", "womens-shoes", "jewellery"],
    feature: photos.coat, banner: photos.holdall,
    heading: "The women’s collection",
    text: "Handbags, shoes and jewellery designed to be worn together.",
  },
  {
    slug: "men", title: "Men", groups: ["backpacks", "travel", "small-leather-goods", "mens-shoes", "belts"],
    feature: photos.suitcase, banner: photos.notes,
    heading: "The men’s collection",
    text: "Leather goods, travel pieces and shoes with a quiet sense of purpose.",
  },
  {
    slug: "perfume", title: "Perfume", groups: ["perfume"],
    feature: photos.perfume, banner: photos.perfume,
    heading: "Compositions in glass",
    text: "Six perfumes, from the first light of Aube to the depth of Nocturne.",
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

/** Where a photo leads. On its own category page it leads one level up, so a click always goes somewhere. */
export function photoTarget(photo: Photo, current?: Category) {
  if (photo.category !== current?.slug) {
    return { href: `/category/${photo.category}`, label: getCategory(photo.category)!.title };
  }
  return current.parent
    ? { href: `/category/${current.parent.slug}`, label: `the ${current.parent.label.toLowerCase()}’s collection` }
    : { href: "/#gifting", label: "gifts" };
}

/** One colour of every design first, then the next colour, so neighbouring products always differ. */
export function productsIn({ groups }: Category) {
  const designs = groups.flatMap((g) => families.filter((f) => f.group === g));
  const rounds = Math.max(...designs.map((f) => f.colours.length));
  return Array.from({ length: rounds }, (_, i) =>
    designs.flatMap((f) => allProducts.filter((p) => p.id === `${f.model}-${f.colours[i]}` && p.group === f.group)),
  ).flat();
}

const pick = (...ids: string[]) => ids.map((id) => allProducts.find((p) => p.id === id)!);

export const collections = [
  {
    id: "women",
    title: "Emblematic creations",
    eyebrow: "Women",
    banner: photos.holdall,
    products: pick("tote-cognac", "hobo-burgundy", "pochette-forest", "dome-cream"),
    links: [
      { label: "Discover the selection", href: "/category/bags" },
      { label: "Explore women’s shoes", href: "/category/womens-shoes" },
    ],
  },
  {
    id: "perfume",
    title: "Iconic compositions",
    eyebrow: "Perfume",
    banner: photos.perfume,
    products: pick("aube-aqua", "rosier-rose", "ambre-amber", "nocturne-black"),
    links: [{ label: "Discover perfumes", href: "/category/perfume" }],
  },
  {
    id: "men",
    title: "Signature pieces",
    eyebrow: "Men",
    banner: { ...photos.notes, position: "50% 35%", category: "men" },
    products: pick("wallet-charcoal", "organiser-tan", "duffle-charcoal", "backpack-forest"),
    links: [
      { label: "Explore travel", href: "/category/travel" },
      { label: "Explore small leather goods", href: "/category/small-leather-goods" },
    ],
  },
];

export const house = [
  { title: "History of the House", photo: photos.trunks, link: "Explore travel", href: "/category/travel" },
  { title: "Fashion Shows", photo: photos.coat, link: "Discover the collection", href: "/category/women" },
  { title: "The Atelier", photo: photos.atelier, link: "See the jewellery", href: "/category/jewellery" },
];

export const navigation = [
  { label: "Women", href: "/category/women" },
  { label: "Handbags", href: "/category/bags" },
  { label: "Jewellery", href: "/category/jewellery" },
  { label: "Perfume", href: "/category/perfume" },
  { label: "Men", href: "/category/men" },
  { label: "Travel", href: "/category/travel" },
  { label: "Gifts", href: "/#gifting" },
];

const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
export const formatPrice = (n: number) => gbp.format(n);
