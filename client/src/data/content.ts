export type NavLink = {
  id: string;
  label: string;
  to: string;
};

export const navLinks: NavLink[] = [
  { id: "home", label: "Home", to: "/" },
  { id: "team", label: "Our Team", to: "/team" },
  { id: "innovation", label: "2026 Innovation", to: "/innovation" },
  { id: "robot", label: "Our Robot", to: "/robot" },
  { id: "past-seasons", label: "Our History", to: "/past-seasons" },
  { id: "sponsors", label: "Our Sponsors", to: "/sponsors" },
  { id: "about", label: "About St Patrick's", to: "/about" },
  { id: "contact", label: "Contact Us", to: "/contact" }
];

export type HeroContent = {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  primaryCta: {
    label: string;
    to: string;
  };
  secondaryCta: {
    label: string;
    to: string;
  };
  media: {
    src: string;
    alt: string;
  };
};

export const heroContent: HeroContent = {
  eyebrow: "St Patrick's College Mackay",
  title: "FIRST LEGO League",
  highlight: "SPCM Mirage",
  description:
    "Championing innovative STEM solutions, community engagement, and Indigenous knowledge to build a brighter future for robotics in Central Queensland.",
  primaryCta: {
    label: "Meet the Team",
    to: "/team"
  },
  secondaryCta: {
    label: "Contact Us",
    to: "/contact"
  },
  media: {
    src: "/assets/hero-team.jpg",
    alt: "SPCM Mirage at competition"
  }
};

export type TeamMember = {
  name: string;
  role: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
};

export const teamMembers: TeamMember[] = [
  {
    name: "Mrs Tudehope",
    role: "Head Coach",
    description:
      "Manages and instructs robotics at St Patricks and organises events for the club.",
    image: {
      src: "/assets/team-mrstudehope.jpg",
      alt: "Mrs Tudehope coaching the team"
    }
  },
  {
    name: "Mrs Moy",
    role: "Support Coach",
    description:
      "Brings good vibes and overwhelming support to the team during practices and competitions.",
    image: {
      src: "/assets/team-mrsmoy.jpg",
      alt: "Mrs Moy supporting the team"
    }
  },
  
  {
    name: "Maddox T",
    role: "Lead Programmer & Builder",
    description:
      "Codes and constructs the robot so every mission run delivers high performance and reliability.",
    image: {
      src: "/assets/maddoxyr10img.png",
      alt: "Maddox T working on the robot"
    }
  },
  {
    name: "Zachary L",
    role: "Team Manager",
    description:
      "Oversees coordination, time management, and match strategy to keep the team operating smoothly.",
    image: {
      src: "/assets/zachyr10img.png",
      alt: "Zachary L presenting project notes"
    }
  },
  {
    name: "Logan S",
    role: "Lead Innovator",
    description:
      "Drives the creative process, developing new solutions for team projects and presentations.",
    image: {
      src: "/assets/loganyr10img.png",
      alt: "Logan S showcasing a prototype"
    }
  },
  {
    name: "Elessa S",
    role: "Innovation Specialist",
    description:
      "Provides research and design expertise that refines the team's presentations and supporting materials.",
    image: {
      src: "/assets/elessayr10img.png",
      alt: "Elessa S preparing presentation boards"
    }
  },
  {
    name: "Jayden S",
    role: "Innovator",
    description:
      "Contributes fresh ideas and creative problem-solving to the team's innovation project.",
    image: {
      src: "/assets/team-jayden.jpg",
      alt: "Jayden S working on the innovation project"
    }
  },
  {
    name: "Kyan W",
    role: "Course Planner & Builder",
    description:
      "Focuses on navigation and obstacle challenges, ensuring the robot handles every course with precision.",
    image: {
      src: "/assets/kyanyr10img.png",
      alt: "Kyan W aligning course elements"
    }
  },
  {
    name: "Elijah J",
    role: "Team Support",
    description:
      "Provides essential assistance and motivation that keeps the team energised throughout competition days.",
    image: {
      src: "/assets/eliyr10img.png",
      alt: "Elijah J supporting team prep"
    }
  }
];

export type Sponsor = {
  name: string;
  tier: string;
  description: string;
  website?: string;
  logo?: {
    src: string;
    alt: string;
  };
};

export const sponsors: Sponsor[] = [
  {
    name: "RAM Engineering Solutions",
    tier: "STEM Sponsor",
    description:
      "Provides access to real world industry experience and funding for STEM at St Patricks.",
    website: "https://au.linkedin.com/company/ram-engineering-solutions",
    logo: {
      src: "/assets/sponsor-ram.jpg",
      alt: "RAM Engineering Solutions logo"
    }
  },
  {
    name: "Forge Engineering",
    tier: "Industry Sponsor",
    description:
      "Supports Robotics at St Patrick's with funding and knowledge to help us travel and share our story.",
    website: "https://forgeengineering.com.au/",
    logo: {
      src: "/assets/sponsor-forge.png",
      alt: "Forge Engineering logo"
    }
  },
  {
    name: "Rotary North Mackay",
    tier: "Community Sponsor",
    description:
      "Offers funding to St Patrick' STEM initiatives and community engagement.",
    website: "https://rotarymackay.org.au/index.php/mackay-region/",
    logo: {
      src: "/assets/sponsor-rotary.jpg",
      alt: "Rotary North Mackay logo"
    }
  },
  {
    name: "Dalrymple Bay Coal Terminal",
    tier: "STEM Futures Sponsor",
    description:
      "Invests in regional STEM pathways, helping our team travel, compete, and present our innovation project to new audiences.",
    website: "https://www.dbct.com.au/",
    logo: {
      src: "/assets/sponsor-dalybay.png",
      alt: "Dalrymple Bay Coal Terminal logo"
    }
  }
];

export type InnovationProject = {
  title: string;
  summary: string;
  video: {
    heading: string;
    embedUrl: string;
  };
  story: Array<{
    heading: string;
    paragraphs: string[];
  }>;
  awareness: {
    heading: string;
    points: string[];
    source: string;
  };
  callout: string;
};

export const innovationProject: InnovationProject = {
  title: "2026 Innovation Project",
  summary:
    "Shining a light on how artificial light pollution disrupts bats and other nocturnal wildlife, and what that means for forest regeneration.",
  video: {
    heading: "Our PSA",
    embedUrl: "https://www.youtube.com/embed/P7LzMHbe3kU"
  },
  story: [
    {
      heading: "Why we made a video",
      paragraphs: [
        "Early in the year, our team decided to use a video to present our issue because we believed it would be more engaging and effective than simply explaining the information. Our topic focused on bats, artificial light, and how this can affect forest regeneration, so a film allowed us to visually show the connection between the issue and its environmental impacts.",
        "We wanted the audience to understand the issue while also keeping them interested, which led us to develop the idea as a PSA-style video. Once the team agreed that this format best suited our message, we made the concept official and began planning the production."
      ]
    },
    {
      heading: "Planning our direction",
      paragraphs: [
        "When the idea of creating an advertisement-style PSA was confirmed, we were eager to take the lead because we already had some experience from media class. We had a good understanding of how important it was to have a clear direction before starting the actual production.",
        "As a team, we discussed different approaches to the PSA and considered which style would have the biggest impact on our target audience. We didn't want the video to feel like we were just listing facts or giving a presentation. Instead, we wanted it to feel more like an actual advertisement, using a combination of visuals, dialogue, camera work, and editing to make the message more interesting and memorable.",
        "Having a clear direction early on made the production process more organised, because everyone had a better understanding of what we were trying to create and what role each part of the PSA played."
      ]
    }
  ],
  awareness: {
    heading: "Why it matters",
    points: [
      "A growing number of mammals are switching to a nocturnal cycle and sleeping during the day.",
      "These new habits cause problems finding food and shelter, with knock-on effects for other species.",
      "A shift in nocturnal animal populations can affect how an area regrows after disturbance, through changes to seed dispersal, pollination, herbivory, predator-prey balance, and soil health.",
      "Anthropogenic light pollution is a global issue, increasing by around 6% each year. Bats, and the prey they rely on, are strongly influenced by artificial lighting."
    ],
    source: "Lacoeuilhe A, 2014"
  },
  callout: "Explore the research, planning, and past projects behind SPCM Mirage."
};

export type PastSeason = {
  year: string;
  title: string;
  theme: string;
  summary: string;
  link?: {
    label: string;
    to: string;
  };
  gallery?: Array<{
    src: string;
    alt: string;
  }>;
};

export const pastSeasons: PastSeason[] = [
  {
    year: "2024",
    title: "2024 Submerged",
    theme: "Rubbish Collection",
    summary:
      "Our founding season, competing in the FIRST LEGO League Submerged challenge. The team researched rubbish collection and its impact on waterways, building the foundations of teamwork and research that SPCM Mirage still relies on today."
  },
  {
    year: "2025",
    title: "2025 Indigenous Mining",
    theme: "Indigenous Australian Mining Knowledge",
    summary:
      "Fusing Indigenous Australian mining knowledge with modern design thinking to inspire sustainable resource education, including a concept exhibit for Mackay Artspace and a digital Mackay Mining Museum.",
    link: {
      label: "Explore the full project",
      to: "/indigenous-mining"
    },
    gallery: [
      { src: "/assets/innovation-1.jpg", alt: "Team competing at the 2025 regional robotics competition in Mackay" },
      { src: "/assets/innovation-2.jpg", alt: "Team photo at the 2025 regional robotics competition in Mackay" }
    ]
  },
  {
    year: "Beyond FLL",
    title: "Other STEM Projects",
    theme: "Hydraulics and STEM Challenges",
    summary:
      "Whilst working hard on First Lego League, members were also involved in other STEM projects like the Hydraulics program hosted at Whitsunday Anglican School.",
    gallery: [
      { src: "/assets/history-hydraulics.jpg", alt: "Three team members building a hydraulic arm at the Hydraulics program" },
      { src: "/assets/history-stem-1.jpg", alt: "Team member holding trophies from the Whitsunday STEM Challenge" },
      { src: "/assets/history-stem-2.jpg", alt: "Team member with a trophy and the Spirit Award from the Mackay Junior Robotics Competition" },
      { src: "/assets/history-stem-3.jpg", alt: "Team member with a medal and the Spirit Award trophy" }
    ]
  }
];

export type RobotOverview = {
  title: string;
  summary: string;
  sections: Array<{
    heading: string;
    body: string;
  }>;
};

export const robotOverview: RobotOverview = {
  title: "How our robot stays on course",
  summary:
    "Our robot combines several sensors with a smart control system so it can drive accurately and consistently, run after run.",
  sections: [
    {
      heading: "What it senses",
      body: "Our robot reads from two colour sensors, a built-in gyroscope and accelerometer, and encoders on both driving motors. Together these tell the robot how far it has travelled, which way it is facing, and how fast it is moving."
    },
    {
      heading: "Cleaning up the data",
      body: "Raw sensor readings are noisy, so we filter out background noise and combine readings from different sensors, trusting each one more or less depending on how reliable it's been recently. This gives a much cleaner picture of where the robot actually is."
    },
    {
      heading: "Planning the next move",
      body: "Using that clean picture, the robot predicts where it will be a fraction of a second from now, compares that to where it needs to be, and calculates the smallest possible adjustment to its motors to correct course. This keeps movement smooth instead of jerky, while still correcting mistakes quickly."
    }
  ]
};

export type MiningInsight = {
  id: string;
  heading: string;
  body: string;
  detail: string;
  image?: {
    src: string;
    alt: string;
  };
};

export const miningInsights: MiningInsight[] = [
  {
    id: "deep-time-knowledge",
    heading: "Deep time knowledge",
    body: "Indigenous Australian mining stretches back tens of millennia, guided by intimate knowledge of Country and its resources.",
    detail:
      "Indigenous Australian mining stretches back tens of thousands of years, guided by limited and folk knowledge on country and its resources. Archaeological evidence from across Australia reveals that there many carefully managed quarries, ochre pits and stone extraction sites dating back more than 30,000 - 40,000 years being among the oldest mining activities anywhere on Earth building the foundations for current mining techniques. Through oral tradition, story, songlines and ceremonial teaching, knowledge holders passed down many, many generations to now current mining techniques. Our Innovation solution was to create awareness, for mining, Australians and Internationals."
    // image: { src: "/assets/mining-deep-time.jpg", alt: "Ancient mining site" }
  },
  {
    id: "purpose-over-profit",
    heading: "Purpose over profit",
    body: "Materials were extracted for cultural purpose, ceremony, and trade, not mass production ensuring balance with the environment.",
    detail:
      "For Indigenous Australians, mining was never about maximising output or exploiting the land for material gain. Materials were extracted for cultural purpose, ceremony, exchange and community use, always with a strong ethic for cultural purpose, ceremony and a strong ethic of balance and sustainability. Elders ensured that people were respecting and not overworking the mines and making sure that the land was respected the way it should while maintaining strong cultural heritage."
    // image: { src: "/assets/mining-purpose.jpg", alt: "Ceremonial ochre use" }
  },
  {
    id: "resource-networks",
    heading: "Resource networks",
    body: "Ochre, flint, stone, and clay travelled across vast trade routes, supporting art, tools, ceremony, and knowledge-sharing.",
    detail:
      "Ochre, flint, stone and clay formed the backbone of sophisticated trade and knowledge networks that stretched across the continent. High-quality materials extracted in one region could travel hundreds or even thousands of kilometres through established trading corridors, with goods exchanged between Nations as part of Diplomacy, kinship relationships and ceremonial obligations. Red ochre from Wilgie Mia, for example, has been found far into the Central Desert, while stone axes from northern Queensland were traded deep into the Gulf and western regions. These resource flows were accompanied by the movement of stories, law, artistry and technology, reinforcing social cohesion and cultural continuity. Mining products were therefore not isolated materials; they were vehicles of connection, identity and shared cultural knowledge.",
      image: { src: "/assets/resource-networks.png", alt: "Ancient trade routes" }
  },
  {
    id: "wilgie-mia-leadership",
    heading: "Wilgie Mia leadership",
    body: "Sites like Western Australia's Wilgie Mia reveal advanced geology, resource management, and cultural stewardship that predate modern mining.",
    detail:
      "Sites such as Wilgie Mia in Western Australia, is often seen as the world’s oldest known ochre mine which demonstrates the remarkable sophistication of Indigenous Mining long before the arrival of industrial grade equipment and techniques. At Wilgie Mia, miners created deep underground chambers, ventilation routes and carefully stabilised extraction zones using only stone tools and cultural engineering knowledge. Due to how unadvanced the technology and resources were, there were no workplace health and safety protocols, majors rules or restrictions to people who could mine in the area. This did not mean that there were not complex geological resource management protocols with cultural authority and environmental stewardship that can teach modern mining to be more cautious and respectful for the environment.",
    image: { src: "/assets/mining-large.jpg", alt: "Wilgie Mia ochre mine" }
  }
];

export type AboutSection = {
  title: string;
  paragraphs: string[];
  stats: Array<{
    label: string;
    value: string;
  }>;
  image: {
    src: string;
    alt: string;
  };
};

export const aboutSection: AboutSection = {
  title: "About St Patrick's College Mackay",
  paragraphs: [
    "St Patrick's College Mackay is a Catholic co-educational secondary school rooted in academic excellence, innovation, and community service.",
    "Students thrive in purpose-built STEM spaces, including a robotics and technologies hub that connects classrooms with industry expertise.",
    "The robotics program empowers builders, coders, and innovators to tackle real-world problems through teamwork and competition."
  ],
  stats: [
    { label: "Robotics Subject", value: "60+ students" },
    { label: "Industry Sponsors", value: "5 partners" },
    { label: "Competitions", value: "2+ annually" }
  ],
  image: {
    src: "/assets/stp-campus.jpg",
    alt: "St Patrick's College Mackay campus exterior"
  }
};

export type ContactInfo = {
  title: string;
  description: string;
  email: string;
  phone: string;
  address: string;
  socials: Array<{
    label: string;
    href: string;
  }>;
};

export const contactInfo: ContactInfo = {
  title: "Contact SPCM Mirage",
  description:
    "We welcome collaboration, mentoring, and speaking opportunities. Reach out and let's build something extraordinary together.",
  email: "spcmmirage@gmail.com",
  phone: "(07) 4994 8700",
  address: "St Patrick's College Mackay, 2 Gregory Street, Mackay QLD 4740",
  socials: [
    {
      label: "Instagram @spcmmirage",
      href: "https://www.instagram.com/spcmmirage/"
    },
    {
      label: "St Patrick's College Mackay",
      href: "https://www.stpats.qld.edu.au/"
    },
    {
      label: "FIRST LEGO League Australia",
      href: "https://firstaustralia.org/programs/first-lego-league/"
    }
  ]
};
