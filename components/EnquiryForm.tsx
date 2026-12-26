"use client";

import { useEffect, useState } from "react";
import { CONTACT, whatsappLink } from "@/lib/data";

const clientTypes = ["Architect", "Interior designer", "Developer", "Contractor", "Fit-out company", "Fabricator", "Homeowner", "Other"];
const emirates = ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain", "Outside UAE"];

const inputCls =
  "w-full border border-white/20 bg-white/[0.06] px-4 py-3.5 text-[15px] text-white placeholder:text-white/35 transition focus:border-gold focus:bg-white/[0.09] focus:outline-none";

export default function EnquiryForm() {
  const [product, setProduct] = useState("");
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", contact: "", type: "Architect", location: "Dubai", interest: "Porcelain slabs", message: "" });

  useEffect(() => {
    const handler = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      if (name) {
        setProduct(name);
        setSent(false);
      }
    };
    window.addEventListener("sw:enquire", handler);
    return () => window.removeEventListener("sw:enquire", handler);
  }, []);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const summary = `Hello Slabs World, I would like to make a project enquiry.\n\nName: ${form.name}\nContact: ${form.contact}\nI am a: ${form.type}\nProject location: ${form.location}\nInterested in: ${product || form.interest}\n\nProject details: ${form.message || "—"}`;

  return (
    <section id="enquiry" className="scroll-mt-20 bg-stone-bg py-20 pb-28 text-black sm:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-20 lg:px-12">
        <div>
          <p className="eyebrow flex items-center gap-3 text-gold">
            <span className="inline-block h-px w-10 bg-gold" /> Project Enquiry
          </p>
          <h2 className="font-display mt-4 text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
            Send a project
            <br />
            <span className="text-gold">enquiry.</span>
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-black/65">
            Send the design reference, quantity, drawings and required dates. {CONTACT.name} will confirm availability, supply scope and lead time.
          </p>

          <ul className="mt-10 space-y-5">
            {[
              ["Trade customers", "Architects, designers, developers, contractors, fit-out companies and fabricators can send drawings or a brief."],
              ["Homeowners", "Send photos or measurements if you are renovating a kitchen, bathroom or villa."],
              ["UAE projects", "We supply slabs and provide consultation for residential, commercial and hospitality projects."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-4">
                <span className="mt-1 flex h-6 w-6 shrink-0 rotate-45 items-center justify-center border border-gold">
                  <span className="h-2 w-2 bg-gold" />
                </span>
                <span>
                  <span className="font-display block text-[15px] font-bold">{t}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-black/55">{d}</span>
                </span>
              </li>
            ))}
          </ul>

          <a
            href={whatsappLink("Hello Slabs World, I would like to enquire about slabs for my project.")}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-3 border border-black/25 px-6 py-3.5 font-display text-sm font-bold transition hover:border-[#25d366] hover:bg-[#25d366]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2Z" />
            </svg>
            WhatsApp {CONTACT.name}
          </a>
        </div>

        <div className="border border-black/15 bg-ink-2 p-6 sm:p-8">
          {sent ? (
            <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
              <span className="flex h-16 w-16 rotate-45 items-center justify-center border-2 border-gold">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-7 w-7 -rotate-45 text-gold"><path d="M4 12.5 9.5 18 20 6.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <h3 className="font-display mt-8 text-2xl font-extrabold">Your enquiry is ready.</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
                Send these details on WhatsApp. Our team will reply with the next steps.
              </p>
              <a href={whatsappLink(summary)} target="_blank" rel="noreferrer" className="mt-8 bg-gold px-7 py-3.5 font-display text-sm font-bold text-ink transition hover:bg-white">
                Send via WhatsApp ↗
              </a>
              <button onClick={() => setSent(false)} className="mt-4 font-display text-sm font-semibold text-white/60 underline-offset-4 hover:text-white hover:underline">
                Edit enquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              {product && (
                <div className="flex items-center justify-between gap-3 border border-gold/50 bg-gold/10 px-4 py-3">
                  <p className="text-sm">
                    Enquiring about: <strong className="font-display">{product}</strong>
                  </p>
                  <button type="button" onClick={() => setProduct("")} className="font-display text-xs font-bold text-gold underline-offset-2 hover:underline">
                    Change
                  </button>
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="eyebrow mb-2 block text-white/50">Your name *</span>
                  <input required value={form.name} onChange={set("name")} placeholder="Full name" className={inputCls} />
                </label>
                <label className="block">
                  <span className="eyebrow mb-2 block text-white/50">Phone or email *</span>
                  <input required value={form.contact} onChange={set("contact")} placeholder="+971 … or email" className={inputCls} />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="eyebrow mb-2 block text-white/50">I am a</span>
                  <select value={form.type} onChange={set("type")} className={`${inputCls} [&>option]:text-ink`}>
                    {clientTypes.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="eyebrow mb-2 block text-white/50">Project location</span>
                  <select value={form.location} onChange={set("location")} className={`${inputCls} [&>option]:text-ink`}>
                    {emirates.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
              </div>
              {!product && (
                <label className="block">
                  <span className="eyebrow mb-2 block text-white/50">I am interested in</span>
                  <select value={form.interest} onChange={set("interest")} className={`${inputCls} [&>option]:text-ink`}>
                    {["Porcelain slabs", "Quartz slabs", "Natural stone", "Not sure — need advice"].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
              )}
              <label className="block">
                <span className="eyebrow mb-2 block text-white/50">Project details</span>
                <textarea value={form.message} onChange={set("message")} rows={5} placeholder="Material or design reference, application, approximate quantity, preferred finish, drawings if available, location and required dates…" className={`${inputCls} resize-none`} />
              </label>
              <button type="submit" className="group flex w-full items-center justify-center gap-2 bg-gold px-6 py-4 font-display text-sm font-bold text-ink transition hover:bg-white">
                Send enquiry
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
              <p className="text-center text-xs text-white/40">Prices are not listed online. We reply with material options and next steps.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
