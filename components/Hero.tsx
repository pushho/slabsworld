import Image from "next/image";
import Link from "next/link";
import { CONTACT, HERO_IMAGE } from "@/lib/data";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-white">
      {/* Right image — full bleed on desktop, stacked on mobile */}
      <div className="relative h-[46vh] min-h-[340px] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[58%]">
        <Image
          src={HERO_IMAGE}
          alt="Finished interior with large-format marble-look wall and floor surfaces"
          fill
          preload
          fetchPriority="high"
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="img-editorial animate-kenburns object-cover object-[72%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent lg:bg-gradient-to-r lg:from-ink lg:via-ink/35 lg:to-transparent" />
        {/* Vertical label, as in the reference */}
        <p className="absolute right-5 top-1/2 hidden -translate-y-1/2 rotate-180 font-display text-[10px] font-bold tracking-[0.42em] text-white/70 [writing-mode:vertical-rl] lg:block">
          PORCELAIN · QUARTZ · STONE
        </p>
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-end pb-28 pt-12 lg:min-h-[100svh] lg:justify-center lg:py-36">
          <p className="eyebrow animate-fade-up mb-6 flex items-center gap-3 text-gold">
            <span className="inline-block h-px w-10 bg-gold" />
            Al Quoz showroom · Dubai
          </p>

          <h1 className="font-display max-w-[10ch] text-[15vw] font-black leading-[0.92] tracking-[-0.02em] sm:text-7xl lg:text-[104px] xl:text-[118px]">
            <span className="animate-fade-up block">Surfaces</span>
            <span className="animate-fade-up delay-100 block">
              that <span className="text-gold">define</span>
            </span>
            <span className="animate-fade-up delay-200 block">spaces.</span>
          </h1>

          <p className="animate-fade-up delay-300 mt-7 max-w-md text-lg leading-relaxed text-white/75 sm:text-xl">
            Marble, granite, quartz and porcelain slabs for homes and projects across the UAE.
          </p>

          <div className="animate-fade-up delay-400 mt-10 flex flex-col items-start gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
            <a href="#products" className="group inline-flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center bg-gold text-ink transition-transform duration-300 group-hover:translate-x-1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden>
                  <path d="M4 12h16m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="font-display text-[15px] font-bold tracking-[0.02em] text-white">View products</span>
            </a>
            <Link href="/about#showroom" className="link-line font-display text-[15px] font-semibold text-white/80 hover:text-white">
              Visit the showroom
            </Link>
          </div>

          {/* Factual strip — portfolio at a glance */}
          <dl className="mt-14 grid max-w-xl grid-cols-3 divide-x divide-white/15 border-y border-white/15 lg:mt-20">
            {[
              ["05", "Partner brands"],
              ["Al Quoz", "Showroom on Sheikh Zayed Road"],
              ["UAE", "Supply across the Emirates"],
            ].map(([v, l]) => (
              <div key={l} className="px-4 py-4 first:pl-0 sm:px-5">
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-xl font-extrabold text-white sm:text-2xl">{v}</dd>
                <dd className="mt-1 text-[11px] leading-snug text-white/55">{l}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-white/50">
            Call {CONTACT.name} on{" "}
            <a href={CONTACT.phoneHref} className="text-white/80 hover:text-gold">
              {CONTACT.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
