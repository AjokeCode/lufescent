export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  image?: string; // e.g. "/products/oud-oil.jpg"
};

export const categories = [
  { name: "Arabian Perfumes", blurb: "Rich ouds and long-lasting Middle Eastern blends." },
  { name: "Perfume Oils", blurb: "Alcohol-free, concentrated and pure." },
  { name: "Body Sprays & Mists", blurb: "Everyday freshness at reseller-friendly prices." },
  { name: "Designer-Inspired", blurb: "Popular scents your customers keep asking for." },
  { name: "Gift Sets", blurb: "Beautifully packaged to gift your loved ones." },
  { name: "Mini & Travel Sizes", blurb: "Great starter stock for new resellers." },
] as const;


export const products: Product[] = [
  { id: "1", name: "Oud Royale Eau de Parfum", category: "Arabian Perfumes", description: "Warm, woody and unmistakably luxurious." },
  { id: "2", name: "Amber Night Eau de Parfum", category: "Arabian Perfumes", description: "Sweet amber with a smooth, lasting dry-down." },
  { id: "3", name: "White Musk Perfume Oil", category: "Perfume Oils", description: "Soft, clean and skin-close." },
  { id: "4", name: "Rose Attar Perfume Oil", category: "Perfume Oils", description: "Floral, rich and long-lasting." },
  { id: "5", name: "Vanilla Body Mist", category: "Body Sprays & Mists", description: "Light, sweet and everyday friendly." },
  { id: "6", name: "Fresh Citrus Body Spray", category: "Body Sprays & Mists", description: "Crisp, energising and affordable." },
  { id: "7", name: "Her Signature Gift Set", category: "Gift Sets", description: "Perfume plus body spray in gift packaging." },
  { id: "8", name: "Travel Trio Mini Set", category: "Mini & Travel Sizes", description: "Three bestselling scents in pocket sizes." },
];