export const siteConfig = {
  name: "Lufescent",
  tagline: "Your wholesale connection to beautiful fragrances",
  description:
    "Lufescent is a wholesale perfume supplier and distributor in Osogbo, Osun State, Nigeria. Buy perfumes, perfume oils, body sprays and gift sets in bulk and delivered nationwide.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lufescent.shop",
  email: "lufescent@gmail.com",
  phoneDisplay: "0903 936 7997",
  phoneTel: "+2349039367997",
  whatsapp: "2349039367997",
  location: "Osogbo, Osun State, Nigeria",
  socials: {
    instagram: "https://www.instagram.com/lufescent",
    tiktok: "https://www.tiktok.com/@lufescent",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Wholesale", href: "/wholesale" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;