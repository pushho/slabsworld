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
  metadataBase: new URL("https://www.slabsworld.com"),
  title: {
    default: "Slabs World — Porcelain, Quartz & Stone Slabs in Dubai",
    template: "%s | Slabs World UAE",
  },
  description:
    "Slabs World supplies porcelain, quartz, marble and granite slabs in Dubai. Visit the Al Quoz showroom on Sheikh Zayed Road, or contact Nazeer for selection and supply across the UAE.",
  keywords: [
    "porcelain slabs UAE",
    "quartz slabs UAE",
    "porcelain slabs Dubai",
    "quartz countertops UAE",
    "large format slabs UAE",
    "kitchen countertop slabs Dubai",
    "LA FABBRICA AVA",
    "Energieker",
    "Leonith",
    "Lioli",
    "SPECTA quartz",
    "Al Quoz showroom",
    "marble slabs Dubai",
    "granite slabs Dubai",
    "material consultant UAE",
  ],
  openGraph: {
    title: "Slabs World — Surfaces That Define Spaces",
    description:
      "Porcelain, quartz, marble and granite slabs. Al Quoz showroom in Dubai. Supply across the UAE.",
    type: "website",
    locale: "en_AE",
    siteName: "Slabs World",
    images: [{ url: "/logo-on-light.png", width: 528, height: 506, alt: "Slabs World" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Slabs World — Porcelain, Quartz & Stone Slabs, Dubai",
    description: "Porcelain, quartz, marble and granite slabs. Showroom in Al Quoz, Dubai.",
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
