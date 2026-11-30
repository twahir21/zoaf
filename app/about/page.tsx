import type { Metadata } from "next";
import PageHeader from "../components/PageHeader";
import ScrollMotion from "../components/ScrollMotion";
import { NextPage, Objectives, Values } from "../sections";

export const metadata: Metadata = {
  title: "About us — ZOAFO",
  description: "ZOAFO's objectives and core values for conserving Zanzibar's marine and terrestrial resources.",
};

export default function AboutPage() {
  return (
    <ScrollMotion>
      <main>
        <PageHeader
          title={
            <>
              About <em className="text-[#7cc6f0]">ZOAFO</em>
            </>
          }
          intro="A non-profit environmental management institution working with communities across Zanzibar and Pemba."
          image="/images/pemba-aerial.jpg"
          imageAlt="Aerial view of Pemba Island: green forest cut by winding tidal creeks"
        />
        <Objectives />
        <Values />
        <NextPage href="/plan" label="Next" title="Our strategic plan" />
      </main>
    </ScrollMotion>
  );
}
