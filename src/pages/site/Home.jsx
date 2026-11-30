import Hero from "../../components/site/Hero.jsx";
import Clients from "../../components/site/Clients.jsx";
import Reel from "../../components/site/Reel.jsx";
import WorkSection from "../../components/site/WorkSection.jsx";
import Services from "../../components/site/Services.jsx";
import FormatMorph from "../../components/site/FormatMorph.jsx";
import Pricing from "../../components/site/Pricing.jsx";
import Process from "../../components/site/Process.jsx";
import Testimonials from "../../components/site/Testimonials.jsx";
import Faq from "../../components/site/Faq.jsx";
import CtaBand from "../../components/site/CtaBand.jsx";
import useTitle from "../../hooks/useTitle.js";

export default function Home() {
  useTitle();
  return (
    <>
      <Hero />
      <Clients />
      <Reel />
      <WorkSection />
      <Services />
      <FormatMorph />
      <Pricing />
      <Process />
      <Testimonials />
      <Faq />
      <CtaBand />
    </>
  );
}
