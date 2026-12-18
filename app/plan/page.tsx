import type { Metadata } from "next";
import PageHeader from "../components/PageHeader";
import ScrollMotion from "../components/ScrollMotion";
import { Goals, NextPage, PlanDelivery } from "../sections";

export const metadata: Metadata = {
  title: "Strategic Plan 2025–2030 — ZOAFO",
  description: "ZOAFO's strategic goals, milestones, implementation approach, and risk management for 2025–2030.",
};

export default function PlanPage() {
  return (
    <ScrollMotion>
      <main>
        <PageHeader
          title={
            <>
              Strategic plan <em className="text-[#5fdc8a]">2025–2030</em>
            </>
          }
          intro="Our goals, yearly milestones, and how we deliver and safeguard the plan."
          image="/images/mangroves.jpg"
          imageAlt="Mangrove trees standing in shallow coastal water"
          imagePosition="50% 60%"
        />
        <Goals />
        <PlanDelivery />
        <NextPage href="/team" label="Next" title="Meet our leadership" />
      </main>
    </ScrollMotion>
  );
}
