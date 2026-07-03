import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import StatsBand from "@/components/sections/StatsBand";
import About from "@/components/sections/About";
import Topics from "@/components/sections/Topics";
import Speakers from "@/components/sections/Speakers";
import Agenda from "@/components/sections/Agenda";
import Gallery from "@/components/sections/Gallery";
import Convener from "@/components/sections/Convener";
import Tickets from "@/components/sections/Tickets";
import Sponsorship from "@/components/sections/Sponsorship";
import FAQ from "@/components/sections/FAQ";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsBand />
        <About />
        <Topics />
        <Speakers />
        <Agenda />
        <Gallery />
        <Convener />
        <Tickets />
        <Sponsorship />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
