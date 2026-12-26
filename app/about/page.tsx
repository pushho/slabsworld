import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer, { WhatsAppFloat } from "@/components/Footer";
import { CONTACT, brands, whatsappLink } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "About Slabs World | Slab & Tile Showroom in Al Quoz, Dubai" },
  description:
    "Meet Slabs World, a UAE slab and tile supplier. Visit our Al Quoz showroom to compare samples, discuss material selection and plan supply for your project.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Slabs World — Surfaces That Define Spaces",
    description:
      "Meet Slabs World, a UAE slab and tile supplier. Visit our Al Quoz showroom to compare samples, discuss material selection and plan supply for your project.",
    url: "/about",
    type: "website",
    images: [{ url: "/hero-villa.jpg", width: 1200, height: 630, alt: "Slabs World — interior with large-format slab surfaces in Dubai" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Slabs World",
  url: "https://www.slabsworld.com/about",
  description:
    "Slabs World supplies porcelain, quartz, marble and granite slabs in Dubai, with a showroom in Al Quoz, and provides material consultation for projects across the UAE.",
  mainEntity: {
    "@type": "Organization",
    name: "Slabs World",
    slogan: "Surfaces That Define Spaces.",
    email: CONTACT.email,
    telephone: "+971566043350",
    areaServed: { "@type": "Country", name: "United Arab Emirates" },
    address: {
      "@type": "PostalAddress",
      streetAddress: "RKM Warehouse No. 70 & 71, 4th Street, Al Quoz, Sheikh Zayed Road",
      addressLocality: "Dubai",
      addressCountry: "AE",
      postOfficeBoxNumber: "786",
    },
    brand: brands.map((b) => ({ "@type": "Brand", name: b.name })),
    knowsAbout: ["Porcelain slabs", "Quartz slabs", "Marble slabs", "Granite slabs", "Kitchen countertops", "Wall cladding", "Flooring"],
  },
};

/* ── Data ─────────────────────────────────────────────────────────── */
const chapters = [
  { id: "story", no: "01", label: "Our sourcing" },
  { id: "process", no: "02", label: "How it works" },
  { id: "supply", no: "03", label: "Project supply" },
  { id: "principles", no: "04", label: "Our principles" },
  { id: "showroom", no: "05", label: "Showroom" },
];

const materials = ["Marble", "Granite", "Quartz", "Porcelain", "Onyx", "Travertine", "Other natural stones"];

const process = [
  ["Understand the use", "We review the space, design intent, intended use and specification with your project team."],
  ["Align the material", "We compare finishes, slab formats and quantities, confirming product details and availability before ordering."],
  ["Plan cuts & finishes", "We can arrange cut-to-size slabs and finishes to agreed drawings, with fabrication and installation support coordinated as required."],
  ["Coordinated supply", "We coordinate procurement, packing, handling and phased delivery around agreed lead times and site access."],
];

const services = [
  "Material shortlisting",
  "Specification review",
  "Cutting and finishing coordination",
  "Phased delivery planning",
  "Post-delivery support",
];

/* ── Shared bits ──────────────────────────────────────────────────── */
function ChapterHead({ no, eyebrow, title, dark = false }: { no: string; eyebrow: string; title: React.ReactNode; dark?: boolean }) {
  return (
    <div>
      <p className={`eyebrow flex items-center gap-3 ${dark ? "text-gold" : "text-gold-dark"}`}>
        <span className="inline-block h-px w-10 bg-gold" aria-hidden />
        {eyebrow}
        <span className={dark ? "text-white/30" : "text-ink/30"}>{no}</span>
      </p>
      <h2 className={`font-display mt-4 text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl ${dark ? "text-white" : ""}`}>{title}</h2>
    </div>
  );
}

const wrap = "mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12";

/* ── Cover ────────────────────────────────────────────────────────── */
function Cover() {
  const strip = [
    { src: "/about/ava-kitchen.jpg", alt: "Open-plan kitchen and living space with LA FABBRICA AVA surfaces", label: "Material inspiration · LA FABBRICA AVA", position: "object-[center_30%]" },
    { src: "/hero-villa.jpg", alt: "Finished interior with large-format marble-look wall and floor surfaces", label: "", position: "object-center" },
    { src: "/about/specta-kitchen.jpg", alt: "Kitchen with SPECTA quartz countertops and backsplash", label: "Surface inspiration · SPECTA", position: "object-[center_35%]" },
  ];
  return (
    <section id="top" className="bg-ink text-white">
      <div className="mx-auto max-w-[1440px] px-5 pb-12 pt-32 sm:px-8 lg:px-12 lg:pb-16 lg:pt-40">
        <nav aria-label="Breadcrumb" className="animate-fade-up">
          <ol className="flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">
            <li><Link href="/" className="transition hover:text-gold">Home</Link></li>
            <li aria-hidden className="text-gold">/</li>
            <li aria-current="page" className="text-gold">About</li>
          </ol>
        </nav>

        <p className="eyebrow animate-fade-up delay-100 mt-10 flex items-center gap-3 text-gold">
          <span className="inline-block h-px w-10 bg-gold" aria-hidden />
          About Slabs World
        </p>

        <h1 className="font-display mt-6 text-[11.5vw] font-black leading-[0.95] tracking-[-0.02em] sm:text-7xl lg:text-[88px] xl:text-[104px]">
          <span className="animate-fade-up delay-100 block">Our World of Slabs.</span>
          <span className="animate-fade-up delay-200 block">
            Your Partner in <span className="text-gold">Supply.</span>
          </span>
        </h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="animate-fade-up delay-300 max-w-xl space-y-3 text-lg leading-relaxed text-white/75 lg:col-span-7">
            <p>Slabs World connects global slab and tile collections with residential and commercial projects across the UAE.</p>
            <p>We supply marble, granite, quartz, porcelain and natural stone to homeowners, designers, architects, contractors and developers.</p>
          </div>
          <div className="animate-fade-up delay-400 flex flex-col items-start gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 lg:col-span-5 lg:justify-end">
            <Link href="/collections" className="group inline-flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center bg-gold text-ink transition-transform duration-300 group-hover:translate-x-1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden>
                  <path d="M4 12h16m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="font-display text-[15px] font-bold text-white">Explore our materials</span>
            </Link>
            <a href={`mailto:${CONTACT.email}`} className="link-line font-display text-[15px] font-semibold text-white/80 hover:text-white">
              Talk to our team
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-2.5 px-5 pb-16 sm:grid-cols-3 sm:gap-3 sm:px-8 lg:px-12">
        {strip.map((s) => (
          <figure key={s.src} className="group relative aspect-[16/10] overflow-hidden sm:aspect-[4/3]">
            <Image src={s.src} alt={s.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className={`img-editorial object-cover transition-transform duration-700 group-hover:scale-[1.03] ${s.position}`} />
            {s.label && (
              <figcaption className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] bg-ink px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                {s.label}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ── Chapters ─────────────────────────────────────────────────────── */
function Story() {
  return (
    <section id="story" className="scroll-mt-28 border-y border-line bg-stone-bg py-16 sm:py-20 lg:py-24">
      <div className={wrap}>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <ChapterHead no="01" eyebrow="Our sourcing" title={<>Sourced globally.<br /><span className="text-gold-dark">Selected with purpose.</span></>} />
            <p className="mt-8 text-[16px] leading-relaxed text-ink/70">
              We source natural stone from selected quarries and suppliers worldwide, alongside quartz and porcelain from established manufacturers. Compare origins, colours, textures, finishes and formats for your UAE project.
            </p>
            <blockquote className="mt-8 border-l-2 border-gold pl-6 sm:pl-8">
              <p className="font-display text-xl font-extrabold leading-snug tracking-tight text-ink sm:text-2xl">
                Our recommendations consider intended use, dimensions, thickness, finish, quantity and availability—not appearance alone.
              </p>
            </blockquote>
          </div>
          <figure className="relative aspect-[4/3] overflow-hidden lg:col-span-6 lg:aspect-[5/4]">
            <Image src="/intro/material-detail.jpg" alt="Close-up of white marble with gold veining" fill sizes="(max-width: 1024px) 100vw, 50vw" className="img-editorial object-cover" />
          </figure>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3 lg:grid-cols-7">
          {materials.map((name, i) => (
            <li key={name} className={`flex min-h-24 flex-col justify-between border border-line bg-white p-4 ${i === materials.length - 1 ? "col-span-2 sm:col-span-2 lg:col-span-1" : ""}`}>
              <span className="font-display text-[11px] font-bold tracking-[0.16em] text-gold-dark">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display mt-3 text-base font-extrabold leading-tight tracking-tight">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="scroll-mt-28 bg-ink py-16 text-white sm:py-20 lg:py-24">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <ChapterHead dark no="02" eyebrow="How it works" title={<>Every selection has<br />a <span className="text-gold">destination.</span></>} />
          <p className="max-w-md text-[16px] leading-relaxed text-white/65">
            From a single kitchen to a multi-phase development, we align material choices with the project brief.
          </p>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ol className="relative">
            <span className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-gold via-white/20 to-transparent" aria-hidden />
            {process.map(([t, d], i) => (
              <li key={t} className="relative pb-10 pl-12 last:pb-2 sm:pl-16">
                <span className="absolute left-0 top-1.5 flex h-[15px] w-[15px] rotate-45 items-center justify-center border border-gold bg-ink" aria-hidden>
                  <span className="h-[5px] w-[5px] bg-gold" />
                </span>
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.24em] text-gold">Step {String(i + 1).padStart(2, "0")}</p>
                <h3 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight">{t}</h3>
                <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-white/60">{d}</p>
              </li>
            ))}
          </ol>
          <figure className="group relative hidden overflow-hidden lg:block">
            <Image src="/intro/slab-selection.jpg" alt="Slabs standing for selection in a showroom" fill sizes="50vw" className="img-editorial object-cover object-[center_42%] transition-transform duration-700 group-hover:scale-[1.03]" />
          </figure>
        </div>
      </div>
    </section>
  );
}

function ProjectSupply() {
  return (
    <section id="supply" className="scroll-mt-28 bg-white py-16 sm:py-20 lg:py-24">
      <div className={wrap}>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <ChapterHead no="03" eyebrow="Project supply" title={<>More than an order.<br /><span className="text-gold-dark">A coordinated<br />supply plan.</span></>} />
            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-ink/70">
              Share your references, drawings, quantities and required dates. We help designers, developers, contractors and procurement teams coordinate material selection, preparation and delivery for single spaces, trade orders and phased developments.
            </p>
            <Link href="/#enquiry" className="mt-8 inline-flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center bg-ink text-white transition-colors hover:bg-gold hover:text-ink" aria-hidden>→</span>
              <span className="font-display text-sm font-bold">Explore Project Supply</span>
            </Link>
          </div>
          <ol className="border-t border-ink/15 lg:col-span-6">
            {services.map((s, i) => (
              <li key={s} className="flex items-center gap-5 border-b border-ink/15 py-5 transition-colors hover:bg-stone-bg sm:gap-8 sm:px-4">
                <span className="font-display text-sm font-black tracking-[0.14em] text-gold-dark">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Principles() {
  return (
    <section id="principles" className="scroll-mt-28 border-y border-line bg-stone-bg py-16 sm:py-20 lg:py-24">
      <div className={wrap}>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <ChapterHead no="04" eyebrow="Our approach" title={<>Our purpose.<br /><span className="text-gold-dark">Our principles.</span></>} />
          </div>
          <div className="lg:col-span-6">
            <p className="font-display text-2xl font-extrabold leading-snug tracking-tight sm:text-[30px]">
              We connect the people who design and build with materials that bring their ideas to life.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-ink/65">
              Global choice, informed selection and practical supply coordination—for projects of every scale.
            </p>
          </div>
        </div>

        <div className="mt-10 grid lg:grid-cols-2">
          <div className="flex flex-col bg-ink p-8 text-white sm:p-10">
            <h3 className="font-display text-3xl font-black tracking-tight text-gold">Considered Quality</h3>
            <p className="mt-4 flex-1 text-[15px] leading-relaxed text-white/70">
              We select for end use, material character and suitable specifications, with clear guidance on natural variation, product details and agreed finishes.
            </p>
            <Link href="/collections" className="link-line mt-8 w-fit font-display text-sm font-bold text-white">
              Explore our materials →
            </Link>
          </div>
          <div className="flex flex-col border border-line bg-white p-8 text-ink sm:p-10 lg:border-l-0">
            <h3 className="font-display text-3xl font-black tracking-tight">Partnership &amp; Clarity</h3>
            <p className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/70">
              Clear scope, realistic availability and lead times, careful handling and coordinated deliveries build lasting partnerships with designers, buyers and contractors.
            </p>
            <Link href="/#enquiry" className="link-line mt-8 w-fit font-display text-sm font-bold text-ink">
              Explore project supply →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShowroomVisit() {
  return (
    <section id="showroom" className="scroll-mt-28 bg-white py-16 sm:py-20 lg:py-24">
      <div className={wrap}>
        <ChapterHead no="05" eyebrow="The showroom" title={<>Visit our Showroom<br />or Contact <span className="text-gold-dark">{CONTACT.name}</span></>} />
        <div className="mt-10 grid lg:grid-cols-12">
          <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[480px] lg:col-span-7">
            <Image src="/brands/lioli.jpg" alt="Large-format porcelain slabs standing in a showroom" fill sizes="(max-width: 1024px) 100vw, 58vw" className="img-editorial object-cover" />
          </div>
          <div className="border border-line bg-stone-bg p-7 sm:p-9 lg:col-span-5">
            <p className="eyebrow text-gold-dark">Visit us</p>
            <address className="mt-4 text-[15px] not-italic leading-relaxed text-ink/75">
              {CONTACT.addressLines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
              <span className="mt-1 block text-sm text-ink/50">{CONTACT.poBox}</span>
            </address>
            <p className="mt-5 border-t border-line pt-5 text-[15px] leading-relaxed text-ink/75">
              Talk to {CONTACT.name} —{" "}
              <a href={CONTACT.phoneHref} className="font-display font-bold text-ink hover:text-gold-dark">{CONTACT.phoneDisplay}</a>
              <br />
              <a href={`mailto:${CONTACT.email}`} className="hover:text-gold-dark">{CONTACT.email}</a>
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href={whatsappLink("Hello Slabs World, I would like to arrange a showroom visit in Al Quoz.")} target="_blank" rel="noreferrer" className="bg-ink px-5 py-3 font-display text-[13px] font-bold text-white transition hover:bg-gold hover:text-ink">
                WhatsApp {CONTACT.name}
              </a>
              <a href={CONTACT.mapsUrl} target="_blank" rel="noreferrer" className="border border-ink/20 px-5 py-3 font-display text-[13px] font-bold transition hover:border-gold">
                Google Maps ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Closing CTA ──────────────────────────────────────────────────── */
function ClosingCta() {
  return (
    <section id="enquiry" className="scroll-mt-20 bg-ink text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-10">
          <div className="max-w-3xl">
            <p className="eyebrow flex items-center gap-3 text-gold">
              <span className="inline-block h-px w-10 bg-gold" aria-hidden /> Our vision
            </p>
            <h2 className="font-display mt-4 text-3xl font-black leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
              Our vision is to be a <span className="text-gold">trusted UAE material supply partner</span>, combining global choice with thoughtful selection and dependable coordination.
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/#enquiry" className="group inline-flex items-center justify-center gap-4 bg-gold px-8 py-4 font-display text-sm font-bold text-ink transition hover:bg-white">
              Send a project enquiry
              <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
            </Link>
            <a href={whatsappLink("Hello Slabs World, I would like to enquire about slabs for my project.")} target="_blank" rel="noreferrer" className="border border-white/25 px-8 py-4 text-center font-display text-sm font-bold text-white transition hover:border-gold hover:text-gold">
              WhatsApp {CONTACT.name}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Page ─────────────────────────────────────────────────────────── */
export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <Cover />

        <div className={wrap}>
          <nav aria-label="On this page" className="flex flex-wrap items-center gap-x-8 gap-y-3 py-7">
            <p className="eyebrow flex items-center gap-3 text-gold-dark">
              <span className="inline-block h-px w-10 bg-gold" aria-hidden /> On this page
            </p>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {chapters.map((c) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} className="group flex items-baseline gap-1.5">
                    <span className="font-display text-[10px] font-black tracking-[0.14em] text-gold-dark">{c.no}</span>
                    <span className="link-line font-display text-[13px] font-bold text-ink/60 transition group-hover:text-ink">{c.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Story />
        <Process />
        <ProjectSupply />
        <Principles />
        <ShowroomVisit />
        <ClosingCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
