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
  "At the Zan Ocean and Agro Forest Organization (ZOAFO), our leadership brings together expertise in marine science, environmental conservation, sustainable agriculture, technology and community development. Together, we work to protect Zanzibar’s ecosystems, strengthen community resilience and promote sustainable livelihoods.";

export const leadershipGroups: LeadershipGroup[] = [
  {
    id: "governing-board",
    title: "Board of Directors / Governing Board",
    description:
      "The Governing Board provides strategic oversight and institutional guidance, helping ensure that ZOAFO remains accountable to its mission, vision and objectives.",
    members: [
      {
        name: "Dhahira Soud Abdi",
        role: "Co-Founder | Executive Director (CEO) | Member of the Governing Board",
        photo: "/images/team/dhahira-soud-abdi.jpg",
        bio: "Dhahira Soud Abdi is the Co-Founder and Executive Director of ZOAFO, providing strategic leadership and overseeing the organization’s direction, institutional development, daily operations and resource mobilization. Her professional experience across Tanzania, South Africa and the United Arab Emirates includes business development, supply chain operations, stakeholder engagement, negotiations and partnership building. At ZOAFO, she applies this experience to strengthen the organization, develop partnerships and support the implementation of environmental conservation and sustainable development initiatives.",
      },
      {
        name: "Shariff Assaa",
        role: "Co-Founder | Member of the Governing Board",
        bio: "Shariff Assaa is an information technology, geospatial information systems (GIS) and programme management specialist. He holds a Bachelor’s degree in Information Technology Application and Management from the State University of Zanzibar (SUZA). His experience includes the Resilience Academy Internship Programme, geospatial mapping with the Zanzibar Malaria Elimination Programme, data science training, and managing digital communication initiatives at the SUZA Multimedia and Animation Club. At ZOAFO, he contributes to strategic leadership, digital innovation, spatial data and programme coordination.",
      },
      {
        name: "Jamila Said Hassan",
        role: "Co-Founder | Member of the Governing Board",
        bio: "Jamila Said Hassan is a marine conservationist and Co-Founder of ZOAFO. She also serves as a Marine Field Research Assistant with the Wildlife Conservation Society (WCS) Tanzania Marine Programme in Zanzibar, where her work includes marine biodiversity, coral reef ecosystems and field-based conservation research. She brings scientific and practical experience to ZOAFO’s strategic direction and governance, supporting marine and coastal conservation and community-centred management of marine resources.",
      },
      {
        name: "Sulemani Masoud Mohamed",
        role: "Co-Founder | Member of the Governing Board",
        bio: "Sulemani Masoud Mohamed is a Zanzibar-born marine biologist and conservationist with experience in marine science, biodiversity conservation and community-led coastal resource management. He holds a Bachelor of Science in Aquaculture from Sokoine University of Agriculture and a Master of Science in Marine Science from the University of Dar es Salaam’s Institute of Marine Sciences. His previous work with WCS Tanzania included marine biodiversity research, shark and ray conservation, coral reef monitoring and fisheries research. He currently serves as a Nature-based Solutions Officer with the International Union for Conservation of Nature (IUCN), contributing to ecosystem resilience and conservation initiatives in the Tanga–Pemba Seascape.",
      },
    ],
  },
  {
    id: "co-founders",
    title: "Other Co-Founders",
    members: [
      {
        name: "Abdalla Said Abdulla",
        role: "Co-Founder",
        bio: "Abdalla Said Abdulla is a Co-Founder of ZOAFO with experience in marine research, sustainable agriculture and community environmental education. He serves as a Marine Research Assistant with the WCS Tanzania Marine Programme in Zanzibar, where his work includes shark and ray fisheries monitoring, training field research assistants and conducting conservation outreach in schools and coastal communities. He holds a Certificate and Diploma in General Agriculture from the Kizimbani Agricultural Training Institute and has experience in agricultural extension and farmer group organization.",
      },
      {
        name: "Abdulaziz Alawy Mussa",
        role: "Co-Founder",
        photo: "/images/team/abdulaziz.png",
        bio: "Abdulaziz Alawy Mussa is a Tanzanian marine scientist with experience in marine conservation and fisheries management. He previously served as Marine Programme Coordinator at WCS Tanzania and as a Conservation and Fisheries Officer within Zanzibar’s Ministry of Blue Economy and Fisheries. He holds a Master’s degree in Marine Science and a Bachelor’s degree in Aquatic Conservation from the University of Dar es Salaam, and is pursuing a PhD in Applied Science at Saint Mary’s University in Canada, focusing on environmental stewardship in Zanzibar’s small-scale fisheries.",
      },
    ],
  },
  {
    id: "management-team",
    title: "Management Team",
    description:
      "The Management Team coordinates ZOAFO’s programmes and daily activities, translating the organization’s strategic objectives into practical conservation and community development initiatives.",
    members: [
      {
        name: "Salma Rashid Salum",
        role: "Field and Community Coordinator – Pemba",
        bio: "Salma Rashid Salum is an environmental advocate, entrepreneur and community leader with grassroots experience in coastal conservation, community mobilization and blue economy initiatives in Pemba. As ZOAFO’s Field and Community Coordinator, she supports programme implementation, stakeholder engagement and community participation. She has contributed to mangrove restoration, climate adaptation awareness and capacity-building activities through her involvement as a Local Women Influencer in the ReSea Project. She also promotes women’s economic empowerment through sustainable marine livelihoods and seaweed enterprises.",
      },
      {
        name: "Halima Salum",
        role: "Project Coordinator",
        bio: "Halima Salum is an aquatic science professional specializing in marine conservation, coral reef restoration and sustainable aquatic resource management. She holds a Bachelor of Science in Aquaculture and Aquatic Science from the University of Dodoma. Her field experience includes engagement with the Changuu Bawe Marine Conservation Area and the Zanzibar Fisheries and Marine Research Institute, as well as volunteer work with the Sustainable Ocean Alliance. At ZOAFO, she supports the planning and implementation of community-driven conservation projects and marine restoration initiatives.",
      },
      {
        name: "Ahmada Hashir",
        role: "Project Coordinator",
        bio: "Ahmada Hashir is an environmental professional specializing in marine conservation, marine mammal ecology and community-based environmental initiatives. He holds a Master of Science in Environmental Studies, specializing in Marine Environment and Marine Mammal Ecology, from SUZA, and an Associate Degree in Agriculture from Sokoine University of Agriculture. At ZOAFO, he coordinates community engagement, environmental awareness and youth leadership initiatives, including mangrove planting, beach clean-ups and school gardens. His previous experience includes monitoring dolphin tourism and coral reef health, and assisting with marine mammal conservation research.",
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

export const aboutFoundations = [
  {
    title: "Multidisciplinary knowledge",
    desc: "Integrating diverse fields—including Marine Science, Aquaculture, Forestry, Agriculture, Procurement, Social Sciences, and complementary disciplines—to address conservation and sustainable development.",
    icon: BookIcon,
  },
  {
    title: "Ecological interconnectedness",
    desc: "Recognizing that oceans, forests, land, living organisms, and human activities form interconnected, mutually dependent systems.",
    icon: GlobeIcon,
  },
  {
    title: "Local identity and heritage",
    desc: "Preserving Zanzibar's natural heritage, cultural traditions, local knowledge, and community identity.",
    icon: HeartIcon,
  },
  {
    title: "Community-centred conservation",
    desc: "Treating communities not merely as project beneficiaries, but as active participants, knowledge holders, and partners in planning and implementing conservation.",
    icon: UsersIcon,
  },
  {
    title: "Balancing people and nature",
    desc: "Ensuring conservation goals align with community needs, aspirations, livelihoods, and everyday realities.",
    icon: SproutIcon,
  },
  {
    title: "Youth as environmental stakeholders",
    desc: "Recognizing young people not simply as future leaders, but as present-day resource users, decision-makers, and essential contributors to solutions.",
    icon: LightbulbIcon,
  },
] as const;

export const aboutWhoWeAre = {
  taglines: [
    "Connecting Nature, People and Knowledge.",
    "Conservation rooted in nature, culture and community.",
    "Born in Zanzibar. Inspired by nature. Driven by people. Committed to a sustainable future.",
  ],
  lead: "We believe that conservation begins with understanding nature, listening to people and recognizing the connections that sustain life.",
  paragraphs: [
    "Zan Ocean and Agro Forest Organization (ZOAFO) is a Zanzibar-born environmental and sustainable development organization established in 2020 by a group of young people from Zanzibar with diverse academic and professional backgrounds, united by a shared commitment to environmental conservation and sustainable development.",
    "Our founding vision emerged from recognizing the interconnected nature of Zanzibar's ecosystems. As an island environment, its oceans, coastal landscapes, forests, agricultural systems and communities are closely connected. The well-being of one is inseparable from the health of the others.",
    "We envisioned an organization that brings together knowledge, expertise and perspectives from different disciplines to address environmental challenges through a holistic and interdisciplinary approach.",
    "However, we believe that understanding ecosystems requires more than scientific knowledge alone. It also requires understanding the people who have lived alongside these environments for generations, the cultures that have shaped their relationship with nature, and the social and economic realities that influence how natural resources are used and managed.",
    "This belief forms the foundation of ZOAFO.",
  ],
  quote:
    "Conservation should not be something we impose on communities, but something we build with them. Their knowledge, their voices, their culture and their aspirations are not separate from conservation; they are fundamental to its success.",
};

export const aboutPhilosophy = {
  title: "Conservation begins with people and nature",
  paragraphs: [
    "For us, conservation is not simply about protecting natural resources; it is about understanding the relationship between people and the environment they depend on.",
    "We believe that Zanzibar's natural heritage cannot be sustainably protected without recognizing the cultural identity, traditional knowledge, values, aspirations and lived experiences of its people.",
    "Local communities are not merely beneficiaries of conservation initiatives. They are knowledge holders, resource users, custodians of local heritage and essential partners in shaping sustainable solutions.",
    "Their voices, concerns, experiences and aspirations must therefore be at the centre of conservation planning and decision-making.",
    "We believe in listening before designing interventions, living alongside communities to understand their realities, and working with them to identify solutions that balance ecological priorities with social, cultural and economic needs.",
    "Conservation must speak the language of the people, reflect their realities and respect the relationship they have built with their natural environment.",
  ],
  closing:
    "We do not believe in conservation for communities without communities. We believe in conservation with communities, shaped by their knowledge, participation and aspirations.",
  pillars: [
    {
      label: "Nature",
      desc: "Understanding ecological connectivity, biodiversity and the interdependence of natural systems.",
    },
    {
      label: "People",
      desc: "Recognizing local heritage, traditional knowledge, cultural values, livelihoods and community aspirations.",
    },
    {
      label: "Knowledge",
      desc: "Integrating scientific disciplines, social sciences, local knowledge and practical expertise.",
    },
  ],
  outcomeTitle: "Inclusive and Sustainable Conservation",
  outcomeDesc: "Where ecological integrity and community well-being advance together.",
};

export const aboutIdentityWords = [
  {
    word: "Listen.",
    swahili: "Sikiliza jamii.",
    desc: "Understand the voices, experiences, knowledge and aspirations of the people.",
  },
  {
    word: "Connect.",
    swahili: "Unganisha maarifa na mifumo ya ikolojia.",
    desc: "Bring disciplines, communities and environmental systems together.",
  },
  {
    word: "Conserve.",
    swahili: "Hifadhi kwa pamoja.",
    desc: "Develop conservation solutions that respect nature, people and local heritage.",
  },
] as const;

export const aboutDisciplines = {
  title: "Bringing disciplines together for conservation",
  badge: "People-centred, culturally grounded & interdisciplinary conservation",
  disciplines: [
    "Marine Science",
    "Aquaculture",
    "Forestry",
    "Agriculture",
    "Environmental Management",
    "Social Sciences",
    "Procurement",
  ],
  paragraphs: [
    "Environmental challenges are complex and interconnected. Addressing them requires more than a single area of expertise.",
    "ZOAFO embraces a multidisciplinary approach that brings together scientific, environmental, social, economic and professional knowledge to understand and address these challenges.",
    "Our approach recognizes the importance of disciplines such as Marine Science, Aquaculture, Forestry, Agriculture, Environmental Management, Social Sciences, Procurement and other complementary fields.",
    "By connecting these different perspectives, we seek to bridge the gap between environmental science, community realities, resource governance and practical implementation.",
    "We believe that effective conservation requires not only understanding ecosystems, but also understanding human behaviour, resource-use patterns, institutional systems, local economies and the practical mechanisms needed to deliver sustainable solutions.",
  ],
};

export const aboutYouth = {
  title: "Placing young people at the centre",
  paragraphs: [
    "We recognize young people as among the most important stakeholders in environmental sustainability.",
    "In Zanzibar, young people are actively involved in activities that depend directly on natural resources, including fishing, agriculture, tourism and other coastal and land-based livelihoods.",
    "They are not simply future generations who will inherit our natural resources; they are present-day users, decision-makers, innovators and potential leaders in conservation.",
    "For example, young people make up a significant proportion of those directly involved in everyday fishing activities. Their realities, economic needs, knowledge and aspirations must be understood and considered in conservation efforts.",
    "At ZOAFO, we believe that meaningful conservation cannot be achieved by excluding or overlooking the very people whose livelihoods are closely connected to natural resources.",
    "We therefore seek to promote youth participation, leadership, knowledge-sharing, innovation and meaningful involvement in sustainable resource management.",
  ],
};

export const thematicAreas = [
  {
    number: "01",
    title: "Marine and Coastal Conservation",
    desc: "Protecting marine and coastal ecosystems while recognizing the livelihoods, knowledge and cultural connections of coastal communities.",
    icon: WavesIcon,
    image: "/images/hero-dolphin.jpg",
    imageAlt: "Dolphins swimming in clear coastal waters off Zanzibar",
  },
  {
    number: "02",
    title: "Agroforestry and Food Security",
    desc: "Promoting sustainable land management, biodiversity, resilient food systems and community livelihoods.",
    icon: TreeIcon,
    image: "/images/pemba-aerial.jpg",
    imageAlt: "Dense green forest and tidal creeks across Pemba Island",
  },
  {
    number: "03",
    title: "Climate Change and Clean Energy",
    desc: "Strengthening climate resilience and supporting sustainable energy transitions that respond to local needs.",
    icon: SproutIcon,
    image: "/images/programs/mangrove-restoration.jpg",
    imageAlt: "Mangrove trees storing coastal carbon along clear tidal waters",
  },
  {
    number: "04",
    title: "Waste Management and Circular Economy",
    desc: "Advancing sustainable waste practices, resource recovery and community participation in circular solutions.",
    icon: RecycleIcon,
    image: "/images/programs/community-outreach.jpg",
    imageAlt: "Community volunteers collecting coastal waste into sorting bags",
  },
  {
    number: "05",
    title: "Gender and Youth Empowerment",
    desc: "Promoting inclusive leadership and meaningful participation of women and young people in environmental stewardship and sustainable development.",
    icon: UsersIcon,
    image: "/images/programs/organizational-development.jpg",
    imageAlt: "Community training and leadership workshop session in Zanzibar",
  },
] as const;

export const aboutCommitment = [
  "Our work is guided by the understanding that environmental sustainability and human well-being must advance together.",
  "Through our five interconnected thematic areas, we seek to contribute to healthier ecosystems, more resilient communities, sustainable livelihoods and inclusive development.",
  "While our roots and initial geographical focus are in Zanzibar, our vision extends beyond the islands. We aspire to expand our work across mainland Tanzania and internationally, sharing knowledge, strengthening partnerships and contributing to broader conservation and sustainable development efforts.",
  "We envision a future where nature is protected, local heritage is respected, communities are empowered and young people are actively shaping the sustainability of the resources upon which we all depend.",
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
    desc: "Our people-centred philosophy, five thematic areas, six objectives, and core values.",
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
