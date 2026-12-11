"use client";

import Image, { StaticImageData } from "next/image";
import { useRef } from "react";

export default function HeroImage({ src, alt }: { src: StaticImageData; alt: string }) {
  const tiltRef = useRef<HTMLDivElement>(null);

  function onMove(e: React.MouseEvent) {
    const el = tiltRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  }

  function onLeave() {
    if (tiltRef.current) tiltRef.current.style.transform = "";
  }

  return (
    <div
      className="relative mx-auto w-full max-w-md animate-fade-up"
      style={{ animationDelay: "300ms" }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {/* Pulsing glow */}
      <div aria-hidden className="absolute -inset-8 rounded-full bg-gold/30 blur-3xl animate-pulse-glow" />

      {/* Rotating dashed ring */}
      <div aria-hidden className="absolute -inset-5 rounded-full border border-dashed border-gold/60 animate-spin-slow" />

      {/* Floating image with tilt */}
      <div className="animate-float">
        <div
          ref={tiltRef}
          className="relative aspect-square overflow-hidden rounded-[2rem] bg-cream shadow-2xl transition-transform duration-200 ease-out"
        >
          <Image
            src={src}
            alt={alt}
            fill
            priority
            placeholder="blur"
            sizes="(min-width: 768px) 28rem, 90vw"
            className="object-cover"
          />
          {/* Shimmer sweep */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent via-white/40 to-transparent animate-shimmer"
          />
        </div>
      </div>

      {/* Sparkles */}
      {[
        "-top-4 left-10",
        "top-1/3 -right-6",
        "-bottom-3 left-1/3",
      ].map((pos, i) => (
        <span
          key={pos}
          aria-hidden
          className={`absolute ${pos} h-3 w-3 rounded-full bg-gold animate-twinkle`}
          style={{ animationDelay: `${i * 0.9}s` }}
        />
      ))}

      {/* Floating chips */}
      <div
        className="absolute -left-2 bottom-8 sm:-left-8 animate-float"
        style={{ animationDelay: "-2s" }}
      >
        <span className="block rounded-full bg-white px-4 py-2 text-xs font-medium shadow-lg">
          ✨ Bulk pricing
        </span>
      </div>
      <div
        className="absolute -right-2 top-10 sm:-right-8 animate-float"
        style={{ animationDelay: "-4s" }}
      >
        <span className="block rounded-full bg-white px-4 py-2 text-xs font-medium shadow-lg">
          🚚 Nationwide delivery
        </span>
      </div>
    </div>
  );
}