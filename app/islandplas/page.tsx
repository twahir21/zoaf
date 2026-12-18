import type { Metadata } from "next";
import PageHeader from "../components/PageHeader";
import ScrollMotion from "../components/ScrollMotion";
import { Cta, IslandPlasOverview, NextPage } from "../sections";

export const metadata: Metadata = {
  title: "IslandPlas Context — ZOAFO",
  description:
    "How ZOAFO's local community separation work in Zanzibar connects to the seven-island IslandPlas circular plastics initiative.",
};

export default function IslandPlasPage() {
  return (
    <ScrollMotion>
      <main>
        <PageHeader
          title={
            <>
              The <em className="text-[#7cc6f0]">IslandPlas</em> context
            </>
          }
          intro="Understanding how ZOAFO's community work in Zanzibar connects to the wider seven-island circular plastics effort."
          image="/images/pemba-aerial.jpg"
          imageAlt="Aerial view of Pemba Island: green forest cut by winding tidal creeks"
        />
        <IslandPlasOverview />
        <NextPage href="/plan" label="Next" title="Our 2025–2030 strategic plan" />
        <Cta />
      </main>
    </ScrollMotion>
  );
}
