const items = [
  "Bulk Pricing",
  "Nationwide Delivery",
  "Start Small",
  "WhatsApp Support",
  "Reseller-Friendly Rates",
  "Flexible Quantities",
  "Arabian Perfumes",
  "Perfume Oils",
];

function Group({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden}>
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="whitespace-nowrap px-8 font-serif text-2xl uppercase tracking-[0.2em] text-cream sm:text-3xl">
            {item}
          </span>
          <span aria-hidden className="text-xl text-gold">✦</span>
        </li>
      ))}
    </ul>
  );
}

export default function TrustBar() {
  return (
    <section aria-label="Why buy from us" className="overflow-hidden bg-espresso py-6">
      <div className="marquee-track group flex w-max animate-ticker hover:[animation-play-state:paused]">
        <Group />
        <Group hidden />
      </div>
    </section>
  );
}