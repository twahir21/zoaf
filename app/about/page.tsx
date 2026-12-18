import type { Metadata } from "next";
import PageHeader from "../components/PageHeader";
import ScrollMotion from "../components/ScrollMotion";
import { NextPage, Objectives, Values } from "../sections";
import {
  AboutCommitment,
  AboutDisciplinesAndYouth,
  AboutIdentity,
  AboutPhilosophy,
  AboutThematicAreas,
  AboutWhoWeAre,
} from "./AboutSections";

export const metadata: Metadata = {
  title: "About us — ZOAFO",
  description:
    "Connecting Nature, People and Knowledge — ZOAFO's people-centred, culturally grounded, and interdisciplinary conservation philosophy, five thematic areas, six objectives, and core values.",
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
          intro="Connecting Nature, People and Knowledge. Born in Zanzibar. Inspired by nature. Driven by people. Committed to a sustainable future."
          image="/images/planting.png"
          imageAlt="Community members planting mangrove seedlings in coastal mud"
          imagePosition="50% 30%"
        />
        <AboutWhoWeAre />
        <AboutPhilosophy />
        <AboutIdentity />
        <AboutDisciplinesAndYouth />
        <AboutThematicAreas />
        <AboutCommitment />
        <Objectives />
        <Values />
        <NextPage href="/plan" label="Next" title="Our strategic plan" />
      </main>
    </ScrollMotion>
  );
}
