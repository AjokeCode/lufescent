import Image from "next/image";
import { Product } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";

export default function ProductCard({ product }: { product: Product }) {
  const price = formatPrice(product.price);
  const unit = product.unit ?? "piece";

const message = price
  ? `Hello Lufescent, I'd like to order: ${product.name} (${price} per ${unit}). Please confirm availability and the minimum quantity.`
  : `Hello Lufescent, I'd like wholesale pricing for: ${product.name}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-espresso/10 bg-white transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-square bg-sand">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center font-serif text-6xl text-gold/50">L</div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs uppercase tracking-widest text-gold">{product.category}</p>
        <h3 className="mt-1 font-serif text-lg font-semibold">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm text-espresso/65">{product.description}</p>

       {price && (
  <p className="mt-4 flex items-baseline gap-1.5">
    <span className="font-serif text-2xl font-semibold text-espresso">{price}</span>
    <span className="text-sm text-espresso/60">/ {unit}</span>
  </p>
)}

        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 rounded-full bg-espresso px-4 py-2.5 text-center text-sm text-cream transition-colors hover:bg-gold"
        >
          Order on WhatsApp
        </a>
      </div>
    </article>
  );
}