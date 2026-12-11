import perfume1 from "@/public/images/24k.jpeg";
import perfume2 from "@/public/images/9pm.jpeg";
import perfume3 from "@/public/images/asad.jpeg";
import perfume4 from "@/public/images/karis.jpeg";
import perfume5 from "@/public/images/mosufbig.jpeg";
import perfume6 from "@/public/images/mosufsmall.jpeg";
import perfume7 from "@/public/images/vanillacrush.jpeg";

export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  image?: string;
  price?: number | string;
  unit?: string;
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
  {
    id: "1",
    name: "24K Oud",
    category: "Arabian Perfumes",
    description: "A rich, oud-led Arabian fragrance with a warm, woody and luxurious character.",
    image: perfume1.src,
    price: 28000,
    unit: "dozen"
  },
  {
    id: "2",
    name: "9PM 50ml",
    category: "Arabian Perfumes",
    description: "Sweet and spicy with apple, cinnamon, vanilla and amber. A popular night-out scent.",
    image: perfume2.src,
    price: 48000,
    unit: "dozen"

  },
  {
    id: "3",
    name: "Asad perfume 100ml",
    category: "Arabian Perfumes",
    description: "A bold, warm-spicy fragrance with tobacco, vanilla and amber. Made for evening wear.",
    image: perfume3.src,
    price: 28000,
  },
  {
    id: "4",
    name: "Karis body spray",
    category: "Body Sprays & Mists",
    description: "A fresh, easy-to-wear body spray for everyday use.",
    image: perfume4.src,
    price: 36000,
    unit: "dozen"
  },
  {
    id: "5",
    name: "Vanilla Body Mist",
    category: "Body Sprays & Mists",
    description: "A soft, sweet vanilla mist for light, everyday freshness.",
    image: perfume7.src,
    price: 18000,
    unit: "dozen"
  },
  {
    id: "6",
    name: "Genie Collection Mosuf 50ml",
    category: "Arabian Perfumes",
    description: "A unisex oriental fragrance opening with grape and chocolate, settling into musk, oud and toffee.",
    image: perfume5.src,
    price: "48,000 per dozen",
    unit: "dozen"
  },
  {
    id: "7",
    name: "Genie Collection Mosuf 25ml",
    category: "Mini & Travel Sizes",
    description: "The same sweet, oud-and-toffee unisex scent in a compact 25ml size. Great for starter stock.",
    image: perfume6.src,
    price: "27,000 per dozen",
    unit: "dozen"
  },
];