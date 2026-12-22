import data from "./products.json";

type Family = Omit<Product, "id" | "colour" | "alt" | "images" | "reference" | "gallery" | "look"> & {
  /** Extra photos for the product page, named public/images/original/{id}-{name}.webp. */
  gallery?: string[];
  look?: string;
  colours: string[];
  /** Photos are in public/images/original instead of public/images/products. */
  original?: boolean;
};
const families: Family[] = data;

// Change BRAND and HOUSE to rename the house across the site. Products live in products.json.
export const BRAND = "VELORNE";
export const HOUSE = "Velorne";

export type Product = {
  id: string;
  /** Colours of one design share a model. */
  model: string;
  name: string;
  /** What it is, in a few words, e.g. "small monogram top-handle bag". */
  noun: string;
  /** Reference number shown on the product page. */
  reference: string;
  price: number;
  group: string;
  type: string;
  colour: string;
  tag?: string;
  alt: string;
  /** The first is the main shot, the second appears on hover. */
  images: string[];
  /** Photos for the product page: square studio shots when there is a full set, otherwise the card photos. */
  gallery: { srcs: string[]; square: boolean };
  /** A styled photo for "Get the set". */
  look?: string;
};

/** `category` is the slug of the page the photo opens when clicked. */
export type Photo = { src: string; alt: string; position?: string; category: string };

/** Single colours shown with an original photo and name, inside a family that otherwise uses renders. */
const originals: Record<string, string> = {
  "aube-aqua": "Imagination Perfume",
  "rosier-rose": "Attrape-Rêves Perfume",
  "ambre-amber": "L’Immensité Perfume",
  "nocturne-black": "Ombre Nomade Perfume",
  "wallet-onyx": "Multiple Wallet",
  "organiser-winter": "Pocket Organiser",
  "duffle-onyx": "Keepall Bandoulière 55",
  "backpack-onyx": "Discovery MM Backpack",
};

/** A stable made-up reference such as M46977, so the same product always shows the same number. */
function reference(id: string) {
  let n = 7;
  for (const c of id) n = (n * 31 + c.charCodeAt(0)) % 90000;
  return `M${10000 + n}`;
}

export const allProducts: Product[] = families.flatMap((f) =>
  f.colours.map((colour): Product => {
    const id = `${f.model}-${colour}`;
    const images = f.original || originals[id]
      ? [1, 2].map((n) => `/images/original/${id}-${n}.webp`)
      : [1, 2, 3].map((n) => `/images/products/${id}-${n}.webp`);
    return {
      id,
      model: f.model,
      name: originals[id] ?? f.name,
      noun: f.noun,
      reference: reference(id),
      price: f.price,
      group: f.group,
      type: f.type,
      colour,
      tag: f.tag,
      alt: `${colour[0].toUpperCase()}${colour.slice(1)} ${f.noun}`,
      images,
      gallery: f.gallery
        ? { srcs: f.gallery.map((n) => `/images/original/${id}-${n}.webp`), square: true }
        : { srcs: images, square: false },
      look: f.look && `/images/original/${id}-${f.look}.webp`,
    };
  }),
);

/** Round-up photos for the row of types at the top of a category page. */
export const typePhotos: Record<string, string> = {
  Speedy: "/images/original/type-speedy.webp",
  Alma: "/images/original/type-alma.webp",
  Neverfull: "/images/original/type-neverfull.webp",
  Multipass: "/images/original/type-multipass.webp",
  Noé: "/images/original/type-noe.webp",
};

export const swatches: Record<string, string> = {
  aqua: "#a9d8d3",
  amber: "#e3b04f",
  black: "#17171a",
  burgundy: "#6d1b2a",
  charcoal: "#474b53",
  cognac: "#9c5028",
  cream: "#eadfc8",
  espresso: "#3a251c",
  forest: "#2c5746",
  gold: "#cfa350",
  navy: "#22335c",
  onyx: "#2a2b31",
  rose: "#dba3a0",
  silver: "#c9ccd1",
  tan: "#bd7a45",
  violet: "#bfaedd",
  white: "#ffffff",
  winter: "#f3f0e9",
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

/** Home page photos, in public/images/original. */
export const homePhotos = {
  hero: photo("bags", "original/hero.webp", "Woman holding a large brown monogram tote beside a blue train in the steam", "58% 50%"),
  snow: photo("bags", "original/snow.webp", "Open monogram travel bag on snow, holding a silver wallet and a card case", "50% 50%"),
  scent: photo("perfume", "original/scent.webp", "Aqua perfume bottle and a navy ribbon in front of an arched window", "28% 50%"),
  desk: photo("men", "original/desk.webp", "White organiser printed with skiers and pine trees, train tickets and a green notebook under a brass lamp", "50% 50%"),
  handle: photo("travel", "original/handle.webp", "Tan leather trunk handle on cream leather"),
  runway: photo("women", "original/runway.webp", "Runway paved with coloured vintage trunks"),
  bench: photo("bags", "original/bags-bench.webp", "Puppy in a red striped tote on a station bench beside a Christmas tree"),
  boarding: photo("bags", "original/bags-train.webp", "Woman in a white suit and brown boots boarding a blue train with a small monogram bag"),
  arts: photo("jewellery", "original/arts.webp", "Louis Vuitton Arts & Culture Program"),
};

export type Category = {
  slug: string;
  title: string;
  parent?: { label: string; slug: string };
  groups: string[];
  /** Large photo set inside the product grid. */
  feature: Photo;
  /** Second large photo, further down a long grid. */
  feature2?: Photo;
  /** Wide photo with the closing message. */
  banner: Photo;
  heading: string;
  text: string;
};

const women = { label: "Women", slug: "women" };
const men = { label: "Men", slug: "men" };

export const categories: Category[] = [
  {
    slug: "bags", title: "Handbags", parent: women, groups: ["bags"],
    feature: homePhotos.bench, feature2: homePhotos.boarding, banner: homePhotos.snow,
    heading: "Women’s handbags for holidays",
    text: "Signature silhouettes with refined details, from the smallest Speedy to a tote that carries everything.",
  },
  {
    slug: "small-leather-goods", title: "Small Leather Goods", parent: men, groups: ["small-leather-goods"],
    feature: photos.coffee, banner: photos.notes,
    heading: "Everyday companions",
    text: "Wallets, organisers and card holders cut from the same leather as our bags.",
  },
  {
    slug: "jewellery", title: "Jewellery", parent: women, groups: ["jewellery"],
    feature: photos.rings, banner: photos.atelier,
    heading: "Light, held in metal",
    text: "Rings, hoops and chains shaped around the petals of the house emblem.",
  },
  {
    slug: "travel", title: "Travel", parent: men, groups: ["travel"],
    feature: photos.suitcase, banner: photos.trunks,
    heading: "Made to be carried far",
    text: "Suitcases and duffles with reinforced corners, for weekends and long crossings.",
  },
  {
    slug: "backpacks", title: "Backpacks", parent: men, groups: ["backpacks"],
    feature: photos.rucksack, banner: photos.traveller,
    heading: "Hands free, eyes up",
    text: "Structured leather backpacks with buckled pockets and padded straps.",
  },
  {
    slug: "womens-shoes", title: "Women’s Shoes", parent: women, groups: ["womens-shoes"],
    feature: photos.heels, banner: photos.coat,
    heading: "A considered step",
    text: "Sculpted pumps and easy sneakers in supple calf leather.",
  },
  {
    slug: "mens-shoes", title: "Men’s Shoes", parent: men, groups: ["mens-shoes"],
    feature: photos.brogues, banner: photos.brogues,
    heading: "Built from the sole up",
    text: "Loafers and sneakers designed to look better with every wear.",
  },
  {
    slug: "belts", title: "Belts", parent: men, groups: ["belts"],
    feature: photos.buckle, banner: photos.buckle,
    heading: "The finishing line",
    text: "One strip of leather, one solid buckle, and stitching that follows every edge.",
  },
  {
    slug: "women", title: "Women", groups: ["bags", "womens-shoes", "jewellery"],
    feature: homePhotos.boarding, banner: homePhotos.snow,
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

/** The eight tiles in the framed panel on the home page. */
export const tiles = [
  { title: "Women’s Bags", href: "/category/bags", src: "/images/original/women-bags.webp" },
  { title: "Women’s Small Leather Goods", href: "/category/small-leather-goods", src: "/images/original/women-small-leather.webp" },
  { title: "Women’s Accessories", href: "/category/jewellery", src: "/images/original/women-accessories.webp" },
  { title: "Travel", href: "/category/travel", src: "/images/original/travel.webp" },
  { title: "Men’s Bags", href: "/category/backpacks", src: "/images/original/men-bags.webp" },
  { title: "Men’s Wallets and Small Leather Goods", href: "/category/small-leather-goods", src: "/images/original/men-small-leather.webp" },
  { title: "Men’s Shoes", href: "/category/mens-shoes", src: "/images/original/men-shoes.webp" },
  { title: "Men’s Accessories", href: "/category/belts", src: "/images/original/men-accessories.webp" },
];

export const collections = [
  {
    id: "women",
    title: "Emblematic creations",
    eyebrow: "Women",
    banner: homePhotos.snow,
    products: pick("boston-espresso", "hobo-espresso", "pochette-espresso", "dome-espresso"),
    links: [
      { label: "Discover the selection", href: "/category/bags" },
      { label: "Explore small leather goods", href: "/category/small-leather-goods" },
    ],
  },
  {
    id: "perfume",
    title: "Iconic compositions",
    eyebrow: "Perfume",
    banner: homePhotos.scent,
    products: pick("aube-aqua", "rosier-rose", "ambre-amber", "nocturne-black"),
    links: [{ label: "Discover perfumes", href: "/category/perfume" }],
  },
  {
    id: "men",
    title: "Signature pieces",
    eyebrow: "Men",
    banner: homePhotos.desk,
    products: pick("wallet-onyx", "organiser-winter", "duffle-onyx", "backpack-onyx"),
    links: [
      { label: "Explore city bags", href: "/category/backpacks" },
      { label: "Explore small leather goods", href: "/category/small-leather-goods" },
    ],
  },
];

export const house = [
  { title: "History of the House", photo: homePhotos.handle, link: "Explore", href: "/category/travel" },
  { title: "Fashion Shows", photo: homePhotos.runway, link: "Discover", href: "/category/women" },
  { title: "Arts & Culture Program", photo: homePhotos.arts, link: "The program", href: "/category/jewellery" },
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

export const getProduct = (id: string) => allProducts.find((p) => p.id === id);

/** The category page a product belongs to: its own group first, then the department that holds it. */
export const categoryOf = (p: Product) => categories.find((c) => c.groups.length === 1 && c.groups[0] === p.group) ?? categories.find((c) => c.groups.includes(p.group))!;

/** Every colour of the same design, this one included. */
export const coloursOf = (p: Product) => allProducts.filter((o) => o.model === p.model && o.group === p.group);

/** Other designs of the same type, one per design, in this colour when there is one. */
export function sizesOf(p: Product) {
  const others = allProducts.filter((o) => o.type === p.type && o.group === p.group && o.model !== p.model);
  const models = [...new Set(others.map((o) => o.model))];
  return models.map((m) => others.find((o) => o.model === m && o.colour === p.colour) ?? others.find((o) => o.model === m)!);
}

/** Pieces from other departments to wear with it. */
export function theSet(p: Product) {
  const groups = ["small-leather-goods", "jewellery", "perfume", "womens-shoes", "belts", "bags"].filter((g) => g !== p.group);
  return groups.slice(0, 4).map((g, i) => allProducts.filter((o) => o.group === g)[(p.price + i) % 3] ?? allProducts.find((o) => o.group === g)!);
}

/** Same department, different design, starting next to this one so every product shows different neighbours. */
export function alsoLike(p: Product) {
  const same = allProducts.filter((o) => o.group === p.group && o.model !== p.model);
  const start = Math.max(0, same.findIndex((o) => o.price >= p.price));
  return [...same.slice(start), ...same.slice(0, start)].filter((o, i, all) => all.findIndex((x) => x.model === o.model) === i).slice(0, 4);
}

const care: Record<string, string[]> = {
  bags: ["Coated canvas with natural cowhide trim", "Textile lining", "Gold-colour hardware", "Zip or press-stud closure", "Inside flat pocket"],
  "small-leather-goods": ["Grained calf leather", "Textile lining", "Card slots and a flat pocket", "Gold-colour hardware"],
  perfume: ["Eau de parfum", "Refillable glass bottle", "Hand-finished stopper", "Made in France"],
  jewellery: ["Gold-colour metal", "Engraved house emblem", "Lobster clasp", "Presented in a gift box"],
  travel: ["Coated canvas with natural cowhide trim", "Reinforced corners", "Detachable shoulder strap", "Name tag"],
};

/** The written description and feature list for the product page. */
export function describe(p: Product) {
  return {
    text: `The ${p.name} is a ${p.noun}, made in our ateliers with the attention given to every ${HOUSE} piece. Its proportions carry the essentials of the day with ease, while details such as the hand-painted edges and the carefully placed stitching are designed to soften and colour with time, so it becomes more personal with each use.`,
    features: care[p.group] ?? ["Smooth calf leather", "Hand-painted edges", "Tonal stitching", "Made in Italy"],
  };
}
