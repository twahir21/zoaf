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

export interface LeadershipMember {
  name: string;
  role: string;
  bio: string;
  photo?: string;
}

export interface LeadershipGroup {
  id: string;
  title: string;
  description?: string;
  members: LeadershipMember[];
}

export const leadershipIntro =
  "At the Zan Ocean and Agro Forest Organization (ZOAFO), our leadership brings together diverse expertise in marine science, environmental conservation, sustainable agriculture, technology, community development and organisational management. Our team is committed to advancing ecosystem conservation, strengthening community resilience and promoting sustainable livelihoods across Zanzibar through strategic leadership, technical knowledge and meaningful community engagement.";

export const leadershipGroups: LeadershipGroup[] = [
  {
    id: "governing-board",
    title: "Board of Directors / Governing Board",
    description:
      "The Governing Board provides strategic oversight, governance and institutional guidance, ensuring that ZOAFO remains accountable to its mission, vision and organisational objectives.",
    members: [
      {
        name: "Sulemani Masoud Mohamed",
        role: "Co-Founder | Member of the Governing Board",
        bio: "Sulemani Masoud Mohamed is a Zanzibar-born marine biologist and conservationist with academic and professional experience in marine science, biodiversity conservation, nature-based solutions and community-led coastal resource management. He holds a Bachelor of Science in Aquaculture from Sokoine University of Agriculture (SUA), graduating in 2020, and a Master of Science in Marine Science from the University of Dar es Salaam, through the Institute of Marine Sciences (IMS) in Zanzibar. He previously worked with the Wildlife Conservation Society (WCS) Tanzania Marine Programme, contributing to marine biodiversity research, shark and ray conservation, coral reef monitoring, fisheries research and geospatial analysis for marine spatial planning. He currently serves as a Nature-based Solutions Officer with the International Union for Conservation of Nature (IUCN), working within the Tanga–Pemba Seascape and contributing to the regional ReSea Project (Regenerative Seascapes for People, Climate and Nature), with a focus on ecosystem-based resilience, mangrove, coral reef and seagrass ecosystems, community resilience and sustainable blue economy initiatives. As a Co-Founder and Member of ZOAFO's Governing Board, Sulemani contributes scientific knowledge, strategic guidance and practical conservation experience to the organisation's mission of protecting Zanzibar's marine and coastal ecosystems.",
      },
      {
        name: "Shariff Assaa",
        role: "Co-Founder | Member of the Governing Board",
        bio: "Shariff Assaa is an Information Technology, Geospatial Information Systems (GIS) and programme management specialist holding a Bachelor's degree in Information Technology Application and Management from the State University of Zanzibar (SUZA). As a Co-Founder and Member of the Governing Board at ZOAFO, he contributes strategic leadership in leveraging technology, geospatial data and digital communication to advance environmental conservation, sustainable development and community impact. He gained practical field and technical experience through the Resilience Academy Internship Programme (2019–2020) and volunteer engagement in geospatial mapping initiatives with the Zanzibar Malaria Elimination Programme (ZAMEP). He has also undertaken specialised Data Science training organised by Vema Academy and Zindi Africa, and served as Programme Manager of the SUZA Multimedia and Animation Club, where he led digital communication initiatives and community awareness campaigns. Through his role at ZOAFO, Shariff contributes expertise in digital innovation, spatial data, information management and programme coordination, supporting evidence-based decision-making, environmental awareness and community engagement.",
      },
      {
        name: "Dhahira Soud Abdi",
        role: "Co-Founder | Executive Director (CEO) | Member of the Governing Board",
        photo: "/images/team/dhahira-soud-abdi.jpg",
        bio: "Dhahira Soud Abdi is the Co-Founder and Executive Director (CEO) of the Zan Ocean and Agro Forest Organization (ZOAFO), where she provides strategic leadership and oversees the organisation's overall direction, institutional development, daily operations and resource mobilisation. With international professional exposure across Tanzania, South Africa and the United Arab Emirates, Dhahira brings experience in business development, supply chain operations, stakeholder engagement, negotiations and partnership development. Her professional background includes managing cross-border business relationships, coordinating operational processes and building strategic relationships with diverse stakeholders. At ZOAFO, she applies this experience to strengthening the organisation's institutional capacity, developing strategic partnerships, mobilising resources and supporting the effective implementation of environmental conservation and sustainable development initiatives. As a Co-Founder and Member of the Governing Board, she contributes to the organisation's long-term vision and institutional governance while leading its day-to-day management as Executive Director, with a commitment to transparency, meaningful community engagement and sustainable impact across Zanzibar's marine, coastal and terrestrial ecosystems.",
      },
      {
        name: "Jamila Said Hassan",
        role: "Co-Founder | Member of the Governing Board",
        bio: "Jamila Said Hassan is a marine conservationist and Co-Founder of the Zan Ocean and Agro Forest Organization (ZOAFO), where she contributes to the organisation's strategic direction, governance and commitment to marine and coastal ecosystem conservation in Zanzibar. Alongside her leadership role at ZOAFO, Jamila serves as a Marine Field Research Assistant with the Wildlife Conservation Society (WCS) Tanzania Marine Programme in Zanzibar. Her professional work focuses on marine biodiversity protection, coral reef ecosystems, field-based conservation research and community-centred approaches to marine resource management. Her experience provides valuable scientific and practical perspectives on the challenges facing Zanzibar's marine ecosystems and the importance of engaging coastal communities in conservation efforts. As a Co-Founder and Member of the Governing Board, Jamila contributes to ZOAFO's long-term vision, institutional governance and strategic commitment to sustainable ocean management, ecosystem protection and a resilient blue economy.",
      },
    ],
  },
  {
    id: "co-founders",
    title: "Other Co-Founders",
    members: [
      {
        name: "Abdalla Said Abdulla",
        role: "Co-Founder | ZOAFO",
        bio: "Abdalla Said Abdulla is a Co-Founder of the Zan Ocean and Agro Forest Organization (ZOAFO), bringing practical experience in marine research, sustainable agriculture and community-based environmental education to the organisation's mission of advancing ecosystem conservation and sustainable development in Zanzibar. Alongside his role at ZOAFO, Abdalla serves as a Marine Research Assistant with the Wildlife Conservation Society (WCS) Tanzania Marine Programme in Zanzibar, where his work involves shark and ray fisheries monitoring, training field research assistants and conducting marine conservation outreach activities in schools and coastal communities. He holds a Certificate and Diploma in General Agriculture from the Kizimbani Agricultural Training Institute in Zanzibar and has previous experience in agricultural extension services and farmer group organisation. His combined experience in marine ecosystems and agriculture reflects the integrated approach at the heart of ZOAFO, contributing practical field knowledge and community-focused perspectives to the organisation's work in marine conservation, agroforestry, sustainable agriculture and environmental awareness.",
      },
      {
        name: "Abdulaziz Alawy Mussa",
        role: "Co-Founder | ZOAFO",
        bio: "Abdulaziz Alawy Mussa is a Tanzanian marine scientist and Co-Founder of the Zan Ocean and Agro Forest Organization (ZOAFO), bringing scientific, technical and policy experience in marine conservation and fisheries management to the organisation's mission of protecting Zanzibar's natural ecosystems. He previously served as Marine Programme Coordinator at the Wildlife Conservation Society (WCS) Tanzania and worked as a Conservation and Fisheries Officer within Zanzibar's Ministry of Blue Economy and Fisheries, gaining professional experience in marine conservation programming, fisheries management and sustainable marine resource use. Abdulaziz holds a Master's degree in Marine Science and a Bachelor's degree in Aquatic Conservation from the University of Dar es Salaam. He is currently pursuing a PhD in Applied Science at Saint Mary's University in Canada, focusing on environmental stewardship in Zanzibar's small-scale fisheries. As a Co-Founder, he contributes scientific knowledge, conservation experience and an understanding of fisheries governance to ZOAFO's strategic vision and its commitment to evidence-based conservation, sustainable fisheries and resilient coastal communities.",
      },
    ],
  },
  {
    id: "management-team",
    title: "Management Team",
    description:
      "The Management Team is responsible for coordinating and implementing ZOAFO's programmes, managing operational activities and translating the organisation's strategic objectives into practical conservation and community development initiatives.",
    members: [
      {
        name: "Salma Rashid Salum",
        role: "Field and Community Coordinator – Pemba | Management Team",
        bio: "Salma Rashid Salum is an environmental advocate, entrepreneur and community leader with extensive grassroots experience in coastal conservation, community mobilisation and blue economy initiatives in Pemba, Zanzibar. As the Field and Community Coordinator for ZOAFO, she leads field-level programme implementation, stakeholder engagement and community mobilisation across Pemba, ensuring that conservation initiatives respond to the needs and priorities of local communities. She has contributed to community-based environmental initiatives through her involvement as a Local Women Influencer in the ReSea Project, supported by IUCN, Mission Inclusion and Women Fund Tanzania Trust, where she has supported mangrove restoration activities, climate adaptation awareness campaigns and capacity-building workshops for young people and educators. Beyond environmental advocacy, Salma promotes women's economic empowerment through sustainable marine livelihoods and value-added seaweed enterprises. At ZOAFO, she connects the organisation's strategic objectives with practical community action in Pemba, promoting inclusive, community-led approaches to marine conservation, coastal resilience and sustainable livelihoods.",
      },
      {
        name: "Halima Salum",
        role: "Project Coordinator | Management Team",
        bio: "Halima Salum is an aquatic science professional specialising in marine conservation, coral reef restoration and sustainable aquatic resource management. She holds a Bachelor of Science in Aquaculture and Aquatic Science from the University of Dodoma, with an academic background that supports her commitment to protecting marine ecosystems and promoting environmental sustainability across Zanzibar. Before joining ZOAFO, Halima gained practical field experience through her engagement with the Changuu Bawe Marine Conservation Area (CHABAMCA) and the Zanzibar Fisheries and Marine Research Institute, alongside volunteer engagement with the Sustainable Ocean Alliance. At ZOAFO, she serves as Project Coordinator, supporting the planning, coordination and implementation of community-driven environmental conservation projects. Her work focuses on strengthening marine ecosystem protection, supporting restoration initiatives and promoting climate resilience through practical conservation interventions and community participation.",
      },
      {
        name: "Ahmada Hashir",
        role: "Project Coordinator | Management Team",
        bio: "Ahmada Hashir is an environmental professional specialising in marine conservation, marine mammal ecology and community-based environmental initiatives. He holds a Master of Science in Environmental Studies, specialising in Marine Environment and Marine Mammal Ecology, from the State University of Zanzibar (SUZA), as well as an Associate Degree in Agriculture from Sokoine University of Agriculture. At ZOAFO, Ahmada serves as a Project Coordinator, leading community engagement, environmental awareness and youth leadership initiatives focused on ocean conservation and climate resilience across Zanzibar. His work involves coordinating practical environmental programmes, including mangrove planting, beach clean-up campaigns and school garden initiatives, equipping young people with practical conservation skills and connecting them with environmental institutions. Before joining ZOAFO, he gained professional experience as a Marine Coordinator, monitoring dolphin tourism activities and coral reef health, and as a Research Assistant on marine mammal conservation projects. Through his technical knowledge and field experience, Ahmada contributes to ZOAFO's commitment to youth engagement, community participation and the conservation of Zanzibar's marine and coastal ecosystems.",
      },
    ],
  },
];

export const leadershipCommitment =
  "Together, ZOAFO's founders, Governing Board and Management Team bring together scientific knowledge, professional experience and community commitment to advance an integrated approach to environmental conservation. We believe that lasting environmental change requires collaboration, local leadership, scientific evidence and the active participation of communities. Through our collective efforts, we remain committed to protecting Zanzibar's marine, coastal and terrestrial ecosystems while supporting resilient communities and sustainable livelihoods.";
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

export const plasticValueChain = [
  {
    step: "01",
    title: "Community separation",
    owner: "ZOAFO-led",
    desc: "Equipping households, schools, and local groups with practical guidance to separate plastics and recyclables from organic waste at source.",
  },
  {
    step: "02",
    title: "Collection & sorting",
    owner: "Shared with partners",
    desc: "Coordinating with local waste actors, community collectors, YOVIO, UTS, and local authorities so separated plastics move reliably to sorting points.",
  },
  {
    step: "03",
    title: "Recovery partners",
    owner: "Partner-led",
    desc: "Channeling sorted plastics to downstream processors such as Arena Recycling Industry, which turns plastic waste into durable eco-building materials.",
  },
  {
    step: "04",
    title: "Less plastic leakage",
    owner: "Shared outcome",
    desc: "Keeping recoverable plastics out of drains, shorelines, mangroves, and coastal waters—monitored before any reduction figures are claimed.",
  },
  {
    step: "05",
    title: "Local participation & livelihoods",
    owner: "Shared with IslandPlas",
    desc: "Aligning community action with stronger recognition, safer participation, and fairer livelihoods for waste workers across Zanzibar.",
  },
];

export const wssPartners = [
  {
    name: "ZOAFO (Zan Ocean and Agro Forest Organization)",
    role: "Community separation & outreach",
    desc: "Leads grassroots awareness, community mobilization, and household and youth engagement on waste segregation at source.",
  },
  {
    name: "IUCN",
    role: "Regional program & technical coordination",
    desc: "Convenes and supports technical alignment across Zanzibar's plastic-recovery work under the IslandPlas framework.",
  },
  {
    name: "ZEMA & Local Authorities",
    role: "Environmental oversight & municipal alignment",
    desc: "Provide regulatory guidance, environmental governance, and coordination with district and municipal waste systems.",
  },
  {
    name: "YOVIO & UTS",
    role: "Local pilot implementation partners",
    desc: "Collaborate on field operations, community coordination, and youth and local stakeholder participation.",
  },
  {
    name: "Arena Recycling Industry",
    role: "Plastic recovery & recycling partner",
    desc: "Processes recovered plastic waste into durable, eco-friendly construction materials such as eco-bricks and paving tiles.",
  },
];

export const wssTrackingMetrics = [
  {
    label: "Participating households, schools & hospitality sites",
    scope: "Pilot metric",
    status: "Tracked with pilot partners — figures published once verified",
  },
  {
    label: "Separated & sorted plastic collected",
    scope: "Pilot metric",
    status: "Measured by stream at collection and sorting points",
  },
  {
    label: "Material transferred to recovery partners",
    scope: "Recovery outcome",
    status: "Attributed only after confirmed handoff and processing",
  },
];

export const islandPlasScope = {
  islands: [
    "Cabo Verde",
    "Comoros",
    "Madagascar",
    "Mauritius",
    "São Tomé and Príncipe",
    "Seychelles",
    "Zanzibar",
  ],
  programWide: [
    "Implemented by IUCN with support from The Coca-Cola Foundation across seven African island states and ecosystems.",
    "Builds circular plastics systems and recovery networks such as PlastiNetwork across island contexts.",
    "Convenes multi-stakeholder platforms—including the October 2026 Zanzibar waste-picker platform hosted with ZEMA, ZNCC, and local authorities—to give informal waste actors formal representation.",
  ],
  zoafoContribution: [
    "Translates waste-separation goals into day-to-day community habits, outreach, and local participation in Zanzibar.",
    "Participates in the multi-partner Waste Segregation at Source (WSS) pilot alongside IUCN, ZEMA, local authorities, YOVIO, UTS, and Arena Recycling Industry.",
    "Connects plastic-waste reduction with ZOAFO's broader mangrove restoration, marine biodiversity education, and agroforestry stewardship.",
  ],
};

export const resultsUpdates = [
  {
    date: "December 2026",
    category: "Organization & Governance",
    attribution: "ZOAFO",
    title: "Published updated Governing Board, Co-Founders, and Management Team profiles",
    detail:
      "Formalized ZOAFO's leadership structure spanning marine science, GIS, community mobilization in Pemba, and organizational governance.",
  },
  {
    date: "October 2026",
    category: "Program-wide Context",
    attribution: "IUCN / IslandPlas",
    title: "Zanzibar waste-picker platform launched at founding workshop in Unguja",
    detail:
      "Convened by IUCN under IslandPlas with ZEMA, ZNCC, local government authorities, and Coca-Cola Kwanza to establish a representative platform for waste pickers, buyers, and aggregation operators.",
  },
  {
    date: "2025–2030",
    category: "Strategic Plan & WSS Pilot",
    attribution: "ZOAFO & Partners",
    title: "Active alignment of WSS pilot tracking with five-year conservation programs",
    detail:
      "Community separation outreach and mangrove, species, and agroforestry work are underway; verified pilot tonnages and participant counts will be published only as measured evidence is validated.",
  },
];

export const programLinks = [
  { label: "Waste Segregation at Source (WSS)", href: "/wss" },
  { label: "IslandPlas Context", href: "/islandplas" },
  { label: "Mangrove Restoration", href: "/#programs" },
  { label: "Species Awareness", href: "/#programs" },
  { label: "Partnerships & Fundraising", href: "/#programs" },
];

export const siteLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "WSS Pilot", href: "/wss" },
  { label: "IslandPlas", href: "/islandplas" },
  { label: "Strategic plan", href: "/plan" },
  { label: "Leadership", href: "/team" },
  { label: "Contact", href: "/#contact" },
];

export const explore = [
  {
    title: "Waste Segregation at Source (WSS)",
    desc: "How ZOAFO and partners turn community waste separation into practical plastic recovery.",
    href: "/wss",
    image: "/images/programs/community-outreach.jpg",
  },
  {
    title: "IslandPlas program context",
    desc: "How ZOAFO's local work connects to the seven-island circular plastics initiative.",
    href: "/islandplas",
    image: "/images/pemba-aerial.jpg",
  },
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
    image: "/images/programs/mangrove-restoration.jpg",
  },
  {
    title: "Our leadership",
    desc: "Our Governing Board, Co-Founders, and Management Team across Zanzibar.",
    href: "/team",
    image: "/images/green-turtle.jpg",
  },
];
