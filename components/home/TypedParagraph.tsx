"use client";

import { useTypewriter } from "@/app/hooks/useTypewriter";

const SENTENCES = [
  "Whether you are starting your first perfume business or restocking your store, Lufescent supplies quality perfumes, oils and body sprays in bulk, delivered across Nigeria.",
  "Whether you are launching your first perfume brand or replenishing your shelves, Lufescent supplies premium fragrances, oils and body mists in bulk, shipped across Nigeria.",
  "Whether you are building your first perfume hustle or topping up your stock, Lufescent supplies top-quality scents, oils and sprays in bulk, delivered nationwide.",
];
const LONGEST = SENTENCES.reduce((a, b) => (b.length > a.length ? b : a));

export default function TypedParagraph() {
  const text = useTypewriter(SENTENCES, { typeSpeed: 35, deleteSpeed: 12, pause: 2500 });

  return (
    <p
      className="mt-6 max-w-lg text-lg text-espresso/70 animate-fade-up"
      style={{ animationDelay: "450ms" }}
    >
      {/* Real sentence for screen readers and search engines */}
      <span className="sr-only">{SENTENCES[0]}</span>

      {/* Grid stacks an invisible copy of the longest sentence, so the height never jumps */}
      <span aria-hidden="true" className="inline-grid">
        <span className="invisible [grid-area:1/1]">{LONGEST}</span>
        <span className="[grid-area:1/1]">
          {text}
          <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-gold animate-blink" />
        </span>
      </span>
    </p>
  );
}