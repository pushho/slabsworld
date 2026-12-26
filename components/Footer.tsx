import Image from "next/image";
import Link from "next/link";
import { CONTACT, brands, navLinks, whatsappLink } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t-2 border-gold bg-[#080706] text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 pb-24 sm:px-8 lg:px-12 lg:pb-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block" aria-label="Slabs World — home">
              <Image src="/logo-on-dark.png" alt="Slabs World" width={528} height={506} className="h-28 w-auto" />
            </Link>
            <p className="font-display mt-6 text-2xl font-extrabold tracking-tight">
              Surfaces that <span className="text-gold">define</span> spaces.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/55">
              Porcelain, quartz, marble and granite slabs. Showroom in Al Quoz, Dubai.
            </p>
          </div>

          <nav className="lg:col-span-2" aria-label="Footer">
            <p className="eyebrow text-gold">Explore</p>
            <ul className="mt-5 space-y-3">
              {[...navLinks, { label: "Project enquiry", href: "#enquiry" }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/65 transition hover:text-gold">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <p className="eyebrow text-gold">Brands</p>
            <ul className="mt-5 space-y-3">
              {brands.map((b) => (
                <li key={b.name}>
                  <Link href="/#brands" className="text-sm text-white/65 transition hover:text-gold">
                    {b.name} · {b.material}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-gold">Contact</p>
            <p className="mt-5 text-sm leading-relaxed text-white/55">
              {CONTACT.name}<br />
              <a href={`mailto:${CONTACT.email}`} className="hover:text-gold">{CONTACT.email}</a><br />
              <a href={CONTACT.phoneHref} className="hover:text-gold">{CONTACT.phoneDisplay}</a>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/45">
              {CONTACT.addressLines.join(" ")}
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a href="#enquiry" className="inline-flex items-center justify-center gap-2 bg-gold px-5 py-3 font-display text-sm font-bold text-ink transition hover:bg-white">
                Project enquiry ↗
              </a>
              <a href={whatsappLink("Hello Slabs World, I would like to enquire about slabs.")} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 border border-white/25 px-5 py-3 font-display text-sm font-bold transition hover:border-[#25d366] hover:bg-[#25d366]">
                WhatsApp {CONTACT.name}
              </a>
            </div>
            <p className="mt-5 text-xs text-white/40">{CONTACT.poBox} · Dubai, UAE</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-xs text-white/40">© 2026 Slabs World. All rights reserved.</p>
          <p className="font-display text-[11px] font-bold tracking-[0.28em] text-white/40">PORCELAIN · QUARTZ · STONE · DUBAI</p>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hello Slabs World, I would like to enquire about slabs for my project.")}
      target="_blank"
      rel="noreferrer"
      aria-label={`WhatsApp ${CONTACT.name} at Slabs World`}
      className="group fixed bottom-5 right-5 z-30 flex items-center gap-0 rounded-full bg-[#25d366] p-3.5 text-white shadow-[0_12px_30px_-8px_rgba(0,0,0,0.5)] transition-all hover:gap-2 hover:pr-5 sm:bottom-6 sm:right-6"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 shrink-0" aria-hidden>
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2Z" />
      </svg>
      <span className="max-w-0 overflow-hidden whitespace-nowrap font-display text-sm font-bold transition-all duration-300 group-hover:max-w-[140px]">Chat with us</span>
    </a>
  );
}
