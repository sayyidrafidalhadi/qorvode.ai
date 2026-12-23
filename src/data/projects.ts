export interface Project {
  id: number;
  title: string;
  description: string;
  status: string;
  statusType: string;
  tags: string[];
  url: string;
  image?: string;
  wide?: boolean;
}

export interface CuratedBlock {
  eyebrow: string;
  title: string;
  paragraphs: string[];
}

export interface CaseStudy {
  id: number;
  brand: string;
  problem: string;
  approach: string;
  result: string;
  metric: string;
  timeline: string;
  tags: string[];
  status: string;
  curated?: CuratedBlock;
}

export const projects: Project[] = [
  {
    id: 5,
    title: "Venture Shore",
    description: "Company website for Venture Shore LLC, a Wyoming parent company offering website creation and digital marketing and building its own e-commerce brands.",
    status: "Live",
    statusType: "success",
    tags: ["Corporate Website", "UI/UX", "Responsive"],
    url: "https://venture-shore.com/",
    image: "/ventureshore.png",
    wide: true
  },
  {
    id: 0,
    title: "Al Reem Restaurants",
    description: "A premium restaurant website with a modern design, smooth animations, and a refined dark blue and gold aesthetic, Featuring a custom web loading animation and custom hero section with custom handmade components, and a custom menu section with a custom filter and a custom menu item component.",
    status: "Live",
    statusType: "success",
    tags: ["React", "Custom Components", "UI/UX", "Tailwind CSS"],
    url: "https://alreemmandi.com/",
    image: "/alreem.png",
    wide: true
  },
  {
    id: 1,
    title: "Elvora Creative",
    description: "A premium digital design portfolio with luxury-inspired UI, smooth animations, and a refined dark aesthetic. Features immersive 3D interactive layout.",
    status: "Live",
    statusType: "success",
    tags: ["React", "3D", "Premium Design", "UI/UX"],
    url: "https://elvoracreative.vercel.app/",
    image: "/elvora.png",
    wide: true
  },
  {
    id: 3,
    title: "Meliqo",
    description: "A high-fidelity audio streaming platform with an AMOLED monochrome design, lossless quality, and a privacy-first approach.",
    status: "Coming Soon",
    statusType: "default",
    tags: ["React", "Audio", "Streaming", "Tailwind CSS"],
    url: "https://meliqo.qorvode.co.in/",
    image: "/meliqo.png",
    wide: true
  },
  {
    id: 4,
    title: "MissionForge",
    description: "Interactive 3D Space Mission Design & Physics Simulation Platform with immersive UI, smooth animations, and a refined dark aesthetic.",
    status: "live",
    statusType: "success",
    tags: ["React", "3D", "Physics Simulation", "UI/UX", "Space Exploration"],
    url: "https://missionforge.qorvode.co.in/",
    image: "/missionforge.png",
    wide: true
  }
];

export const caseStudies: CaseStudy[] = [
  {
    id: 5,
    brand: "Venture Shore",
    problem: "A parent company needed one clear home for its services, its own e-commerce brands and its company details",
    approach: "Single-page black and white design with a soft mesh background, scroll reveals, company details, FAQ and contact",
    result: "A live company website that presents the business clearly to suppliers, partners and customers",
    metric: "Wyoming LLC · United States",
    timeline: "Live · 2026",
    tags: ["Corporate Website", "UI/UX", "Responsive"],
    status: "Live"
  },
  {
    id: 0,
    brand: "Al Reem Restaurants",
    problem: "Premium restaurant website with modern design, smooth animations, and refined dark blue and gold aesthetic",
    approach: "Custom web loading animation, custom hero section with handmade components, and custom menu section with filter and menu item component",
    result: "Luxury-inspired restaurant website with immersive user experience",
    metric: "100+ daily visitors",
    timeline: "Delivered in 4 weeks",
    tags: ["React", "Custom Components", "UI/UX", "Tailwind CSS"],
    status: "Live",
    curated: {
      eyebrow: "Curated experience",
      title: "The Al Reem Restaurants Case Study.",
      paragraphs: [
        "Al Reem Restaurants needed a website that reflected their premium positioning and unique dining experience.",
        "Our solution featured a modern design with smooth animations and a refined dark blue and gold aesthetic.",
        "The custom web loading animation and handmade components created an immersive user experience."
      ]
    }
  },
  {
    id: 1,
    brand: "Elvora Creative",
    problem: "Digital design studio needing immersive portfolio with luxury aesthetic and 3D interactions",
    approach: "Premium dark-themed UI with smooth animations and 3D interactive layout",
    result: "Luxury-inspired design portfolio showcasing creative excellence",
    metric: "100+ design inquiries/month",
    timeline: "Delivered in 3 weeks",
    tags: ["React", "3D", "Premium Design", "UI/UX"],
    status: "Live",
    curated: {
      eyebrow: "Studio standard",
      title: "The Elvora Design Standard.",
      paragraphs: [
        "Elvora is a modern graphic design studio crafting distinctive brand identities that leave lasting impressions — logos, packaging, and visual systems built from the idea up, never pulled from a template.",
        "Every project moves through a transparent, collaborative process: strategy, exploration, refinement, and delivery. You stay informed at each step, and nothing ships until the craft holds up.",
        "From brand identity and packaging to promotional posters and complete social presences, each piece is designed to feel unmistakably yours — and to stay consistent across every surface it touches."
      ]
    }
  },
  {
    id: 3,
    brand: "Meliqo",
    problem: "No dedicated lossless audio streaming platform with a privacy-first approach",
    approach: "AMOLED monochrome landing page with immersive UI, OGL/Three.js visuals, and modern React architecture",
    result: "Premium brand presence with waitlist capture and high-conversion landing experience",
    metric: "Launching soon — waitlist active",
    timeline: "Delivered in 2 weeks",
    tags: ["React", "Audio", "Streaming"],
    status: "Coming Soon",
    curated: {
      eyebrow: "Curated experience",
      title: "The Meliqo Audio Standard.",
      paragraphs: [
        "Every track on Meliqo passes through a two-stage filter: curation review and audio engineering. If it compromises the listening experience, it does not belong here.",
        "Curated collections, ambient recordings, and high-fidelity streams — all vetted through a lens that honours the craft of recording without sacrificing modern production values.",
        "Our panel is made of people who listen critically every day, master audio for a living, and believe your playlist should feel like an extension of your taste — not an algorithmic guess."
      ]
    }
  },
  {
    id: 4,
    brand: "MissionForge",
    problem: "No interactive 3D space mission design and physics simulation platform with immersive UI",
    approach: "Custom 3D interactive platform with immersive UI, smooth animations, and refined dark aesthetic",
    result: "Engaging platform for space enthusiasts to design and simulate space missions",
    metric: "Made For 2026 NASA Space Apps Challenge",
    timeline: "Delivered in 2 Days",
    tags: ["React", "3D", "Physics Simulation", "UI/UX", "Space Exploration"],
    status: "Live",
    curated: {
      eyebrow: "Curated experience",
      title: "The MissionForge Space Standard.",
      paragraphs: [
        "MissionForge is an interactive 3D space mission design and physics simulation platform that allows users to design and simulate space missions with immersive UI and smooth animations.",
        "The platform features a refined dark aesthetic and custom 3D interactive components that provide an engaging user experience.",
        "MissionForge was made for the 2026 NASA Space Apps Challenge and delivered in just 2 days."
      ]
    }
  }
];
