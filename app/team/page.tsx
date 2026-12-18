import type { Metadata } from "next";
import PageHeader from "../components/PageHeader";
import ScrollMotion from "../components/ScrollMotion";
import { Cta, Team } from "../sections";

export const metadata: Metadata = {
  title: "Our Leadership — ZOAFO",
  description:
    "Meet ZOAFO's Governing Board, Co-Founders, and Management Team advancing ecosystem conservation and sustainable livelihoods across Zanzibar.",
};

export default function TeamPage() {
  return (
    <ScrollMotion>
      <main>
        <PageHeader
          title={
            <>
              Our <em className="text-[#7cc6f0]">leadership</em>
            </>
          }
          intro="Governing Board, Co-Founders, and Management Team advancing conservation, community resilience, and sustainable livelihoods across Zanzibar."
          image="/images/green-turtle.jpg"
          imageAlt="A green sea turtle swimming in clear turquoise water"
          imagePosition="55% 70%"
        />
        <Team />
        <Cta />
      </main>
    </ScrollMotion>
  );
}
