import {
  Code,
  Cloud,
  Layers,
  Rocket,
  Search,
  PenTool,
  ShieldCheck,
  Boxes,
  Zap,
  Users,
  GitBranch,
  type LucideIcon,
} from "lucide-react";

/* -------------------------------------------------------------------- */
/*  Corporate photography (Unsplash, license-free)                     */
/* -------------------------------------------------------------------- */
export const photo = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const photos = {
  founder: "1560250097-0b93528c311a",
  manPortrait: "1472099645785-5658abf4ff4e",
  manPortrait2: "1500648767791-00dcc994a43e",
  womanPortrait: "1494790108377-be9c29b29330",
  womanPortrait2: "1438761681033-6461ffad8d80",
  womanPro: "1573497019940-1c28c88b4f3e",
  manPro2: "1507591064344-4c6ce005b128",
  manPro3: "1519085360753-af0119f7cbe7",
  teamOffice: "1556761175-5973dc0f32e7",
  teamCollab: "1522071820081-009f0129c71c",
  officeModern: "1497366216548-37526070297c",
  devCollab: "1531482615713-2afd69097998",
  codeScreen: "1498050108023-c5249f4df085",
  devTeam: "1551434678-e076c223a692",
  officeBuilding: "1486406146926-c627a92ad1ab",
  analyticsDashboard: "1460925895917-afdab827c52f",
};

/* -------------------------------------------------------------------- */
/*  Where we’ve served                                                  */
/* -------------------------------------------------------------------- */
export const servedLocations: {
  city: string;
  country: string;
  lat: number;
  lng: number;
}[] = [
  { city: "Bengaluru", country: "India", lat: 12.9716, lng: 77.5946 },
  { city: "San Francisco", country: "USA", lat: 37.7749, lng: -122.4194 },
  { city: "New York", country: "USA", lat: 40.7128, lng: -74.006 },
  { city: "London", country: "UK", lat: 51.5072, lng: -0.1276 },
  { city: "Singapore", country: "Singapore", lat: 1.3521, lng: 103.8198 },
  { city: "Toronto", country: "Canada", lat: 43.6532, lng: -79.3832 },
  { city: "Berlin", country: "Germany", lat: 52.52, lng: 13.405 },
  { city: "Sydney", country: "Australia", lat: -33.8688, lng: 151.2093 },
  { city: "Dubai", country: "UAE", lat: 25.2048, lng: 55.2708 },
];

/* -------------------------------------------------------------------- */
/*  Navigation                                                          */
/* -------------------------------------------------------------------- */
export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

/* -------------------------------------------------------------------- */
/*  Pillars — why SÔRS CO                                               */
/* -------------------------------------------------------------------- */
export const pillars: { title: string; description: string; icon: LucideIcon }[] =
  [
    {
      title: "Senior by Default",
      description:
        "You work with senior engineers and designers — not juniors learning on your budget.",
      icon: Users,
    },
    {
      title: "Ship Every Week",
      description:
        "Weekly releases and live demos. You see real progress every sprint, never just at the end.",
      icon: Zap,
    },
    {
      title: "Built to Scale",
      description:
        "Clean architecture, tests and CI/CD so your product grows without grinding to a halt.",
      icon: Layers,
    },
    {
      title: "No Black Boxes",
      description:
        "You own the code, the repo and the roadmap. Full transparency from kickoff to handover.",
      icon: GitBranch,
    },
  ];

/* -------------------------------------------------------------------- */
/*  Services                                                            */
/* -------------------------------------------------------------------- */
export type Service = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  outcomes: string[];
  deliverables: string[];
  process: { title: string; detail: string }[];
};

export const services: Service[] = [
  {
    slug: "web-app-development",
    title: "Web & App Development",
    tagline: "Production-grade web and mobile apps.",
    description:
      "We design and build fast, reliable web platforms and mobile apps — from pixel-perfect front ends to robust APIs and databases. Modern stacks, tested code, shipped on time.",
    icon: Code,
    outcomes: [
      "A polished, responsive product your users love",
      "A clean, documented codebase your team can own",
      "Automated tests and CI/CD from day one",
    ],
    deliverables: [
      "UI/UX design & interactive prototypes",
      "Web app (React / Next.js) or mobile app (React Native)",
      "REST / GraphQL APIs & database design",
      "Test suite, CI/CD pipeline & documentation",
    ],
    process: [
      {
        title: "Scope",
        detail:
          "We map features, user flows and success metrics into a clear, prioritised backlog.",
      },
      {
        title: "Build",
        detail:
          "Two-week sprints with live demos. You see and steer the product as it takes shape.",
      },
      {
        title: "Launch",
        detail:
          "We deploy, monitor and harden the release — then support you as users arrive.",
      },
    ],
  },
  {
    slug: "mvp-engineering",
    title: "MVP & Product Engineering",
    tagline: "From idea to launch in weeks, not quarters.",
    description:
      "Have an idea but no time to waste? We turn concepts into shippable MVPs fast — validating with real users while keeping the foundations solid enough to scale into v1 and beyond.",
    icon: Rocket,
    outcomes: [
      "A working product in users’ hands in weeks",
      "Validated learning before you over-invest",
      "Architecture that scales into a full product",
    ],
    deliverables: [
      "Product scoping & lean roadmap",
      "Clickable prototype",
      "Shippable MVP on a scalable stack",
      "Analytics & feedback instrumentation",
    ],
    process: [
      {
        title: "Define",
        detail:
          "We cut scope to the riskiest assumption and the smallest thing worth shipping.",
      },
      {
        title: "Sprint",
        detail:
          "A focused build cycle gets a real, usable product live as fast as responsibly possible.",
      },
      {
        title: "Learn",
        detail:
          "We instrument the MVP so every release teaches you what to build next.",
      },
    ],
  },
  {
    slug: "cloud-devops-ai",
    title: "Cloud, DevOps & AI",
    tagline: "Scalable infrastructure that stays up.",
    description:
      "We architect and automate the infrastructure behind your product — cloud, CI/CD, observability and AI integrations — so it scales smoothly, costs less and stays reliable under load.",
    icon: Cloud,
    outcomes: [
      "Infrastructure that scales with demand, not surprises",
      "Lower cloud spend and faster deploys",
      "Practical AI features that ship, not science projects",
    ],
    deliverables: [
      "Cloud architecture (AWS / GCP / Azure)",
      "CI/CD pipelines & infrastructure-as-code",
      "Monitoring, logging & alerting",
      "LLM / AI feature integration",
    ],
    process: [
      {
        title: "Assess",
        detail:
          "We audit your current setup for bottlenecks, risk and runaway cost.",
      },
      {
        title: "Automate",
        detail:
          "We codify infrastructure and pipelines so deploys are boring and repeatable.",
      },
      {
        title: "Optimise",
        detail:
          "We tune for performance and cost, and add observability so you see problems early.",
      },
    ],
  },
];

/* -------------------------------------------------------------------- */
/*  Framework (6-step delivery process)                                 */
/* -------------------------------------------------------------------- */
export const framework: { step: string; title: string; description: string; icon: LucideIcon }[] =
  [
    {
      step: "01",
      title: "Discovery",
      description:
        "We dig into your goals, users and constraints to scope the right thing to build.",
      icon: Search,
    },
    {
      step: "02",
      title: "Design",
      description:
        "UX flows, UI design and interactive prototypes you can click before a line of code.",
      icon: PenTool,
    },
    {
      step: "03",
      title: "Architecture",
      description:
        "We choose the stack and design a system built to scale and stay maintainable.",
      icon: Boxes,
    },
    {
      step: "04",
      title: "Development",
      description:
        "Agile sprints with weekly demos. Clean, reviewed, tested code that ships continuously.",
      icon: Code,
    },
    {
      step: "05",
      title: "QA & Testing",
      description:
        "Automated and manual testing across devices so releases are stable and predictable.",
      icon: ShieldCheck,
    },
    {
      step: "06",
      title: "Launch & Scale",
      description:
        "We deploy, monitor and iterate — keeping your product fast and reliable as it grows.",
      icon: Rocket,
    },
  ];

/* -------------------------------------------------------------------- */
/*  Approach phases                                                     */
/* -------------------------------------------------------------------- */
export const approach = [
  {
    phase: "Phase 01",
    title: "Understand what you’re building",
    description:
      "Before we write code, we get sharp on the problem, the users and what success actually looks like.",
    points: [
      "Product & technical discovery workshops",
      "User flows & prioritised backlog",
      "Tech stack & architecture decisions",
    ],
    icon: Search,
  },
  {
    phase: "Phase 02",
    title: "Design and build in the open",
    description:
      "We design, prototype and ship in two-week sprints with live demos — so you steer the product as it’s built.",
    points: [
      "Interactive prototypes & UI design",
      "Sprint-based development with weekly demos",
      "Code reviews, tests & CI/CD",
    ],
    icon: PenTool,
  },
  {
    phase: "Phase 03",
    title: "Launch, measure and scale",
    description:
      "We deploy with confidence, instrument what matters, and stay on to harden and grow the product.",
    points: [
      "Production deployment & monitoring",
      "Analytics & performance tuning",
      "Ongoing support & feature delivery",
    ],
    icon: Rocket,
  },
];

/* -------------------------------------------------------------------- */
/*  Stats                                                               */
/* -------------------------------------------------------------------- */
export const stats = [
  { value: "200+", label: "Products shipped" },
  { value: "40+", label: "Engineers & designers" },
  { value: "9 yrs", label: "Building software" },
  { value: "98%", label: "Client retention" },
];

/* -------------------------------------------------------------------- */
/*  Case studies                                                        */
/* -------------------------------------------------------------------- */
export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  challenge: string;
  approach: string;
  results: { value: string; label: string }[];
  accent: string;
  stack: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "lumen",
    client: "Lumen",
    title: "Shipping a fintech mobile app in 14 weeks",
    category: "Web & App Development",
    year: "2025",
    summary:
      "We took a fintech startup from Figma files to a live, App-Store-ready product in just over three months.",
    challenge:
      "Lumen had a bold vision and a tight runway. They needed a secure, polished mobile banking experience built fast — without cutting the corners that matter in fintech.",
    approach:
      "We ran weekly release cycles, built a React Native app on a typed, tested backend, and wired in KYC, payments and observability from the start. Security reviews were baked into every sprint, not bolted on at the end.",
    results: [
      { value: "14 wks", label: "Idea to launch" },
      { value: "4.8★", label: "App store rating" },
      { value: "60k", label: "Downloads in 90 days" },
    ],
    accent: "#dd2f04",
    stack: ["React Native", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    slug: "cloudwatch",
    client: "Cloudwatch",
    title: "Re-architecting a platform to handle 10× scale",
    category: "Cloud, DevOps & AI",
    year: "2024",
    summary:
      "A fast-growing SaaS was buckling under load. We rebuilt the infrastructure to scale smoothly and cost less.",
    challenge:
      "Cloudwatch’s traffic was growing faster than its monolith could handle. Deploys were risky, incidents were frequent, and the cloud bill was climbing faster than revenue.",
    approach:
      "We decomposed the bottlenecks into services, codified infrastructure with Terraform, built proper CI/CD, and added full observability. Deploys went from a weekly event to a daily non-event.",
    results: [
      { value: "10×", label: "Traffic handled" },
      { value: "−40%", label: "Infra cost" },
      { value: "99.99%", label: "Uptime" },
    ],
    accent: "#2c7add",
    stack: ["Kubernetes", "Terraform", "Go", "GCP"],
  },
  {
    slug: "meridian",
    client: "Meridian",
    title: "An AI-powered analytics dashboard from scratch",
    category: "MVP & Product Engineering",
    year: "2025",
    summary:
      "We built and launched an AI analytics MVP that turned raw data into plain-language insight.",
    challenge:
      "Meridian wanted to validate an AI analytics product but had no engineering team. They needed a real, demoable MVP to put in front of design partners — fast.",
    approach:
      "We scoped to the core insight loop, built a Next.js dashboard with an LLM layer over their data, and shipped a working MVP in six weeks. Analytics let them see exactly where users found value.",
    results: [
      { value: "6 wks", label: "To live MVP" },
      { value: "+38%", label: "Activation rate" },
      { value: "5", label: "Design-partner pilots" },
    ],
    accent: "#9c4add",
    stack: ["Next.js", "Python", "OpenAI", "Vercel"],
  },
];

/* -------------------------------------------------------------------- */
/*  Testimonials                                                        */
/* -------------------------------------------------------------------- */
export const testimonials = [
  {
    quote:
      "SÔRS CO felt like our own engineering team, just faster. They shipped a production fintech app in 14 weeks and the code was cleaner than anything we’d built in-house.",
    name: "Amara Okafor",
    role: "CEO, Lumen",
    avatar: photo(photos.womanPortrait, 160),
  },
  {
    quote:
      "They rebuilt our infrastructure without ever stopping the business. Deploys are boring now — which is exactly what you want.",
    name: "Daniel Reyes",
    role: "CTO, Cloudwatch",
    avatar: photo(photos.manPortrait, 160),
  },
  {
    quote:
      "We had an idea and no engineers. Six weeks later we had a live AI product in front of customers. Remarkable.",
    name: "Sophie Lindqvist",
    role: "Founder, Meridian",
    avatar: photo(photos.womanPortrait2, 160),
  },
  {
    quote:
      "Senior people, weekly demos, no surprises. The most reliable dev partner we’ve worked with.",
    name: "Marcus Bell",
    role: "VP Product, Northwind",
    avatar: photo(photos.manPortrait2, 160),
  },
];

export const logos = [
  "Lumen",
  "Cloudwatch",
  "Meridian",
  "Northwind",
  "Arcadia",
  "Vantage",
  "Helios",
];

/* -------------------------------------------------------------------- */
/*  FAQ                                                                 */
/* -------------------------------------------------------------------- */
export const faqs = [
  {
    q: "What kind of projects do you take on?",
    a: "Web apps, mobile apps, MVPs, and cloud/DevOps work — from greenfield builds to rescuing and scaling an existing codebase. If it’s software that needs to ship and scale, it’s in our wheelhouse.",
  },
  {
    q: "How long does a typical project take?",
    a: "An MVP usually ships in 6–12 weeks. A full product build runs 3–6 months. We work in two-week sprints with a live demo at the end of each, so you’re never waiting months to see progress.",
  },
  {
    q: "What’s your tech stack?",
    a: "We default to TypeScript, React / Next.js and React Native on the front end, Node.js / Python on the back end, and AWS / GCP for infrastructure — but we choose the right tools for your product, not our comfort zone.",
  },
  {
    q: "Do we own the code?",
    a: "Completely. You own the repository, the IP and the roadmap from day one. We build in your accounts where possible and hand over clean, documented code — no lock-in.",
  },
  {
    q: "How do you charge?",
    a: "Most engagements are fixed-scope sprints or a monthly dedicated-team retainer. We agree scope and pricing up front, and you can scale the team up or down as the project evolves.",
  },
];

/* -------------------------------------------------------------------- */
/*  Insights / blog                                                     */
/* -------------------------------------------------------------------- */
export type Insight = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: string;
  author: string;
  content: { heading?: string; body: string }[];
};

export const insights: Insight[] = [
  {
    slug: "ship-software-in-weeks",
    title: "How we ship production software in weeks, not months",
    excerpt:
      "Speed and quality aren’t opposites. Here’s the operating model that lets us ship fast without shipping junk.",
    category: "Engineering",
    date: "Jun 2, 2026",
    readingTime: "6 min read",
    author: "SÔRS CO Team",
    content: [
      {
        body: "Every founder we meet wants two things that sound contradictory: ship fast, and ship something solid. After 200+ projects, we’re convinced the tension is mostly a process problem, not a physics problem.",
      },
      {
        heading: "Cut scope, not corners",
        body: "The fastest way to ship is to build less. We obsess over scope — finding the smallest version that delivers real value — and we protect quality on whatever survives the cut. Fewer features built well beats many features built badly.",
      },
      {
        heading: "Two-week sprints with real demos",
        body: "Every two weeks we put working software in front of you. Not slides, not mockups — the actual product. That cadence kills the biggest source of waste in software: building the wrong thing for months before anyone notices.",
      },
      {
        heading: "Automate the boring stuff early",
        body: "Tests and CI/CD aren’t a luxury you add at the end. We set them up on day one so every change ships safely. Counter-intuitively, that automation is what makes us fast — not what slows us down.",
      },
    ],
  },
  {
    slug: "choosing-a-tech-stack",
    title: "Choosing a tech stack you won’t regret in two years",
    excerpt:
      "The best stack is rarely the newest one. A practical framework for choosing technology that ages well.",
    category: "Architecture",
    date: "May 18, 2026",
    readingTime: "5 min read",
    author: "SÔRS CO Team",
    content: [
      {
        body: "Technology choices feel urgent and permanent, so teams agonise over them — and often optimise for the wrong thing: novelty.",
      },
      {
        heading: "Optimise for boring",
        body: "Boring technology has a huge advantage: it’s predictable. The failure modes are known, the hiring pool is deep, and the answers are already on Stack Overflow. Save your innovation budget for your product, not your plumbing.",
      },
      {
        heading: "Hire-ability matters more than benchmarks",
        body: "A stack is only as good as the people who can maintain it. Choosing something you can actually staff — today and in two years — usually beats a marginally faster framework nobody knows.",
      },
    ],
  },
  {
    slug: "mvp-vs-v1",
    title: "MVP vs. v1: what to build first (and what to skip)",
    excerpt:
      "Most MVPs are too big. A simple test for deciding what makes the first release — and what waits.",
    category: "Product",
    date: "Apr 29, 2026",
    readingTime: "4 min read",
    author: "SÔRS CO Team",
    content: [
      {
        body: "The ‘M’ in MVP does a lot of quiet work, and most teams ignore it. They build a v1 and call it an MVP.",
      },
      {
        heading: "Build the riskiest assumption first",
        body: "An MVP exists to test what you’re least sure of. If you already know people want the thing, your risk is execution — build for that. If you’re not sure they want it, build the smallest thing that proves they do.",
      },
    ],
  },
];
