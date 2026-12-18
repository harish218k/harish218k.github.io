import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Pricing } from "@/components/Pricing";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { Industries } from "@/components/Industries";
import { FaqSection } from "@/components/FaqSection";
import { Contact } from "@/components/Contact";
import { JsonLd } from "@/components/JsonLd";

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <Hero />
      <Services />
      <Pricing />
      <Process />
      <About />
      <Industries />
      <FaqSection />
      <Contact />
    </>
  );
}
