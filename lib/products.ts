import perfume1 from "@/public/images/24k.jpeg";
import perfume2 from "@/public/images/9pm.jpeg";
import perfume3 from "@/public/images/asad.jpeg";
import perfume4 from "@/public/images/karis.jpeg";
import perfume5 from "@/public/images/mosufbig.jpeg";
import perfume6 from "@/public/images/mosufsmall.jpeg";
import perfume7 from "@/public/images/vanillacrush.jpeg";
import perfume8 from "@/public/images/ashantee.jpeg";
import perfume9 from "@/public/images/bakarat.jpeg";
import perfume10 from "@/public/images/dove.jpeg";
import perfume11 from "@/public/images/freshoh.jpeg";
import perfume12 from "@/public/images/storm.jpeg";
import perfume13 from "@/public/images/penperfume.jpeg";
import perfume14 from "@/public/images/naseem.jpeg";
import perfume15 from "@/public/images/perfumeoil.jpeg";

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
  {name: "Air Fresheners", blurb: "Long-lasting scents for your home or car."}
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
    price: 48000,
    unit: "dozen"
  },
  {
    id: "7",
    name: "Genie Collection Mosuf 25ml",
    category: "Mini & Travel Sizes",
    description: "The same sweet, oud-and-toffee unisex scent in a compact 25ml size. Great for starter stock.",
    image: perfume6.src,
    price: 27000,
    unit: "dozen"
  },
  {
    id: "8",
    name: "Ashantee perfume 30ml",
    category: "Arabian Perfumes",
    description: "A bold, warm-spicy fragrance with tobacco, vanilla and amber. Made for evening wear.",
    image: perfume8.src,
    price: 23000,
    unit: "dozen"
  },
  {
    id: "9",
    name: "Bakarat perfume 25ml",
    category: "Arabian Perfumes",
    description: "A luxurious, long-lasting Arabian fragrance with a rich blend of oud, rose and sandalwood.",
    image: perfume9.src,
    price: 24000,
    unit: "dozen"
  },
  {
    id: "10",
    name: "Dove Body spray",
    category: "Body Sprays & Mists",
    description: "A gentle, refreshing body spray for everyday use.",
    image: perfume10.src,
    price: 48000,
    unit: "dozen"
  },
  {
    id: "11",
    name: "Fresh Oh air freshener",
    category: "Air Fresheners",
    description: "A fresh, long-lasting air freshener for everyday use.",
    image: perfume11.src,
    price: 28000,
    unit: "dozen"
  },
  {
    id: "12",
    name: "Storm elixir body spray",
    category: "Arabian Perfumes",
    description: "A fresh, invigorating body spray with a blend of citrus, floral and woody notes.",
    image: perfume12.src,
    price: 28500,
    unit: "dozen"
  }
,{
    id: "13",
    name: "Pen Perfume",
    category: "Mini & Travel Sizes",
    description: "A compact, travel-friendly perfume for on-the-go fragrance.",
    image: perfume13.src,
    price: 1000,
  },
  {
    id: "14",
    name: "Naseem oil 24ml",
    category: "Perfume Oils",
    description: "A concentrated perfume oil with a rich, long-lasting scent.",
    image: perfume14.src,
    price: 40000,
    unit: "dozen"
  },
  {
    id: "15",
    name: "Perfume Oil 3ml",
    category: "Perfume Oils",
    description: "A concentrated perfume oil with a rich, long-lasting scent.",
    image: perfume15.src,
    price: 3000,
    unit: "dozen"
  }
];