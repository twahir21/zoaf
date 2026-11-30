import ScrollMotion from "./components/ScrollMotion";
import { About, Contact, Cta, Explore, Hero, PembaBand, Programs } from "./sections";

export default function Home() {
  return (
    <ScrollMotion>
      <main>
        <Hero />
        <About />
        <PembaBand />
        <Programs />
        <Explore />
        <Cta />
        <Contact />
      </main>
    </ScrollMotion>
  );
}
