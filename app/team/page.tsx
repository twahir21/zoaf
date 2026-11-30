import type { Metadata } from "next";
import PageHeader from "../components/PageHeader";
import ScrollMotion from "../components/ScrollMotion";
import { Cta, Team } from "../sections";

export const metadata: Metadata = {
  title: "Our team — ZOAFO",
  description: "The members carrying ZOAFO's work across Zanzibar and Pemba.",
};

export default function TeamPage() {
  return (
    <ScrollMotion>
      <main>
        <PageHeader
          title={
            <>
              Our <em className="text-[#7cc6f0]">team</em>
            </>
          }
          intro="The members carrying ZOAFO's work across Zanzibar and Pemba."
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
