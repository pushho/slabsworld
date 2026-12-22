"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/data";

function ArrowUpRight({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open ]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-ink/95 shadow-[0_1px_0_rgba(214,166,53,0.25)] backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#top" className="flex items-center gap-3" aria-label="Slabs World — home">
            <Image src="/logo-mark.png" alt="" width={337} height={367} className="h-10 w-auto" priority />
            <span className="font-display text-[17px] font-black leading-none tracking-[0.08em] text-white">
              SLABS&nbsp;WORLD
            </span>
          </a>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="link-line font-display text-[13px] font-semibold tracking-[0.06em] text-white/85 transition hover:text-white">
                {l.label}
              </a>
            ))}
            <a href="#consultation" className="link-line font-display text-[13px] font-semibold tracking-[0.06em] text-white/85 transition hover:text-white">
              Consultation
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#enquiry"
              className="group hidden items-center gap-2 border border-gold px-5 py-2.5 font-display text-[13px] font-bold tracking-[0.04em] text-gold transition-all duration-300 hover:bg-gold hover:text-ink sm:inline-flex"
            >
              Project enquiry
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="inline-flex h-10 w-10 items-center justify-center text-white lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6"><path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6"><path d="M4 8h16M4 16h16" strokeLinecap="round" /></svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-40 bg-ink transition-all duration-500 lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}>
        <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
          <nav className="flex flex-col gap-2" aria-label="Mobile">
            {[...navLinks, { label: "Consultation", href: "#consultation" }].map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-4 font-display text-3xl font-extrabold tracking-tight text-white"
              >
                <span className="mr-3 align-middle font-body text-xs font-bold text-gold">0{i + 1}</span>
                {l.label}
              </a>
            ))}
          </nav>
          <div>
            <a href="#enquiry" onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 bg-gold px-6 py-4 font-display text-sm font-bold text-ink">
              Project enquiry <ArrowUpRight />
            </a>
            <p className="mt-5 text-center text-sm text-white/50">Porcelain &amp; quartz slabs · United Arab Emirates</p>
          </div>
        </div>
      </div>
    </>
  );
}
