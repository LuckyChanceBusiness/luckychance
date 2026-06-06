import { Nav } from "@/components/Nav";
import { TechStrip } from "@/components/TechStrip";
import { ScrollInit } from "@/components/ScrollInit";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { WhyFast } from "@/components/sections/WhyFast";
import { Services } from "@/components/sections/Services";
import { Pricing } from "@/components/sections/Pricing";
import { Process } from "@/components/sections/Process";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <ScrollInit />
      <Nav />
      <Hero />
      <About />
      <TechStrip />
      <WhyFast />
      <Services />
      <Pricing />
      <Process />
      <FAQ />
      <Contact />
      <Footer />
    </>
  );
}
