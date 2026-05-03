export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  description: string;
  details: string[];
  sizes: string[];
  gradient: string;
  image?: string;
  isNew?: boolean;
  isFeatured?: boolean;
}

export interface Category {
  name: string;
  slug: string;
  description: string;
  gradient: string;
}

export const categories: Category[] = [
  {
    name: "Ethnic Wears",
    slug: "ethnic-wears",
    description: "Rooted in tradition, crafted for today",
    gradient: "linear-gradient(135deg, #5A2E18 0%, #7A4528 50%, #5A2E18 100%)",
  },
  {
    name: "Pakistani",
    slug: "pakistani",
    description: "Graceful silhouettes, timeless artistry",
    gradient: "linear-gradient(135deg, #3E1F0E 0%, #6B3820 50%, #3E1F0E 100%)",
  },
  {
    name: "Designer Wears",
    slug: "designer-wears",
    description: "Elevated style for every occasion",
    gradient: "linear-gradient(135deg, #6B4226 0%, #9E5E3A 50%, #6B4226 100%)",
  },
];

export const products: Product[] = [
  // Ethnic Wears
  {
    id: "mocha-block-print-churidar",
    name: "Mocha Block Print Churidar",
    price: 2999,
    category: "ethnic-wears",
    description:
      "A beautifully handcrafted block-print churidar in warm mocha tones. Features intricate traditional motifs on a soft cotton fabric — perfect for festive gatherings and everyday elegance.",
    details: [
      "100% pure cotton fabric",
      "Traditional block print motifs",
      "Comes with matching dupatta",
      "Churidar-cut bottom",
      "Hand wash cold",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    gradient: "linear-gradient(145deg, #5A2E18 0%, #8C5030 40%, #6B3820 100%)",
    image: "/mocha-block-print.png",
    isNew: true,
    isFeatured: true,
  },
  {
    id: "ivory-chikankari-churidar",
    name: "Ivory Chikankari Churidar",
    price: 3499,
    originalPrice: 4299,
    category: "ethnic-wears",
    description:
      "A classic ivory churidar set adorned with authentic Lucknowi chikankari embroidery. Light, breathable, and timelessly elegant — a wardrobe staple for every occasion.",
    details: [
      "Pure georgette with chikankari embroidery",
      "Straight kurta with side slits",
      "Comes with dupatta and churidar",
      "Dry clean recommended",
      "Available in custom lengths",
    ],
    sizes: ["S", "M", "L", "XL"],
    gradient: "linear-gradient(145deg, #C4A88A 0%, #F0E4D0 40%, #D4B896 100%)",
    image: "/ivory-chikankari.png",
    isFeatured: true,
  },
  {
    id: "terracotta-mirror-work-churidar",
    name: "Terracotta Mirror Work Churidar",
    price: 3799,
    category: "ethnic-wears",
    description:
      "A vibrant terracotta churidar set featuring hand-stitched mirror work and gota patti detailing. A stunning choice for celebrations and festivals.",
    details: [
      "Rayon fabric with mirror work",
      "Gota patti borders on kurta and dupatta",
      "Flared A-line kurta",
      "Comes with matching churidar and dupatta",
      "Hand wash gentle",
    ],
    sizes: ["S", "M", "L", "XL"],
    gradient: "linear-gradient(145deg, #8C3A20 0%, #C45A30 40%, #A04020 100%)",
    image: "/mocha-block-print.png",
    isNew: true,
  },
  {
    id: "sage-embroidered-churidar",
    name: "Sage Green Embroidered Churidar",
    price: 2799,
    category: "ethnic-wears",
    description:
      "A refreshing sage green churidar set with delicate thread embroidery along the neckline and cuffs. Effortlessly graceful for both casual and semi-formal wear.",
    details: [
      "Cotton-silk blend",
      "Thread embroidery on yoke and cuffs",
      "Straight-cut kurta",
      "Comes with churidar and dupatta",
      "Machine wash gentle cycle",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    gradient: "linear-gradient(145deg, #2A4A32 0%, #4A7C58 40%, #365A42 100%)",
    image: "/sage-green-embroidered.png",
  },

  // Pakistani
  {
    id: "caramel-lawn-churidar",
    name: "Caramel Lawn Churidar Set",
    price: 3999,
    category: "pakistani",
    description:
      "An exquisite Pakistani lawn churidar set in warm caramel tones with intricate digital print and embroidered neckline. Lightweight, airy, and effortlessly chic.",
    details: [
      "Premium Pakistani lawn fabric",
      "Digital print with embroidered neckline",
      "Three-piece: kurta, churidar, dupatta",
      "Straight-cut long kurta",
      "Hand wash cold",
    ],
    sizes: ["S", "M", "L", "XL"],
    gradient: "linear-gradient(145deg, #7A4A1A 0%, #C4882A 40%, #9A6020 100%)",
    image: "/ivory-chikankari.png",
    isFeatured: true,
  },
  {
    id: "cream-organza-pakistani-churidar",
    name: "Cream Organza Pakistani Churidar",
    price: 5499,
    originalPrice: 6999,
    category: "pakistani",
    description:
      "A breathtaking cream organza Pakistani churidar set with heavy embroidery and sequin detailing. Perfect for weddings, eid, and grand occasions.",
    details: [
      "Pure organza with sequin embroidery",
      "Heavy embroidered border on dupatta",
      "Three-piece set: kurta, churidar, dupatta",
      "Fully lined for comfort",
      "Dry clean only",
    ],
    sizes: ["S", "M", "L", "XL"],
    gradient: "linear-gradient(145deg, #B8A080 0%, #E8D5BE 40%, #CEB898 100%)",
    image: "/cream-organza-pakistani.png",
    isNew: true,
    isFeatured: true,
  },
  {
    id: "dusty-rose-pakistani-churidar",
    name: "Dusty Rose Pakistani Churidar",
    price: 4299,
    category: "pakistani",
    description:
      "A romantic dusty rose Pakistani churidar in fine karandi fabric with all-over floral embroidery. Feminine, graceful, and made for special moments.",
    details: [
      "Karandi fabric with floral embroidery",
      "Bell-sleeve long kurta",
      "Three-piece: kurta, churidar, dupatta",
      "Scalloped dupatta edges",
      "Dry clean recommended",
    ],
    sizes: ["S", "M", "L", "XL"],
    gradient: "linear-gradient(145deg, #6B3A4A 0%, #A05870 40%, #7A4255 100%)",
    image: "/mocha-block-print.png",
    isFeatured: true,
  },
  {
    id: "navy-khaddar-churidar",
    name: "Navy Khaddar Churidar Set",
    price: 3599,
    originalPrice: 4499,
    category: "pakistani",
    description:
      "A rich navy khaddar churidar set with contrast embroidery and hand-finished details. Warm, structured, and perfect for winter festive wear.",
    details: [
      "Khaddar fabric (winter weight)",
      "Contrast thread embroidery",
      "Three-piece: kurta, churidar, shawl",
      "Straight-cut with side slits",
      "Dry clean recommended",
    ],
    sizes: ["S", "M", "L", "XL"],
    gradient: "linear-gradient(145deg, #1E2A4A 0%, #2D4080 40%, #253060 100%)",
    image: "/cream-organza-pakistani.png",
    isNew: true,
  },

  // Designer Wears
  {
    id: "midnight-sequin-designer-churidar",
    name: "Midnight Sequin Designer Churidar",
    price: 7999,
    category: "designer-wears",
    description:
      "A showstopping midnight blue designer churidar set encrusted with all-over sequin work and zardozi embroidery. Designed for those who command attention.",
    details: [
      "Net fabric with sequin and zardozi work",
      "Fully lined inner",
      "Three-piece: anarkali kurta, churidar, dupatta",
      "Heavy embroidered dupatta",
      "Dry clean only",
    ],
    sizes: ["S", "M", "L", "XL"],
    gradient: "linear-gradient(145deg, #1E1B4B 0%, #4338CA 40%, #312E81 100%)",
    image: "/cream-organza-pakistani.png",
    isNew: true,
    isFeatured: true,
  },
  {
    id: "champagne-bridal-churidar",
    name: "Champagne Bridal Churidar",
    price: 12999,
    originalPrice: 16999,
    category: "designer-wears",
    description:
      "An opulent champagne designer churidar set with heavy zardozi, pearl, and crystal embellishments. A masterpiece for brides and grand celebrations.",
    details: [
      "Raw silk with zardozi, pearl & crystal work",
      "Heavily embroidered anarkali kurta",
      "Customisable sizing available",
      "Three-piece set with net dupatta",
      "Allow 2-3 weeks for delivery",
    ],
    sizes: ["S", "M", "L", "XL"],
    gradient: "linear-gradient(145deg, #92702B 0%, #D4A84B 40%, #B8922E 100%)",
    image: "/ivory-chikankari.png",
    isFeatured: true,
  },
  {
    id: "wine-velvet-designer-churidar",
    name: "Wine Velvet Designer Churidar",
    price: 8999,
    category: "designer-wears",
    description:
      "A luxurious wine velvet designer churidar with intricate resham embroidery and a dramatic flared silhouette. Perfect for weddings and black-tie events.",
    details: [
      "Premium velvet with resham embroidery",
      "Flared anarkali-cut kurta",
      "Three-piece set with chiffon dupatta",
      "Cancan lining for added volume",
      "Dry clean only",
    ],
    sizes: ["S", "M", "L", "XL"],
    gradient: "linear-gradient(145deg, #4C0519 0%, #BE123C 40%, #881337 100%)",
    image: "/mocha-block-print.png",
    isNew: true,
  },
  {
    id: "emerald-cut-work-designer-churidar",
    name: "Emerald Cut Work Designer Churidar",
    price: 9499,
    category: "designer-wears",
    description:
      "A striking emerald green designer churidar with intricate laser cut work and hand-finished embroidery. A bold, statement piece crafted for the fashion-forward woman.",
    details: [
      "Georgette with laser cut work overlay",
      "Hand-finished embroidery details",
      "A-line kurta with fitted churidar",
      "Embellished dupatta included",
      "Dry clean only",
    ],
    sizes: ["S", "M", "L", "XL"],
    gradient: "linear-gradient(145deg, #064E3B 0%, #0D9668 40%, #065F46 100%)",
    image: "/sage-green-embroidered.png",
    isFeatured: true,
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isFeatured);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.isNew);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export const INSTAGRAM_HANDLE = "kisatisu";
export const INSTAGRAM_URL = `https://ig.me/m/${INSTAGRAM_HANDLE}`;

export function getInstagramLink(product: Product, size?: string): string {
  return INSTAGRAM_URL;
}
