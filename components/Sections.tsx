import Image from "next/image";
import { applications, brands } from "@/lib/data";

const img = (id: string, w = 1200) => `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

export function BrandMarquee() {
  const row = [...brands, ...brands];
  return (
    <div className="overflow-hidden border-b border-white/10 bg-ink py-5">
      <p className="sr-only">Brands: Ava Stone, EK Energieker, Leonith, Leoli, Specta</p>
      <div className="animate-marquee flex w-max items-center gap-10 pr-10" aria-hidden="true">
        {row.map((b, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-display text-lg font-extrabold tracking-[0.14em] text-white/85">
              {b.name.toUpperCase()}
              {b.name === "EK" && <span className="ml-2 text-[11px] font-semibold tracking-[0.2em] text-white/40">ENERGIEKER</span>}
            </span>
            <span className="inline-block h-2 w-2 rotate-45 bg-gold" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Intro() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-gold-dark">
              <span className="inline-block h-px w-10 bg-gold" /> Slabs World · UAE
            </p>
            <h2 className="font-display mt-5 text-4xl font-black leading-[1.04] tracking-tight sm:text-[54px]">
              Porcelain and quartz slabs,
              <br />
              with <span className="text-gold-dark">material advice.</span>
            </h2>
          </div>
          <div className="flex flex-col justify-end lg:col-span-5">
            <p className="text-[16px] leading-relaxed text-ink/70">
              Slabs World supplies porcelain and quartz slabs for homes, commercial projects and interior work across the UAE.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-ink/70">
              We also help you choose the surface, colour, finish, size and specification that suit the project.
            </p>
            <a href="#about" className="link-line font-display mt-6 w-fit text-sm font-bold text-ink">
              About Slabs World →
            </a>
          </div>
        </div>

        {/* Asymmetric image pair */}
        <div className="mt-14 grid gap-5 md:grid-cols-12">
          <div className="group relative aspect-[16/10] overflow-hidden md:col-span-8">
            <Image src={img("photo-1600210492486-724fe5c67fb0")} alt="Interior with slab wall and floor surfaces" fill sizes="(max-width: 768px) 100vw, 66vw" className="img-editorial object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <span className="absolute bottom-4 left-4 bg-ink/85 px-3 py-1.5 font-display text-[10px] font-bold tracking-[0.22em] text-white backdrop-blur">WALL CLADDING · FLOORING</span>
          </div>
          <div className="group relative aspect-[16/10] overflow-hidden md:col-span-4 md:mt-16">
            <Image src={img("photo-1584622650111-993a426fbf0a")} alt="Bathroom vanity" fill sizes="(max-width: 768px) 100vw, 33vw" className="img-editorial object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <span className="absolute bottom-4 left-4 bg-ink/85 px-3 py-1.5 font-display text-[10px] font-bold tracking-[0.22em] text-white backdrop-blur">BATHROOM VANITIES</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Materials() {
  const cards = [
    {
      name: "Porcelain Slabs",
      brands: "Ava Stone · EK (Energieker) · Leonith · Leoli",
      text: "Porcelain slabs for kitchens, bathrooms, walls, floors and feature surfaces.",
      points: ["Kitchen countertops and islands", "Wall cladding and feature walls", "Flooring"],
      image: img("photo-1600210492486-724fe5c67fb0"),
      alt: "Porcelain slabs in a residential interior",
    },
    {
      name: "Quartz Slabs",
      brands: "Specta",
      text: "Quartz slabs for kitchens, bathrooms and other interior surfaces.",
      points: ["Kitchen countertops and islands", "Bathroom vanities", "Residential and commercial interiors"],
      image: img("photo-1541123437800-1bb1317badc2"),
      alt: "Quartz kitchen island and countertop",
    },
  ];
  return (
    <section className="border-y border-line bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <p className="eyebrow flex items-center gap-3 text-gold-dark">
          <span className="inline-block h-px w-10 bg-gold" /> Materials
        </p>
        <h2 className="font-display mt-4 max-w-2xl text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
          Porcelain slabs <span className="text-gold-dark">and quartz slabs.</span>
        </h2>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {cards.map((c, i) => (
            <article key={c.name} className={`group border border-line bg-white ${i === 1 ? "lg:mt-12" : ""}`}>
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image src={c.image} alt={c.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="img-editorial object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <span className="font-display absolute right-5 top-4 text-5xl font-black text-white/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">0{i + 1}</span>
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="font-display text-3xl font-extrabold tracking-tight">{c.name}</h3>
                <p className="mt-2.5 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-gold-dark">{c.brands}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-ink/65">{c.text}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-5">
                  {c.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm text-ink/75">
                      <span className="h-1.5 w-1.5 rotate-45 bg-gold" /> {p}
                    </li>
                  ))}
                </ul>
                <a href="#products" className="mt-7 inline-flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center bg-ink text-white transition-colors group-hover:bg-gold group-hover:text-ink">→</span>
                  <span className="font-display text-sm font-bold">Browse {c.name.toLowerCase()}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Brands() {
  return (
    <section id="brands" className="scroll-mt-20 bg-stone-bg py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow flex items-center gap-3 text-gold-dark">
              <span className="inline-block h-px w-10 bg-gold" /> Partner Brands
            </p>
            <h2 className="font-display mt-4 text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
              Brands we <span className="text-gold-dark">supply.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/60">
            Porcelain brands: Ava Stone, EK (Energieker), Leonith and Leoli. Quartz brand: Specta.
          </p>
        </div>

        <div className="mt-12 border-t border-ink/15">
          {brands.map((b, i) => (
            <a
              key={b.name}
              href="#products"
              className="group grid items-center gap-3 border-b border-ink/15 py-6 transition-colors hover:bg-white sm:grid-cols-[64px_1fr_auto] sm:gap-6 sm:px-4"
            >
              <span className="font-display text-sm font-bold text-gold-dark">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="font-display block text-2xl font-extrabold tracking-tight transition-transform duration-300 group-hover:translate-x-1.5 sm:text-3xl">
                  {b.name}
                  {b.full && <span className="ml-3 align-middle font-body text-sm font-semibold text-ink/40">{b.full}</span>}
                </span>
              </span>
              <span className="hidden items-center gap-3 sm:flex">
                <span className="eyebrow text-ink/45">{b.material}</span>
                <span className="flex h-10 w-10 items-center justify-center border border-ink/20 transition-all group-hover:border-gold group-hover:bg-gold">↗</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Applications() {
  return (
    <section id="applications" className="scroll-mt-20 border-y border-line bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <p className="eyebrow flex items-center gap-3 text-gold-dark">
          <span className="inline-block h-px w-10 bg-gold" /> Applications
        </p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display max-w-xl text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
            Product <span className="text-gold-dark">applications.</span>
          </h2>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/60">
            Tell us where the slab will be used. We will help you choose the material, finish and size.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {applications.map((a) => (
            <a key={a.title} href="#enquiry" className="group relative block aspect-[4/3] overflow-hidden bg-ink">
              <Image src={a.image} alt={a.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="img-editorial object-cover opacity-90 transition-all duration-700 group-hover:scale-[1.05] group-hover:opacity-75" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/25 to-transparent" />
              <span className="eyebrow absolute left-5 top-5 bg-gold px-2.5 py-1 text-ink">{a.tag}</span>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <h3 className="font-display text-[21px] font-extrabold leading-tight text-white">{a.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  {a.text}
                </p>
                <span className="font-display mt-3 inline-flex items-center gap-2 text-[13px] font-bold text-gold">
                  Enquire <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Consultation() {
  const steps = [
    ["Send project details", "Share the application, photos or drawings, quantities, location and timeline."],
    ["Review options", "We suggest porcelain and quartz options by colour, finish, size and specification."],
    ["Confirm the material", "You confirm the slab, finish and dimensions for the project."],
    ["Supply the slabs", "We supply the material for your project across the UAE."],
  ];
  return (
    <section id="consultation" className="scroll-mt-20 bg-ink py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3 text-gold">
              <span className="inline-block h-px w-10 bg-gold" /> Material Consultation
            </p>
            <h2 className="font-display mt-4 text-4xl font-black leading-[1.04] tracking-tight sm:text-5xl">
              Help choosing the <span className="text-gold">right slab.</span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/65">
              We help architects, designers, contractors and homeowners choose porcelain or quartz, finish, size and specification for the project.
            </p>
            <div className="mt-9 grid grid-cols-2 gap-4">
              <div className="border border-white/15 p-5">
                <p className="font-display text-lg font-extrabold text-gold">Trade</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/55">Architects, interior designers, developers, contractors, fit-out companies and fabricators.</p>
              </div>
              <div className="border border-white/15 p-5">
                <p className="font-display text-lg font-extrabold text-gold">Homeowners</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/55">Homeowners, villa owners and private renovation or construction clients.</p>
              </div>
            </div>
            <a href="#enquiry" className="mt-9 inline-flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center bg-gold text-ink">→</span>
              <span className="font-display text-sm font-bold">Send a project enquiry</span>
            </a>
          </div>

          <ol className="lg:col-span-7">
            {steps.map(([t, d], i) => (
              <li key={t} className="group flex gap-6 border-b border-white/12 py-7 first:border-t sm:gap-10">
                <span className="font-display text-4xl font-black text-white/20 transition-colors group-hover:text-gold sm:text-5xl">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="font-display block text-xl font-extrabold tracking-tight sm:text-2xl">{t}</span>
                  <span className="mt-1.5 block max-w-xl text-sm leading-relaxed text-white/60">{d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[4/5]">
              <Image src={img("photo-1616486338812-3dadae4b4ace")} alt="Residential interior with slab surfaces" fill sizes="(max-width: 1024px) 100vw, 40vw" className="img-editorial object-cover" />
            </div>
            <div className="absolute -bottom-6 right-4 bg-ink p-5 shadow-[0_18px_40px_-16px_rgba(12,10,8,0.55)] sm:-right-6 sm:p-6">
              <Image src="/logo-on-dark.png" alt="Slabs World logo" width={528} height={506} className="h-20 w-auto" />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow flex items-center gap-3 text-gold-dark">
              <span className="inline-block h-px w-10 bg-gold" /> About Slabs World
            </p>
            <h2 className="font-display mt-4 text-4xl font-black leading-[1.04] tracking-tight sm:text-5xl">
              Supplier and
              <br />
              material <span className="text-gold-dark">consultant.</span>
            </h2>
            <p className="mt-6 text-[16px] leading-relaxed text-ink/70">
              Slabs World is a premium supplier of porcelain and quartz slabs in the UAE. We also provide material consultation.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-ink/70">
              We supply slabs. We do not manufacture or install them. We help customers choose the surface, colour, finish, size and specification for the project.
            </p>
            <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {["Porcelain and quartz slabs", "Material consultation", "Trade and homeowner enquiries", "Residential, commercial and hospitality projects", "Supply across the UAE", "Brands: Ava Stone, EK, Leonith, Leoli, Specta"].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm text-ink/75">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
