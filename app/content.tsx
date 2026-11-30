import {
  BookIcon,
  EyeIcon,
  GlobeIcon,
  HandshakeIcon,
  HeartIcon,
  LeafIcon,
  LightbulbIcon,
  MegaphoneIcon,
  RecycleIcon,
  SproutIcon,
  TargetIcon,
  TreeIcon,
  UsersIcon,
  WavesIcon,
} from "./components/icons";

/* ───────────── content ───────────── */

export const objectives = [
  {
    icon: WavesIcon,
    tone: "ocean",
    title: "Marine research",
    desc: "Conducting studies on marine environment, analyzing ocean acidification impacts and blue economy opportunities.",
  },
  {
    icon: UsersIcon,
    tone: "leaf",
    title: "Community livelihoods",
    desc: "Promoting community-based income generating activities like seaweed, sea cucumber, and fish farming.",
  },
  {
    icon: RecycleIcon,
    tone: "ocean",
    title: "Waste management",
    desc: "Promoting effective waste management through proper sorting, re-using, and organic composting for agriculture.",
  },
  {
    icon: TreeIcon,
    tone: "leaf",
    title: "Forest restoration",
    desc: "Encouraging plantation of district forests to compensate tree loss and clean the environment from excessive CO₂.",
  },
  {
    icon: BookIcon,
    tone: "ocean",
    title: "Youth education",
    desc: "Establishing teaching centers for aquaculture and agriculture short courses for youth who left school early.",
  },
  {
    icon: HeartIcon,
    tone: "leaf",
    title: "Biodiversity awareness",
    desc: "Raising community awareness about biological diversity and the need for sustainable natural resource management.",
  },
] as const;

export const programs = [
  {
    title: "Mangrove Restoration & Monitoring",
    points: [
      "Planting, maintaining, and monitoring mangroves",
      "Simple plots to track growth and survival",
      "Annual restoration report with lessons learned",
    ],
    icon: LeafIcon,
    image: "/images/programs/mangrove-restoration.jpg",
    imageAlt: "Mangrove forest with arching roots along calm turquoise water",
    imagePosition: "50% 50%",
  },
  {
    title: "Species Awareness & Education",
    points: [
      "Shark, ray, and mangrove awareness in schools and communities",
      "IEC materials: posters, flyers, and social media content",
      "Youth groups engaged in participatory sessions",
    ],
    icon: BookIcon,
    image: "/images/programs/species-awareness.jpg",
    imageAlt: "A stingray gliding through deep blue water among small fish",
    imagePosition: "38% 50%",
  },
  {
    title: "Community Awareness & Social Media Engagement",
    points: [
      "Social media campaigns and online content",
      "Local events and outreach on World Environment Day, World Oceans Day, and Mangrove Day",
    ],
    icon: MegaphoneIcon,
    image: "/images/programs/community-outreach.jpg",
    imageAlt: "Volunteers collecting litter into bags along a shoreline",
    imagePosition: "68% 40%",
  },
  {
    title: "Partnership & Fundraising",
    points: [
      "Collaborations and MoUs with stakeholders",
      "Proposals for conservation and restoration projects",
      "Technical, in-kind, and financial resources mobilized",
    ],
    icon: HandshakeIcon,
    image: "/images/programs/partnership.jpg",
    imageAlt: "Two people shaking hands in a meeting room",
    imagePosition: "45% 55%",
  },
  {
    title: "Organizational Development",
    points: [
      "Recruiting motivated staff and volunteers",
      "Mentorship, training, and capacity building",
      "Stronger internal M&E and reporting systems",
    ],
    icon: TargetIcon,
    image: "/images/programs/organizational-development.jpg",
    imageAlt: "Dhahira Soud Abdi leading a training session beside a flipchart",
    imagePosition: "50% 40%",
  },
];

export const phases = [
  {
    year: "Year 1",
    period: "2025–2026",
    dot: "bg-leaf",
    items: [
      "Establish monitoring plots",
      "Launch first awareness campaigns",
      "Recruit core team & volunteers",
      "Expand social media presence",
      "Submit first grant proposals",
    ],
  },
  {
    year: "Year 2",
    period: "2026–2027",
    dot: "bg-sky",
    items: [
      "Continue activities & implement lessons",
      "Strengthen partnerships & MoUs",
      "Participate in global observances",
      "Grow community engagement",
      "Mid-term strategic review",
    ],
  },
  {
    year: "Year 3",
    period: "2027–2028",
    dot: "bg-ocean",
    items: [
      "Consolidate progress & results",
      "Finalize annual reports",
      "Secure sustainable funding",
      "Restore additional hectares",
      "Full organizational performance review",
    ],
  },
];

export const focusAreas = [
  {
    goal: "Ecosystem Restoration & Mangrove Monitoring",
    objectives: ["Restore degraded mangroves", "Establish monitoring plots", "Produce annual restoration report"],
    indicators: ["Hectares restored", "Monitoring sites established", "Annual report produced"],
  },
  {
    goal: "Species Awareness & Education",
    objectives: ["Conduct shark, ray, and mangrove awareness sessions", "Engage schools, youth, and communities"],
    indicators: ["Number of sessions", "Participants reached", "Feedback from awareness activities"],
  },
  {
    goal: "Community Awareness & Social Media Engagement",
    objectives: [
      "Conduct campaigns on ecosystem conservation",
      "Share messages via social media and local events",
      "Participate in international environmental observances",
    ],
    indicators: [
      "Social media reach and engagement metrics",
      "Community participation numbers",
      "Participation in ≥3 international events/year",
    ],
  },
  {
    goal: "Partnerships & Fundraising",
    objectives: [
      "Build collaborations with NGOs, universities, and government",
      "Develop 5–10 proposals/year",
      "Secure funding for activities",
    ],
    indicators: ["Number of partnerships formalized", "Proposals submitted and funded", "Total funds mobilized"],
  },
  {
    goal: "Organizational Development",
    objectives: [
      "Recruit and train passionate staff and volunteers",
      "Strengthen planning, reporting, and operational systems",
    ],
    indicators: [
      "Staff trained and retained",
      "Functional internal systems",
      "Annual organizational performance review completed",
    ],
  },
];

export const implementation = [
  { title: "Annual workplans", desc: "Translate strategic goals into yearly action steps." },
  { title: "Monitoring", desc: "Mangrove survival, awareness participation, proposal submission, and partnerships." },
  { title: "Reporting", desc: "Annual reports capturing lessons learned and progress." },
  { title: "Review & adjustment", desc: "A mid-term review to adjust goals and approaches." },
];

export const risks = [
  { risk: "Limited funding", mitigation: "Diversify sources, submit proposals, seek in-kind support" },
  { risk: "Low community engagement", mitigation: "Early involvement of schools, youth, and local leaders" },
  { risk: "Climate impacts", mitigation: "Select resilient sites, adjust planting schedules" },
];

export const orbit = [
  { label: "Mangrove restoration", dot: "bg-leaf" },
  { label: "Species awareness", dot: "bg-ocean" },
  { label: "Community engagement", dot: "bg-sky" },
  { label: "Partnerships & fundraising", dot: "bg-ocean-deep" },
  { label: "Organizational development", dot: "bg-leaf-deep" },
].map((node, i) => {
  const a = ((-90 + i * 72) * Math.PI) / 180;
  return { ...node, left: `${50 + 40 * Math.cos(a)}%`, top: `${50 + 40 * Math.sin(a)}%` };
});

export const team: { name: string; role?: string; photo?: string }[] = [
  { name: "Sharif Asaa Sharif" },
  { name: "Abdul Aziz Alawi Mussa" },
  { name: "Jamila Said Hassan" },
  { name: "Karama" },
  { name: "Halima Rashid Salum" },
  { name: "Ahmada Hashir" },
  { name: "Abdalla Said Abdulla" },
  { name: "Dhahira Soud Abdi", role: "Co-founder", photo: "/images/team/dhahira-soud-abdi.jpg" },
];
export const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
export const monogramTones = [
  "bg-ocean text-white",
  "bg-leaf-soft text-leaf-deep",
  "bg-sky-soft text-ocean-deep",
  "bg-leaf-deep text-white",
];

export const values = [
  { title: "Sustainability", desc: "Long-term ecological and community impact", icon: SproutIcon },
  { title: "Inclusiveness", desc: "Youth, women, and marginalized groups are central", icon: UsersIcon },
  { title: "Collaboration", desc: "Strong partnerships with NGOs, government, and communities", icon: GlobeIcon },
  { title: "Innovation", desc: "Creative approaches for education and restoration", icon: LightbulbIcon },
  { title: "Transparency & Accountability", desc: "Ethical use of resources", icon: EyeIcon },
  { title: "Passion & Commitment", desc: "Dedicated team and stakeholders", icon: HeartIcon },
];

export const programLinks = [
  "Mangrove Restoration",
  "Species Awareness",
  "Community Awareness",
  "Partnerships & Fundraising",
  "Organizational Development",
];


export const siteLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/#programs" },
  { label: "Strategic plan", href: "/plan" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/#contact" },
];

export const explore = [
  {
    title: "About us",
    desc: "Our six objectives and the core values that guide everything we do.",
    href: "/about",
    image: "/images/mangroves.jpg",
  },
  {
    title: "Strategic plan",
    desc: "Goals, milestones, how we deliver the plan, and how we manage risk.",
    href: "/plan",
    image: "/images/pemba-aerial.jpg",
  },
  {
    title: "Our team",
    desc: "The members carrying ZOAFO's work across Zanzibar and Pemba.",
    href: "/team",
    image: "/images/green-turtle.jpg",
  },
];
