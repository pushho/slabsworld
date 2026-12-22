import type { Metadata } from "next";
import { Archivo, Manrope } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Slabs World — Porcelain & Quartz Slabs in the UAE",
    template: "%s | Slabs World UAE",
  },
  description:
    "Slabs World is a premium supplier of porcelain and quartz slabs in the UAE, with expert material consultation for architects, interior designers, developers, contractors and homeowners. Surfaces that define spaces.",
  keywords: [
    "porcelain slabs UAE",
    "quartz slabs UAE",
    "porcelain slabs Dubai",
    "quartz countertops UAE",
    "large format slabs UAE",
    "kitchen countertop slabs Dubai",
    "Ava Stone",
    "Energieker",
    "Leonith",
    "Leoli",
    "Specta quartz",
    "material consultant UAE",
  ],
  openGraph: {
    title: "Slabs World — Surfaces That Define Spaces",
    description:
      "Premium porcelain & quartz slabs. Expert material guidance. Supplying residential, commercial and hospitality projects across the UAE.",
    type: "website",
    locale: "en_AE",
    siteName: "Slabs World",
    images: [{ url: "/logo-on-light.png", width: 528, height: 506, alt: "Slabs World" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Slabs World — Porcelain & Quartz Slabs, UAE",
    description: "Premium surfaces. Expert material guidance.",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/logo-mark.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
