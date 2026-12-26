import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Catalogue from "@/components/Catalogue";
import EnquiryForm from "@/components/EnquiryForm";
import Footer, { WhatsAppFloat } from "@/components/Footer";
import { About, Applications, BrandMarquee, Brands, Consultation, Intro, Materials, Showroom } from "@/components/Sections";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Slabs World",
  description:
    "Supplier of porcelain, quartz, marble and granite slabs in Dubai, with a showroom in Al Quoz.",
  slogan: "Surfaces That Define Spaces.",
  areaServed: { "@type": "Country", name: "United Arab Emirates" },
  email: "nazeer@slabsworld.com",
  telephone: "+971566043350",
  address: {
    "@type": "PostalAddress",
    streetAddress: "RKM Warehouse No. 70 & 71, 4th Street, Al Quoz, Sheikh Zayed Road",
    addressLocality: "Dubai",
    addressCountry: "AE",
    postOfficeBoxNumber: "786",
  },
  knowsAbout: ["Porcelain slabs", "Quartz slabs", "Marble slabs", "Granite slabs", "Kitchen countertops", "Wall cladding", "Flooring"],
  brand: [{ "@type": "Brand", name: "LA FABBRICA AVA" }, { "@type": "Brand", name: "Energieker" }, { "@type": "Brand", name: "Leonith" }, { "@type": "Brand", name: "Lioli" }, { "@type": "Brand", name: "SPECTA" }],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <Hero />
        <BrandMarquee />
        <Intro />
        <Materials />
        <Catalogue />
        <Brands />
        {/* <Applications /> */}
        <Consultation />
        {/* <About /> */}
        {/* <Showroom /> */}
        <EnquiryForm />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
