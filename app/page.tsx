import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Catalogue from "@/components/Catalogue";
import EnquiryForm from "@/components/EnquiryForm";
import Footer, { WhatsAppFloat } from "@/components/Footer";
import { About, Applications, BrandMarquee, Brands, Consultation, Intro, Materials } from "@/components/Sections";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Slabs World",
  description:
    "Premium supplier of porcelain and quartz slabs and material consultant in the United Arab Emirates.",
  slogan: "Surfaces That Define Spaces.",
  areaServed: { "@type": "Country", name: "United Arab Emirates" },
  knowsAbout: ["Porcelain slabs", "Quartz slabs", "Kitchen countertops", "Wall cladding", "Flooring", "Material consultation"],
  brand: [{ "@type": "Brand", name: "Ava Stone" }, { "@type": "Brand", name: "Energieker" }, { "@type": "Brand", name: "Leonith" }, { "@type": "Brand", name: "Leoli" }, { "@type": "Brand", name: "Specta" }],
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
        <Applications />
        <Consultation />
        <About />
        <EnquiryForm />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
