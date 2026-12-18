import type { Metadata } from "next";
import PageHeader from "../components/PageHeader";
import ScrollMotion from "../components/ScrollMotion";
import { Cta, NextPage, WssOverview } from "../sections";

export const metadata: Metadata = {
  title: "Waste Segregation at Source (WSS) — ZOAFO",
  description:
    "How ZOAFO leads community waste separation and collaborates with IUCN, ZEMA, local authorities, YOVIO, UTS, and Arena Recycling Industry across Zanzibar.",
};

export default function WssPage() {
  return (
    <ScrollMotion>
      <main>
        <PageHeader
          title={
            <>
              Waste Segregation <em className="text-[#5fdc8a]">at Source</em>
            </>
          }
          intro="Turning household and community waste separation into practical plastic recovery alongside local and institutional partners."
          image="/images/programs/community-outreach.jpg"
          imageAlt="Volunteers collecting plastic and shoreline litter into bags along the coast"
          imagePosition="68% 40%"
        />
        <WssOverview />
        <NextPage href="/islandplas" label="Next" title="Explore IslandPlas context" />
        <Cta />
      </main>
    </ScrollMotion>
  );
}
