import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import Header from "@/components/Header";
import CollectionsCatalogue from "@/components/CollectionsCatalogue";
import EnquiryForm from "@/components/EnquiryForm";
import Footer, { WhatsAppFloat } from "@/components/Footer";
import { Brands, Consultation } from "@/components/Sections";
import { CONTACT, brands, products, whatsappLink } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Slabs Collection — Porcelain, Quartz & Natural Stone Slabs UAE | Slabs World" },
  description:
    "Explore porcelain, quartz, marble and granite slabs for homes and projects in Dubai and across the UAE. Compare materials, finishes and formats, then shortlist designs at the Slabs World Al Quoz showroom.",
  alternates: { canonical: "/collections" },
  openGraph: {
    title: "Slabs Collection — Porcelain, Quartz & Natural Stone Slabs UAE",
    description:
      "Compare porcelain, quartz and natural stone slabs by material, brand, colour and finish. Showroom in Al Quoz, Dubai — supply across the UAE.",
    url: "/collections",
    type: "website",
    images: [{ url: "/slabs/statuario-pearl.jpg", width: 1200, height: 630, alt: "Leonith Statuario Pearl porcelain slab" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Slabs Collection",
  url: "https://www.slabsworld.com/collections",
  description:
    "Porcelain, quartz, marble and granite slabs in Dubai, with a showroom in Al Quoz. Compare materials, finishes and formats, then confirm availability for each enquiry.",
  mainEntity: {
    "@type": "ItemList",
    name: "Catalogue slabs",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: p.name,
        material: p.material,
        brand: { "@type": "Brand", name: p.brand },
        color: p.colour,
        description: `${p.brand} ${p.material.toLowerCase()} slab — ${p.colour}. ${p.spec}`,
      },
    })),
  },
};

const wrap = "mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12";

const countFor = (material: string) => products.filter((p) => p.material === material).length;

/* ── Category index (mirrors the live collections page) ───────────── */
const categories = [
  {
    no: "01",
    name: "Porcelain Slabs",
    material: "Porcelain",
    brands: "LA FABBRICA AVA · ENERGIEKER · LEONITH · LIOLI",
    text: "Large-format porcelain for kitchens, bathrooms, walls, floors and furniture. A marble-look porcelain is not natural marble.",
    image: "/slabs/statuario-pearl.jpg",
    alt: "Leonith Statuario Pearl porcelain slab",
    href: "/collections?material=Porcelain#products",
  },
  {
    no: "02",
    name: "Quartz Slabs",
    material: "Quartz",
    brands: "SPECTA",
    text: "Engineered quartz for indoor kitchen countertops, islands and bathroom vanities. Follow the selected product's heat and care guidance.",
    image: "/slabs/quartz-slab.jpg",
    alt: "Quartz slab displayed for selection",
    href: "/collections?material=Quartz#products",
  },
  {
    no: "03",
    name: "Natural Stone Slabs",
    material: "Natural Stone",
    brands: "MARBLE · GRANITE · QUARTZITE · ONYX · TRAVERTINE",
    text: "Marble, granite, quartzite, onyx and travertine. Each slab varies — ask for current photographs, finish options and usable dimensions.",
    image: "/slabs/crema-marfil.jpg",
    alt: "Illustrative cream-beige natural stone slab, not current stock",
    href: "/collections?material=Natural%20Stone#products",
  },
  {
    no: "04",
    name: "Tiles & Large Formats",
    material: null as string | null,
    brands: "PORCELAIN TILES · 1600 × 3200 MM · 1200 × 2400 MM",
    text: "Porcelain tiles and large-format pieces for floors, walls, cladding and architectural interiors. Tell us the format you need.",
    image: "/brands/lioli.jpg",
    alt: "Large-format porcelain slabs standing in a showroom",
    href: "#enquiry",
  },
];

/* ── Cover ────────────────────────────────────────────────────────── */
function Cover() {
  const strip = [
    { src: "/slabs/statuario-pearl.jpg", alt: "Leonith Statuario Pearl porcelain slab", label: "Statuario Pearl · Leonith", position: "object-center" },
    { src: "/slabs/quartz-slab.jpg", alt: "SPECTA quartz slab", label: "Quartz · SPECTA", position: "object-center" },
    { src: "/slabs/crema-marfil.jpg", alt: "Crema Marfil natural stone slab", label: "Crema Marfil · Natural stone", position: "object-center" },
  ];
  return (
    <section id="top" className="bg-ink text-white">
      <div className={`${wrap} pb-12 pt-32 lg:pb-16 lg:pt-40`}>
        <nav aria-label="Breadcrumb" className="animate-fade-up">
          <ol className="flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">
            <li><Link href="/" className="transition hover:text-gold">Home</Link></li>
            <li aria-hidden className="text-gold">/</li>
            <li aria-current="page" className="text-gold">Collections</li>
          </ol>
        </nav>

        <p className="eyebrow animate-fade-up delay-100 mt-10 flex items-center gap-3 text-gold">
          <span className="inline-block h-px w-10 bg-gold" aria-hidden />
          Slabs Collection · Dubai, UAE
        </p>

        <h1 className="font-display mt-6 text-[11.5vw] font-black leading-[0.95] tracking-[-0.02em] sm:text-7xl lg:text-[88px] xl:text-[104px]">
          <span className="animate-fade-up delay-100 block">Find the surface</span>
          <span className="animate-fade-up delay-200 block">
            for your <span className="text-gold">project.</span>
          </span>
        </h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="animate-fade-up delay-300 max-w-xl space-y-3 text-lg leading-relaxed text-white/75 lg:col-span-7">
            <p>Explore porcelain, quartz, marble and granite slabs for homes and projects in Dubai and across the UAE.</p>
            <p>Compare materials, finishes and formats, then shortlist designs with us at our Al Quoz showroom. Full slabs or prepared pieces can be discussed to your drawings and agreed scope; availability is confirmed for each enquiry.</p>
          </div>
          <div className="animate-fade-up delay-400 flex flex-col items-start gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 lg:col-span-5 lg:justify-end">
            <a href="#products" className="group inline-flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center bg-gold text-ink transition-transform duration-300 group-hover:translate-y-1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden>
                  <path d="M12 4v16m-6-6 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="font-display text-[15px] font-bold text-white">Browse the slabs</span>
            </a>
            <a
              href={whatsappLink("Hello Slabs World, I would like to discuss my slab requirements.")}
              target="_blank"
              rel="noreferrer"
              className="link-line font-display text-[15px] font-semibold text-white/80 hover:text-white"
            >
              Discuss your requirements
            </a>
          </div>
        </div>

        <dl className="animate-fade-up delay-400 mt-12 grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-4">
          {[
            ["03", "Material families"],
            [String(brands.length).padStart(2, "0"), "International brands"],
            [String(products.length).padStart(2, "0"), "Catalogue designs"],
            ["Al Quoz", "Dubai showroom"],
          ].map(([value, label]) => (
            <div key={label} className="flex flex-col bg-ink px-5 py-5">
              <dt className="order-2 mt-1 text-[13px] text-white/50">{label}</dt>
              <dd className="order-1 font-display text-2xl font-black tracking-tight text-gold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={`grid max-w-[1440px] grid-cols-1 gap-2.5 pb-16 sm:grid-cols-3 sm:gap-3 ${wrap}`}>
        {strip.map((s) => (
          <figure key={s.src} className="group relative aspect-[16/10] overflow-hidden sm:aspect-[4/3]">
            <Image src={s.src} alt={s.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className={`img-editorial object-cover transition-transform duration-700 group-hover:scale-[1.03] ${s.position}`} />
            <figcaption className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] bg-ink px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.12em] text-white">
              {s.label}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ── 01 · Collections by material ─────────────────────────────────── */
function CategoryIndex() {
  return (
    <section id="categories" className="scroll-mt-28 border-y border-line bg-stone-bg py-16 sm:py-20 lg:py-24">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow flex items-center gap-3 text-gold-dark">
              <span className="inline-block h-px w-10 bg-gold" aria-hidden /> Collections <span className="text-ink/30">01</span>
            </p>
            <h2 className="font-display mt-4 text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
              Start with the <span className="text-gold-dark">material.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/60">
            Four ways into the collection. Choose a material to filter the catalogue below — or send us the drawings and we will shortlist for you.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.no}
              href={c.href}
              className="group flex flex-col border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_20px_45px_-20px_rgba(12,10,8,0.35)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={c.image} alt={c.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw" className="img-editorial object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                <span className="font-display absolute right-5 top-4 text-5xl font-black text-white/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">{c.no}</span>
                {c.material && (
                  <span className="absolute left-0 top-4 bg-ink px-3 py-1.5 font-display text-[10px] font-bold tracking-[0.22em] text-white">
                    {countFor(c.material)} {countFor(c.material) === 1 ? "DESIGN" : "DESIGNS"}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-[24px] font-extrabold leading-tight tracking-tight">{c.name}</h3>
                <p className="mt-2 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-gold-dark">{c.brands}</p>
                <p className="mt-3.5 flex-1 text-[14px] leading-relaxed text-ink/65">{c.text}</p>
                <span className="mt-6 inline-flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center bg-ink text-white transition-colors group-hover:bg-gold group-hover:text-ink">→</span>
                  <span className="font-display text-sm font-bold">{c.material ? `Browse ${c.name.toLowerCase()}` : "Ask about tiles & formats"}</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 02 · Crema Marfil spotlight ──────────────────────────────────── */
function CremaMarfilSpotlight() {
  const product = products.find((p) => p.id === "crema-marfil");
  return (
    <section id="crema-marfil" className="scroll-mt-28 bg-ink py-16 text-white sm:py-20 lg:py-24">
      <div className={wrap}>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <figure className="group relative aspect-[4/3] overflow-hidden lg:col-span-6">
            <Image src="/slabs/crema-marfil-close.jpg" alt="Crema Marfil Spanish cream-beige marble, close view" fill sizes="(max-width: 1024px) 100vw, 50vw" className="img-editorial object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <figcaption className="absolute bottom-3 left-3 bg-ink px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.12em] text-white">
              Illustrative image · Confirm the supplied batch
            </figcaption>
          </figure>
          <div className="lg:col-span-6">
            <p className="eyebrow flex items-center gap-3 text-gold">
              <span className="inline-block h-px w-10 bg-gold" aria-hidden /> Natural Stone Spotlight <span className="text-white/30">02</span>
            </p>
            <h2 className="font-display mt-4 text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
              Crema Marfil <span className="text-gold">marble.</span>
            </h2>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-white/70">
              Spanish cream-beige natural stone with natural variation. View finishes, applications and care, then enquire for current slab photographs and a quote — natural stone is selected from the physical slab, not a photograph alone.
            </p>
            {product && (
              <>
                <dl className="mt-7 grid grid-cols-2 gap-3 text-[13px]">
                  <div className="border border-white/15 p-4">
                    <dt className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">Colour</dt>
                    <dd className="mt-1 font-semibold text-white/85">{product.colour}</dd>
                  </div>
                  <div className="border border-white/15 p-4">
                    <dt className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">Origin</dt>
                    <dd className="mt-1 font-semibold text-white/85">Alicante, Spain (typical)</dd>
                  </div>
                </dl>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {product.applications.map((a) => (
                    <li key={a} className="border border-white/20 px-3 py-1.5 font-display text-[12px] font-semibold text-white/75">{a}</li>
                  ))}
                </ul>
              </>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#enquiry" className="bg-gold px-6 py-3.5 font-display text-sm font-bold text-ink transition hover:bg-white">
                Enquire about Crema Marfil
              </a>
              <a
                href={whatsappLink("Hello Slabs World, I would like to enquire about Crema Marfil marble. Please share current slab photographs and details.")}
                target="_blank"
                rel="noreferrer"
                className="border border-white/25 px-6 py-3.5 font-display text-sm font-bold text-white transition hover:border-gold hover:text-gold"
              >
                WhatsApp {CONTACT.name}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 03 · Choosing guide ──────────────────────────────────────────── */
function ChoosingGuide() {
  const rows = [
    {
      material: "Porcelain",
      brands: "AVA · Energieker · Leonith · Lioli",
      bestFor: "Feature walls, floors, bathrooms, furniture surfaces",
      note: "Marble and stone names describe the look — the material is porcelain.",
    },
    {
      material: "Quartz",
      brands: "SPECTA",
      bestFor: "Kitchen countertops, islands, bathroom vanities (indoor)",
      note: "Engineered quartz is not natural quartzite. Follow the product's heat and care guidance.",
    },
    {
      material: "Natural Stone",
      brands: "Marble · Granite · Quartzite · Onyx · Travertine",
      bestFor: "Floors, walls, stairs, vanity tops, furniture",
      note: "Every slab varies. Ask for current photographs and view the physical slab before ordering.",
    },
  ];
  return (
    <section id="guide" className="scroll-mt-28 bg-white py-16 sm:py-20 lg:py-24">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow flex items-center gap-3 text-gold-dark">
              <span className="inline-block h-px w-10 bg-gold" aria-hidden /> Choosing Guide <span className="text-ink/30">03</span>
            </p>
            <h2 className="font-display mt-4 text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
              Which material <span className="text-gold-dark">fits where?</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/60">
            A starting point, not a specification. Tell us where the slab will be used and we will confirm suitability for the exact product.
          </p>
        </div>

        <div className="mt-12 divide-y divide-line border border-line">
          {rows.map((r, i) => (
            <div key={r.material} className="grid gap-4 p-6 transition-colors hover:bg-stone-bg sm:p-8 lg:grid-cols-12 lg:items-baseline">
              <p className="font-display text-sm font-black tracking-[0.14em] text-gold-dark lg:col-span-1">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="font-display text-2xl font-extrabold tracking-tight lg:col-span-2">{r.material}</h3>
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-ink/45 lg:col-span-3">{r.brands}</p>
              <p className="text-[15px] leading-relaxed text-ink/75 lg:col-span-3">{r.bestFor}</p>
              <p className="text-[14px] leading-relaxed text-ink/55 lg:col-span-3">{r.note}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-ink/45">
          Design availability, finishes and dimensions are subject to confirmation. Natural-stone photographs on this page are illustrative. View the physical slab before ordering.
        </p>
      </div>
    </section>
  );
}

/* ── Page ─────────────────────────────────────────────────────────── */
function CatalogueFallback() {
  return (
    <section className="bg-stone-bg py-18" aria-label="Loading slabs">
      <div className={`${wrap} animate-pulse`}>
        <div className="h-3 w-32 bg-ink/15" />
        <div className="mt-5 h-12 max-w-xl bg-ink/15" />
        <div className="mt-12 h-56 border border-line bg-white" />
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="aspect-[4/5] border border-line bg-white" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function CollectionsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <Cover />
        <CategoryIndex />
        <Suspense fallback={<CatalogueFallback />}>
          <CollectionsCatalogue />
        </Suspense>
        <Brands />
        <CremaMarfilSpotlight />
        <ChoosingGuide />
        <Consultation />
        <EnquiryForm />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
