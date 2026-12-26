"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { products, whatsappLink, type Product } from "@/lib/data";

const materials = ["All materials", "Porcelain", "Quartz", "Natural Stone"] as const;
const colourFamilies = ["All colours", "White", "Black", "Beige", "Grey", "Blue"] as const;
const finishes = ["All finishes", "Glossy", "Matt", "Confirm"] as const;

function FilterRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="eyebrow mr-2 w-24 shrink-0 text-ink/45">{label}</span>
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={`border px-3.5 py-2 font-display text-[12.5px] font-semibold transition-all duration-200 ${
            value === o ? "border-ink bg-ink text-white" : "border-line bg-white text-ink/65 hover:border-gold hover:text-ink"
          }`}
          aria-pressed={value === o}
        >
          {o === "Confirm" ? "Ask us" : o}
        </button>
      ))}
    </div>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const enquire = () => {
    window.dispatchEvent(new CustomEvent("sw:enquire", { detail: product.name }));
    document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <article className="group flex flex-col border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_20px_45px_-20px_rgba(12,10,8,0.35)]">
      <div className="relative aspect-[5/4] overflow-hidden bg-stone-bg">
        <Image
          src={product.image}
          alt={`${product.name} ${product.material.toLowerCase()} slab — ${product.colour}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="img-editorial object-cover transition-transform duration-700 group-hover:scale-[1.05]"
          loading={index > 2 ? "lazy" : undefined}
        />
        <span className="absolute left-0 top-4 bg-ink px-3 py-1.5 font-display text-[10px] font-bold tracking-[0.22em] text-white">
          {product.material.toUpperCase()}
        </span>
        <span className="absolute bottom-4 right-4 flex h-8 w-8 items-center justify-center bg-gold font-display text-sm font-black text-ink opacity-0 transition-all duration-300 group-hover:opacity-100">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="eyebrow text-gold-dark">{product.brand}</p>
        <h3 className="font-display mt-2 text-[21px] font-extrabold leading-snug tracking-tight">{product.name}</h3>

        <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-line py-3.5 text-[13px]">
          <div>
            <dt className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">Colour</dt>
            <dd className="mt-1 font-semibold text-ink/80">{product.colour}</dd>
          </div>
          <div>
            <dt className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">Finish</dt>
            <dd className="mt-1 font-semibold text-ink/80">{product.finish === "Confirm" ? "Ask us" : product.finish}</dd>
          </div>
        </dl>

        <p className="mt-3 text-[12.5px] leading-relaxed text-ink/50">{product.spec}</p>
        <p className="mt-2 text-[13px] leading-relaxed text-ink/55">{product.applications.join("  ·  ")}</p>

        <div className="mt-auto flex items-stretch gap-2 pt-6 pr-16 sm:pr-0">
          <button
            onClick={enquire}
            className="h-12 flex-1 bg-ink px-4 font-display text-[13px] font-bold text-white transition-colors hover:bg-gold hover:text-ink"
          >
            Enquire
          </button>
          <a
            href={whatsappLink(`Hello Slabs World, I would like to enquire about ${product.name} (${product.brand}, ${product.material}). Please share availability and details.`)}
            target="_blank"
            rel="noreferrer"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
            className="flex h-12 w-12 shrink-0 items-center justify-center border border-line text-ink transition-colors hover:border-[#25d366] hover:bg-[#25d366] hover:text-white"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2Z" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Catalogue({ initialMaterial = "All materials" }: { initialMaterial?: string }) {
  const [material, setMaterial] = useState<string>(
    (materials as readonly string[]).includes(initialMaterial) ? initialMaterial : "All materials",
  );
  const [brand, setBrand] = useState<string>("All brands");
  const [colour, setColour] = useState<string>("All colours");
  const [finish, setFinish] = useState<string>("All finishes");
  const [query, setQuery] = useState("");

  const brandOptions = useMemo(() => ["All brands", ...Array.from(new Set(products.map((p) => p.brand)))], []);

  const q = query.trim().toLowerCase();
  const filtered = products.filter(
    (p) =>
      (material === "All materials" || p.material === material) &&
      (brand === "All brands" || p.brand === brand) &&
      (colour === "All colours" || p.colourFamily === colour) &&
      (finish === "All finishes" || p.finish === finish) &&
      (!q || [p.name, p.brand, p.material, p.colour, p.finish, ...p.applications].join(" ").toLowerCase().includes(q)),
  );

  const hasFilters = material !== "All materials" || brand !== "All brands" || colour !== "All colours" || finish !== "All finishes" || q !== "";
  const reset = () => {
    setMaterial("All materials");
    setBrand("All brands");
    setColour("All colours");
    setFinish("All finishes");
    setQuery("");
  };

  return (
    <section id="products" className="scroll-mt-20 bg-stone-bg py-18">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-3 text-gold-dark">
              <span className="inline-block h-px w-10 bg-gold" /> Products
            </p>
            <h2 className="font-display mt-4 text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
              Browse slabs by
              <br />
              material, brand <span className="text-gold-dark">and finish.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/60">
            These are catalogue designs from our current collections. Choose a slab and send an enquiry. We will confirm availability, format and specification. A listing is not a stock commitment.
          </p>
        </div>

        {/* Search + filters */}
        <div className="mt-12 divide-y divide-line border border-line bg-white px-5 pr-20 sm:px-6 sm:pr-6">
          <div className="flex flex-wrap items-center gap-2 py-4">
            <label htmlFor="slab-search" className="eyebrow mr-2 w-24 shrink-0 text-ink/45">Search</label>
            <div className="relative min-w-[220px] flex-1">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35" aria-hidden>
                <circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" strokeLinecap="round" />
              </svg>
              <input
                id="slab-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, brand, colour or use — e.g. Statuario, kitchen, blue…"
                className="w-full border border-line bg-stone-bg py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink/35 transition focus:border-gold focus:bg-white focus:outline-none"
              />
            </div>
            {query && (
              <button onClick={() => setQuery("")} className="font-display text-sm font-bold text-gold-dark underline-offset-4 hover:underline">
                Clear search
              </button>
            )}
          </div>
          <div className="py-4"><FilterRow label="Material" options={materials} value={material} onChange={setMaterial} /></div>
          <div className="py-4"><FilterRow label="Brand" options={brandOptions} value={brand} onChange={setBrand} /></div>
          <div className="grid gap-x-8 lg:grid-cols-2">
            <div className="py-4"><FilterRow label="Colour" options={colourFamilies} value={colour} onChange={setColour} /></div>
            <div className="py-4"><FilterRow label="Finish" options={finishes} value={finish} onChange={setFinish} /></div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <p className="font-display text-sm font-semibold text-ink/60" aria-live="polite">
            Showing <span className="text-ink">{filtered.length}</span> of {products.length} slabs
          </p>
          {hasFilters && (
            <button onClick={reset} className="font-display text-sm font-bold text-gold-dark underline-offset-4 hover:underline">
              Clear all filters
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        ) : (
          <div className="mt-6 border border-dashed border-ink/25 bg-white px-6 py-16 text-center">
            <p className="font-display text-xl font-extrabold">No slabs match these filters.</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink/60">
              Clear the filters, or send an enquiry and we will suggest suitable options.
            </p>
            <button onClick={reset} className="mt-6 bg-ink px-6 py-3 font-display text-sm font-bold text-white hover:bg-gold hover:text-ink">
              Clear filters
            </button>
          </div>
        )}

        <p className="mt-8 text-xs leading-relaxed text-ink/45">
          Design availability, finishes and dimensions are subject to confirmation. Natural-stone photographs on this page are illustrative. View the physical slab before ordering.
        </p>
      </div>
    </section>
  );
}
