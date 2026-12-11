"use client";

import { useTypewriter } from "@/app/hooks/useTypewriter";

const WORDS = ["fragrances.", "perfumes.", "scents.", "aromas."];
const LONGEST = WORDS.reduce((a, b) => (b.length > a.length ? b : a));

export default function HeroHeading() {
  const word = useTypewriter(WORDS);

  return (
    <h1
      className="font-serif text-4xl font-semibold leading-tight text-balance sm:text-5xl lg:text-6xl animate-fade-up"
      style={{ animationDelay: "150ms" }}
    >
      {/* Static text for screen readers and search engines */}
      <span className="sr-only">Your wholesale connection to beautiful fragrances.</span>

      <span aria-hidden="true">
        Your wholesale connection to beautiful{" "}
        {/* The invisible longest word reserves space, so the layout never jumps */}
        <span className="inline-grid text-left">
          <span className="invisible [grid-area:1/1]">{LONGEST}</span>
          <span className="italic text-gold [grid-area:1/1]">
            {word}
            <span className="ml-0.5 inline-block h-[0.85em] w-[3px] translate-y-[0.1em] bg-gold animate-blink" />
          </span>
        </span>
      </span>
    </h1>
  );
}