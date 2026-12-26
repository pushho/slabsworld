"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { brands } from "@/lib/data";

const defaultIndex = Math.max(
  0,
  brands.findIndex((brand) => brand.name === "LEONITH"),
);

export default function BrandExplorer() {
  const [active, setActive] = useState(defaultIndex);
  const brand = brands[active] ?? brands[0];
  const subtitle = (item: (typeof brands)[number]) =>
    item.full ? `${item.full} · ${item.material}` : item.material;

  return (
    <div className="mt-10 grid border-t border-ink/15 lg:grid-cols-[minmax(260px,0.38fr)_minmax(0,1fr)]">
      <div className="flex flex-col">
        {brands.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.name}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(index)}
              className={`flex flex-1 items-center justify-between gap-4 border-b border-ink/15 px-4 py-5 text-left transition-colors sm:px-5 ${
                selected ? "border-l-[3px] border-l-gold bg-ink text-white" : "border-l-[3px] border-l-transparent hover:bg-white/70"
              }`}
            >
              <span>
                <span className="font-display block text-[22px] font-extrabold tracking-tight sm:text-[26px]">{item.name}</span>
                <span className={`mt-1 block text-sm ${selected ? "text-white/70" : "text-ink/50"}`}>{subtitle(item)}</span>
              </span>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center text-lg ${
                  selected ? "bg-gold text-ink" : "text-ink/70"
                }`}
                aria-hidden
              >
                ↗
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex min-h-[420px] flex-col lg:min-h-[620px]">
        <div className="relative min-h-[280px] flex-1 bg-ink">
          <Image
            key={brand.image}
            src={brand.image}
            alt={brand.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 62vw"
            className="img-editorial object-cover"
          />
        </div>
        <div className="grid gap-4 bg-ink px-5 py-5 text-white sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)_auto] sm:items-end sm:gap-6 sm:px-6 sm:py-6">
          <div>
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-gold">{brand.material}</p>
            <p className="font-display mt-1 text-3xl font-black tracking-tight sm:text-4xl">{brand.name}</p>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/75">{brand.note}</p>
          <Link href="/collections#products" className="font-display w-fit border-b border-gold pb-0.5 text-sm font-bold text-white hover:text-gold">
            Explore collection ↗
          </Link>
        </div>
      </div>
    </div>
  );
}
