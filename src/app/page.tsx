import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Philosophy from "@/components/sections/Philosophy";
import FeaturedBottle from "@/components/sections/FeaturedBottle";
import ScentNotes from "@/components/sections/ScentNotes";
import Collection from "@/components/sections/Collection";
import Ingredients from "@/components/sections/Ingredients";
import Story from "@/components/sections/Story";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Philosophy />
      <FeaturedBottle />
      <ScentNotes />
      <Collection />
      <Ingredients />
      <Story />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
