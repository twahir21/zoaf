import ScrollMotion from "./components/ScrollMotion";
import {
  About,
  Contact,
  Cta,
  Explore,
  Hero,
  PartnershipsAndResults,
  PembaBand,
  PlasticAction,
  Programs,
} from "./sections";

export default function Home() {
  return (
    <ScrollMotion>
      <main>
        <Hero />
        <About />
        <PlasticAction />
        <PembaBand />
        <Programs />
        <PartnershipsAndResults />
        <Explore />
        <Cta />
        <Contact />
      </main>
    </ScrollMotion>
  );
}
