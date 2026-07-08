import Navbar from "@/components/sections/Navbar";
import FloatingDock from "@/components/sections/FloatingDock";
import Hero from "@/components/sections/Hero";
import StatsBand from "@/components/sections/StatsBand";
import About from "@/components/sections/About";
import PhotoBreak from "@/components/sections/PhotoBreak";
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
import { publicFileExists } from "@/lib/assets";

const PHOTO_BREAK_IMAGE = "images/gallery/mbsb-03.jpg";

export default function Home() {
  const hasPhotoBreak = publicFileExists(PHOTO_BREAK_IMAGE);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsBand />
        <About />
        {hasPhotoBreak && <PhotoBreak imageSrc={`/${PHOTO_BREAK_IMAGE}`} />}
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
      <FloatingDock />
    </>
  );
}
