/**
 * Ideasphere website content (2026 redesign).
 *
 * Content rules for this file:
 * - Only verified facts about Ideasphere belong here.
 * - Anything that needs business input is marked with `placeholder: true`
 *   or a `TODO(content)` comment. Do not invent clients, testimonials,
 *   statistics or results.
 */

import type { IconName } from "@/components/ui/Icon";

export const company = {
  name: "Ideasphere",
  legalName: "Ideasphere Knowledge Partner Pvt Ltd",
  tagline: "AI. Build. Automate. Grow.",
  headline:
    "We help businesses transform ideas into intelligent products and turn technology into measurable growth.",
  supporting:
    "From building AI-powered digital products to automating business operations and accelerating customer acquisition, Ideasphere brings technology and growth capabilities together under one roof.",
  oneLiner:
    "Ideasphere helps businesses build digital products, adopt AI, automate operations, and acquire customers.",
  email: "connect@ideasphere.co.in",
  phone: "+91-9315168188",
  city: "Delhi",
  country: "India",
  countryCode: "IN",
  url: "https://www.ideasphere.co.in",
} as const;

export type NavItem = { href: string; label: string; description?: string };

export const solutionsNav: NavItem[] = [
  {
    href: "/solutions/ai-automation",
    label: "AI Automation",
    description: "AI agents, workflow automation and intelligent operations.",
  },
  {
    href: "/solutions/product-development",
    label: "Product Development",
    description: "SaaS, AI applications, web and mobile products.",
  },
  {
    href: "/solutions/b2b-marketing",
    label: "B2B Marketing",
    description: "Demand generation, LinkedIn, SEO and GEO for B2B.",
  },
  {
    href: "/solutions/b2c-marketing",
    label: "B2C Marketing",
    description: "Performance marketing, social and brand growth.",
  },
];

export const mainNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/solutions", label: "Solutions" },
  { href: "/industries", label: "Industries" },
  { href: "/work", label: "Our Work" },
  { href: "/about", label: "About Us" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

/* -------------------------------------------------------------------------- */
/* Service pillars                                                            */
/* -------------------------------------------------------------------------- */

export type PillarSlug =
  | "ai-automation"
  | "product-development"
  | "b2b-marketing"
  | "b2c-marketing";

export type Pillar = {
  slug: PillarSlug;
  verb: "Automate" | "Build" | "Grow";
  name: string;
  shortName: string;
  keyMessage: string;
  summary: string;
  intro: string;
  icon: IconName;
  accent: "electric" | "violet" | "cyan" | "indigo";
  cta: string;
  /** Value sent to the contact form's "service" field */
  serviceValue: string;
  seo: { title: string; description: string };
  audience: string[];
  problems: { title: string; body: string }[];
  services: { title: string; body: string; icon: IconName }[];
  approach: { title: string; body: string }[];
  outcomes: string[];
  faqs: { q: string; a: string }[];
  related: PillarSlug[];
};

export const pillars: Pillar[] = [
  {
    slug: "ai-automation",
    verb: "Automate",
    name: "AI Automation & Intelligent Agents",
    shortName: "AI Automation",
    keyMessage: "Make your business smarter. Automate what slows you down.",
    summary:
      "We design AI agents and automated workflows that take repetitive work off your team, connect your systems and help you operate with more speed and accuracy.",
    intro:
      "Most businesses don't need another chatbot. They need the work that slows them down, such as data entry, follow-ups, document handling and hand-offs between tools, to happen reliably without someone chasing it. We start with your processes, find where AI and automation create real leverage, and build systems your team can trust.",
    icon: "workflow",
    accent: "electric",
    cta: "Automate Your Business",
    serviceValue: "ai-automation",
    seo: {
      title: "AI Automation & AI Agent Development Services",
      description:
        "Ideasphere builds AI agents, business process automation and n8n workflows that connect your CRM, support and operations, so your team spends less time on manual work.",
    },
    audience: [
      "SMBs that want to adopt AI without hiring an in-house AI team",
      "Operations, sales and support teams buried in manual work",
      "Established businesses modernising legacy processes",
      "SaaS companies adding AI capabilities to internal workflows",
    ],
    problems: [
      {
        title: "Repetitive manual work",
        body: "Teams copy data between tools, chase approvals and re-type the same information every day.",
      },
      {
        title: "Disconnected systems",
        body: "Your CRM, inbox, spreadsheets and finance tools don't talk to each other, so information gets lost.",
      },
      {
        title: "Slow customer response",
        body: "Leads and support requests wait in queues because routing and first responses depend on people.",
      },
      {
        title: "Knowledge trapped in documents",
        body: "Policies, contracts and product knowledge are hard to search, so people ask the same questions repeatedly.",
      },
    ],
    services: [
      {
        title: "AI business process automation",
        body: "Map, redesign and automate end-to-end processes, combining rules-based automation with AI where judgement is needed.",
        icon: "workflow",
      },
      {
        title: "AI agents & intelligent assistants",
        body: "Task-focused agents that research, draft, classify, update records and hand off to people at the right moment.",
        icon: "bot",
      },
      {
        title: "Workflow automation with n8n",
        body: "Robust workflows on n8n and other platforms, with monitoring, error handling and documentation your team can own.",
        icon: "nodes",
      },
      {
        title: "CRM & sales automation",
        body: "Lead capture, enrichment, scoring, routing and follow-up sequences that keep your pipeline moving.",
        icon: "target",
      },
      {
        title: "Customer support automation",
        body: "AI-assisted triage, suggested replies and self-service answers grounded in your own knowledge base.",
        icon: "chat",
      },
      {
        title: "Document processing & knowledge assistants",
        body: "Extract data from invoices, forms and contracts, and give teams a secure assistant that answers from your documents.",
        icon: "document",
      },
      {
        title: "Enterprise AI integrations",
        body: "Connect large language models to your existing systems and data with the right access controls and audit trails.",
        icon: "plug",
      },
      {
        title: "Operational efficiency programmes",
        body: "Identify, prioritise and roll out automation opportunities across departments with clear business cases.",
        icon: "gauge",
      },
    ],
    approach: [
      { title: "Process discovery", body: "We map how work actually happens today and where time and errors are lost." },
      { title: "Opportunity scoring", body: "Each automation candidate is sized by effort, risk and expected business impact." },
      { title: "Pilot", body: "We ship one high-value workflow quickly and measure it against the baseline." },
      { title: "Scale & support", body: "Proven automations are hardened, documented, monitored and extended." },
    ],
    outcomes: [
      "Less time spent on repetitive tasks",
      "Faster response to leads and customers",
      "Fewer errors in data and hand-offs",
      "Systems that share information automatically",
    ],
    faqs: [
      {
        q: "What is AI business process automation?",
        a: "It is the use of software workflows and AI models to complete business tasks that people currently do by hand, such as reading documents, updating a CRM, routing requests or drafting responses. Rules handle the predictable steps and AI handles steps that need language understanding or judgement.",
      },
      {
        q: "Do we need to replace our existing tools?",
        a: "Usually not. We connect the tools you already use, such as your CRM, email, spreadsheets and support desk, and automate the work between them.",
      },
      {
        q: "Why do you use n8n?",
        a: "n8n is a flexible workflow platform that can be self-hosted, which helps with data control and cost. We also work with other automation platforms and custom code when a project needs them.",
      },
      {
        q: "How do you keep AI automations reliable?",
        a: "We add human review where the stakes are high, log every run, monitor for failures and test against real examples before anything goes live.",
      },
    ],
    related: ["product-development", "b2b-marketing"],
  },
  {
    slug: "product-development",
    verb: "Build",
    name: "Digital Product & Software Development",
    shortName: "Product Development",
    keyMessage: "From idea to launch, we build digital products designed for the future.",
    summary:
      "We help founders and businesses turn ideas into working SaaS platforms, AI-powered applications and custom software, from product strategy and UX through to launch.",
    intro:
      "Good products start with a clear problem and a focused first version. We bring product strategy, design and engineering together so you can validate quickly, launch with confidence and build a foundation that scales as your business grows.",
    icon: "layers",
    accent: "violet",
    cta: "Build Your Product",
    serviceValue: "product-development",
    seo: {
      title: "SaaS, AI Application & MVP Development Company",
      description:
        "Ideasphere designs and builds SaaS products, AI-powered applications, web and mobile apps, MVPs and custom enterprise software, from product strategy to cloud deployment.",
    },
    audience: [
      "Founders building a new product or MVP",
      "SaaS businesses that need extra engineering capacity",
      "Companies replacing outdated or spreadsheet-based systems",
      "Enterprises adding AI to existing products",
    ],
    problems: [
      {
        title: "An idea without a clear first version",
        body: "It's hard to decide what to build first, and easy to overspend before you've validated demand.",
      },
      {
        title: "Outdated software",
        body: "Legacy systems are slow to change, expensive to maintain and difficult to integrate.",
      },
      {
        title: "Slow product development",
        body: "Releases slip because the team is stretched or the architecture fights every change.",
      },
      {
        title: "AI ambitions without a plan",
        body: "You know AI could improve your product but aren't sure where it adds value or how to ship it safely.",
      },
    ],
    services: [
      {
        title: "SaaS development",
        body: "Multi-tenant SaaS platforms with authentication, billing, admin tooling and analytics built in.",
        icon: "cloud",
      },
      {
        title: "AI-powered applications",
        body: "Products built around large language models, retrieval and automation, designed for real users and real data.",
        icon: "spark",
      },
      {
        title: "Web application development",
        body: "Fast, accessible web applications using modern frameworks such as Next.js and React.",
        icon: "code",
      },
      {
        title: "Mobile applications",
        body: "Cross-platform mobile apps that share logic with your web product where it makes sense.",
        icon: "phone",
      },
      {
        title: "MVP development",
        body: "A focused first release that tests your riskiest assumptions and gets real feedback quickly.",
        icon: "rocket",
      },
      {
        title: "Custom enterprise software",
        body: "Internal tools, portals and workflow systems shaped around how your business operates.",
        icon: "building",
      },
      {
        title: "API & system integrations",
        body: "Reliable integrations between your product, third-party services and internal systems.",
        icon: "plug",
      },
      {
        title: "Cloud architecture & modernisation",
        body: "Move legacy applications to modern, maintainable cloud architecture without disrupting the business.",
        icon: "server",
      },
      {
        title: "Product strategy and UX/UI",
        body: "Discovery, user research, information architecture and interface design that make products easy to adopt.",
        icon: "compass",
      },
    ],
    approach: [
      { title: "Product discovery", body: "Define the problem, users, success metrics and the smallest valuable first release." },
      { title: "Design", body: "User flows, prototypes and a design system tested with real users." },
      { title: "Build in increments", body: "Short delivery cycles with working software demoed regularly." },
      { title: "Launch & iterate", body: "Production deployment, monitoring and a roadmap driven by real usage." },
    ],
    outcomes: [
      "A clear, validated product roadmap",
      "Faster, more predictable releases",
      "Modern architecture that is easier to change",
      "Products ready for AI capabilities",
    ],
    faqs: [
      {
        q: "Can you build an MVP for a new startup?",
        a: "Yes. We help founders define the smallest version of the product that proves the idea, then design and build it so it can grow into a full product rather than being thrown away.",
      },
      {
        q: "What technologies do you use?",
        a: "We choose technology based on the product, but commonly work with Next.js, React, Node.js, Python, PostgreSQL, cloud platforms and leading AI model APIs.",
      },
      {
        q: "Can you work with our existing team or codebase?",
        a: "Yes. We can take full ownership of a product or work alongside your in-house team, and we regularly modernise existing applications.",
      },
      {
        q: "Do you build AI features into existing products?",
        a: "Yes. We identify where AI genuinely improves the user experience, such as search, recommendations, document understanding or assistants, and integrate it with appropriate safeguards.",
      },
    ],
    related: ["ai-automation", "b2b-marketing"],
  },
  {
    slug: "b2b-marketing",
    verb: "Grow",
    name: "B2B Marketing & Growth",
    shortName: "B2B Marketing",
    keyMessage: "Turn your expertise into visibility, qualified opportunities, and customers.",
    summary:
      "We help SaaS, technology and professional service businesses build predictable demand through LinkedIn, SEO and GEO, content, marketing automation and conversion optimisation.",
    intro:
      "B2B buyers research long before they speak to sales. We help you show up where they look, including search engines and AI answer engines, communicate your expertise clearly and turn interest into qualified conversations, with the automation and reporting to make growth repeatable.",
    icon: "target",
    accent: "cyan",
    cta: "Grow Your Business",
    serviceValue: "b2b-marketing",
    seo: {
      title: "B2B Marketing, Lead Generation & GEO Services",
      description:
        "B2B demand generation for SaaS, technology and professional services firms: LinkedIn marketing, SEO and Generative Engine Optimization, content, email and marketing automation.",
    },
    audience: [
      "SaaS companies",
      "Technology companies",
      "IT consulting firms",
      "Professional service businesses",
      "B2B startups",
    ],
    problems: [
      {
        title: "Lack of qualified leads",
        body: "Pipeline depends on referrals and founder networks, which makes growth unpredictable.",
      },
      {
        title: "Poor digital visibility",
        body: "Buyers searching for your expertise, including on AI assistants, find your competitors instead.",
      },
      {
        title: "Content without results",
        body: "You publish, but it doesn't reach decision-makers or connect to pipeline.",
      },
      {
        title: "Marketing and sales out of sync",
        body: "Leads go cold because there's no consistent nurture, scoring or hand-off process.",
      },
    ],
    services: [
      { title: "B2B demand generation", body: "Integrated programmes that build awareness and convert it into pipeline.", icon: "chart" },
      { title: "LinkedIn marketing", body: "Founder and company presence, content and campaigns that reach the right decision-makers.", icon: "users" },
      { title: "Lead generation", body: "Targeted campaigns, offers and landing pages designed to attract qualified opportunities.", icon: "target" },
      {
        title: "SEO & Generative Engine Optimization (GEO)",
        body: "Make your expertise discoverable in search engines and in AI answer engines such as ChatGPT, Perplexity and Google AI Overviews.",
        icon: "search",
      },
      { title: "Content marketing", body: "Thought leadership, guides and case-led content written for buyers, not algorithms.", icon: "document" },
      { title: "Marketing automation", body: "Lead capture, scoring, nurture and CRM workflows that keep prospects engaged.", icon: "workflow" },
      { title: "Email marketing", body: "Segmented campaigns and sequences that build trust over long buying cycles.", icon: "mail" },
      { title: "Sales enablement", body: "Pitch materials, case narratives and tools that help your sales team close.", icon: "briefcase" },
      { title: "Conversion optimisation", body: "Improve website and landing page conversion with research, testing and clear messaging.", icon: "gauge" },
    ],
    approach: [
      { title: "Positioning & ICP", body: "Clarify who you serve, the problems you solve and why buyers should choose you." },
      { title: "Channel strategy", body: "Choose the few channels most likely to reach your buyers and plan the programme." },
      { title: "Execute & automate", body: "Launch content and campaigns with automation connecting marketing to sales." },
      { title: "Measure & optimise", body: "Report on pipeline, not vanity metrics, and improve what works." },
    ],
    outcomes: [
      "More qualified conversations with the right buyers",
      "Stronger visibility in search and AI answers",
      "A repeatable, measurable demand engine",
      "Better alignment between marketing and sales",
    ],
    faqs: [
      {
        q: "What is Generative Engine Optimization (GEO)?",
        a: "GEO is the practice of making your content easy for AI answer engines, such as ChatGPT, Perplexity and Google AI Overviews, to understand, trust and cite. It builds on SEO with clear structure, factual answers, structured data and authoritative content.",
      },
      {
        q: "Which B2B businesses do you work with?",
        a: "We focus on SaaS companies, technology companies, IT consulting firms, professional service businesses and B2B startups.",
      },
      {
        q: "Do you only run LinkedIn campaigns?",
        a: "No. LinkedIn is often important for B2B, but we plan across SEO, GEO, content, email and automation based on where your buyers actually spend time.",
      },
      {
        q: "How do you measure B2B marketing?",
        a: "We agree on pipeline-focused metrics up front, such as qualified leads, meetings booked and opportunity value, and connect reporting to your CRM where possible.",
      },
    ],
    related: ["ai-automation", "b2c-marketing"],
  },
  {
    slug: "b2c-marketing",
    verb: "Grow",
    name: "B2C Marketing & Growth",
    shortName: "B2C Marketing",
    keyMessage: "Reach the right customers, build stronger brands, and grow revenue.",
    summary:
      "We help e-commerce, retail, local and consumer brands acquire and retain customers through performance marketing, social media, local SEO, content and conversion optimisation.",
    intro:
      "Consumer growth comes from a strong brand, the right audience and a buying journey with as little friction as possible. We combine creative, media and data so every campaign is tied to customers acquired and revenue earned, and we help you keep the customers you win.",
    icon: "megaphone",
    accent: "indigo",
    cta: "Grow Your Brand",
    serviceValue: "b2c-marketing",
    seo: {
      title: "B2C Performance Marketing, Social Media & Local SEO",
      description:
        "Ideasphere helps e-commerce, retail, local and consumer brands grow with Google and Meta advertising, social media marketing, local SEO, content, CRO and retention campaigns.",
    },
    audience: [
      "E-commerce businesses",
      "Retail brands",
      "Local businesses",
      "Consumer startups",
      "Education and lifestyle brands",
    ],
    problems: [
      {
        title: "Inefficient customer acquisition",
        body: "Ad spend rises while results stay flat, and it's unclear which channels actually drive sales.",
      },
      {
        title: "A brand that blends in",
        body: "Your products are good, but your brand and content don't stand out in a crowded feed.",
      },
      {
        title: "Local customers can't find you",
        body: "Nearby customers searching for what you offer find competitors on maps and search.",
      },
      {
        title: "One-time buyers",
        body: "Customers buy once and don't return because there's no retention journey.",
      },
    ],
    services: [
      { title: "Social media marketing", body: "Platform-native content and community management that builds an engaged audience.", icon: "chat" },
      { title: "Performance marketing", body: "Full-funnel paid campaigns planned and optimised around cost per acquisition and revenue.", icon: "chart" },
      { title: "Google & Meta advertising", body: "Search, Shopping, Performance Max, Facebook and Instagram campaigns with disciplined testing.", icon: "target" },
      { title: "Local SEO", body: "Google Business Profile, local content and reviews strategy to win nearby customers.", icon: "pin" },
      { title: "Brand strategy", body: "Positioning, messaging and visual direction that make your brand recognisable.", icon: "compass" },
      { title: "Content creation", body: "Photography direction, short-form video and copy that performs across channels.", icon: "camera" },
      { title: "Customer acquisition", body: "Offers, funnels and landing pages that turn attention into first purchases.", icon: "users" },
      { title: "Conversion rate optimisation", body: "Improve product pages, checkout and landing pages using data and testing.", icon: "gauge" },
      { title: "Customer retention campaigns", body: "Email, WhatsApp and loyalty journeys that bring customers back.", icon: "refresh" },
    ],
    approach: [
      { title: "Audit & audience", body: "Review your brand, channels, funnel and data to find the biggest growth levers." },
      { title: "Creative & offer", body: "Develop the messages, creative and offers most likely to resonate." },
      { title: "Launch & test", body: "Run structured experiments across channels with clear success criteria." },
      { title: "Scale & retain", body: "Scale what works and build journeys that grow customer lifetime value." },
    ],
    outcomes: [
      "Lower, better-understood acquisition costs",
      "A more distinctive, consistent brand",
      "More customers from local and organic search",
      "Higher repeat purchase and retention",
    ],
    faqs: [
      {
        q: "Which consumer businesses do you work with?",
        a: "We work with e-commerce businesses, retail brands, local businesses, consumer startups and education and lifestyle brands.",
      },
      {
        q: "Do you manage ad budgets on Google and Meta?",
        a: "Yes. We plan, launch and optimise campaigns on Google and Meta platforms. Ad spend is paid directly by you to the platforms, separately from our fees.",
      },
      {
        q: "Can you help a local business get found online?",
        a: "Yes. Local SEO, including your Google Business Profile, location pages and reviews strategy, is one of the most cost-effective ways for local businesses to win customers.",
      },
      {
        q: "Do you create content as well as run campaigns?",
        a: "Yes. We combine brand strategy, content creation and media so creative and campaigns are planned together.",
      },
    ],
    related: ["b2b-marketing", "product-development"],
  },
];

export const getPillar = (slug: string) => pillars.find((p) => p.slug === slug);

/* -------------------------------------------------------------------------- */
/* Homepage sections                                                          */
/* -------------------------------------------------------------------------- */

export const capabilities: { label: string; items: string[]; icon: IconName }[] = [
  { label: "Artificial intelligence", icon: "spark", items: ["LLM applications", "AI agents", "Retrieval & knowledge assistants"] },
  { label: "Engineering", icon: "code", items: ["Next.js & React", "Node.js & Python", "Cloud & PostgreSQL"] },
  { label: "Automation", icon: "workflow", items: ["n8n workflows", "CRM automation", "System integrations"] },
  { label: "Growth", icon: "chart", items: ["SEO & GEO", "LinkedIn, Google & Meta", "Marketing automation"] },
];

/**
 * Verified company statistics. Leave empty until each figure is confirmed by
 * the business; the homepage only renders this block when it has entries.
 * TODO(content): add verified figures, e.g. { value: "40+", label: "Products shipped" }.
 */
export const verifiedStats: { value: string; label: string }[] = [];

export const challenges: { title: string; fix: string; body: string; icon: IconName; pillar: PillarSlug }[] = [
  {
    title: "Manual business processes",
    fix: "AI agents and workflows take over the repetitive steps and hand off exceptions to people.",
    body: "Your team spends hours on data entry, follow-ups and hand-offs that software could handle.",
    icon: "clock",
    pillar: "ai-automation",
  },
  {
    title: "Outdated software",
    fix: "We modernise in stages, replacing the riskiest parts first without stopping the business.",
    body: "Legacy systems and spreadsheets limit how fast you can change and integrate.",
    icon: "server",
    pillar: "product-development",
  },
  {
    title: "Slow product development",
    fix: "A focused team ships working software in short, demonstrable cycles.",
    body: "Releases slip, roadmaps stall and good ideas wait months to reach customers.",
    icon: "rocket",
    pillar: "product-development",
  },
  {
    title: "Lack of qualified leads",
    fix: "Clear positioning, the right two or three channels and automated follow-up.",
    body: "Pipeline relies on referrals, so growth is unpredictable quarter to quarter.",
    icon: "target",
    pillar: "b2b-marketing",
  },
  {
    title: "Poor digital visibility",
    fix: "Search and AI-answer optimisation built on content buyers actually need.",
    body: "Customers searching, on Google or AI assistants, find your competitors first.",
    icon: "search",
    pillar: "b2b-marketing",
  },
  {
    title: "Inefficient customer acquisition",
    fix: "Measurement first, then disciplined creative and channel testing.",
    body: "Marketing spend grows, but customers acquired and revenue don't keep pace.",
    icon: "chart",
    pillar: "b2c-marketing",
  },
];

export const processSteps: { title: string; body: string; icon: IconName }[] = [
  {
    title: "Discover",
    body: "We learn your business, customers, goals and constraints, and define what success looks like.",
    icon: "search",
  },
  {
    title: "Strategize",
    body: "We prioritise the opportunities with the highest impact and agree a clear plan, scope and roadmap.",
    icon: "compass",
  },
  {
    title: "Build",
    body: "We design, engineer and automate in short cycles, sharing working results as we go.",
    icon: "code",
  },
  {
    title: "Launch",
    body: "We release with care: testing, monitoring, training and go-to-market support.",
    icon: "rocket",
  },
  {
    title: "Optimize & Grow",
    body: "We measure outcomes, learn from real data and keep improving performance and growth.",
    icon: "chart",
  },
];

export const audiences: { title: string; body: string; icon: IconName; href: string }[] = [
  {
    title: "Startups & founders",
    body: "Validate ideas, build MVPs and find your first customers with one partner.",
    icon: "rocket",
    href: "/solutions/product-development",
  },
  {
    title: "SaaS companies",
    body: "Extra engineering capacity, AI features and B2B demand generation.",
    icon: "cloud",
    href: "/industries#saas-technology",
  },
  {
    title: "Small & medium businesses",
    body: "Adopt AI, automate operations and grow without building a large in-house team.",
    icon: "store",
    href: "/solutions/ai-automation",
  },
  {
    title: "Established enterprises",
    body: "Modernise legacy systems and run focused digital transformation programmes.",
    icon: "building",
    href: "/industries#established-businesses",
  },
  {
    title: "Consumer brands",
    body: "Scale digitally with performance marketing, social, content and retention.",
    icon: "megaphone",
    href: "/solutions/b2c-marketing",
  },
];

export const differentiators: { title: string; body: string; icon: IconName }[] = [
  {
    title: "AI-first approach",
    body: "We look for where AI and automation create real leverage in every engagement, and apply them responsibly where they add value.",
    icon: "spark",
  },
  {
    title: "Technology and marketing under one roof",
    body: "Product, engineering, automation and growth teams work together, so what we build is designed to be adopted and sold.",
    icon: "layers",
  },
  {
    title: "Flexible delivery teams",
    body: "Engage us for a focused project, an ongoing retainer or a dedicated team that scales with your needs.",
    icon: "users",
  },
  {
    title: "Business-outcome orientation",
    body: "We agree on business metrics up front, such as time saved, releases shipped and qualified pipeline, and report against them.",
    icon: "target",
  },
  {
    title: "Long-term partnership",
    body: "We stay beyond launch to support, optimise and grow what we've built together.",
    icon: "handshake",
  },
];

/* -------------------------------------------------------------------------- */
/* Industries                                                                 */
/* -------------------------------------------------------------------------- */

export const industries: {
  id: string;
  name: string;
  icon: IconName;
  summary: string;
  challenges: string[];
  pillars: PillarSlug[];
}[] = [
  {
    id: "saas-technology",
    name: "SaaS & Technology",
    icon: "cloud",
    summary:
      "For software and technology companies that need to ship faster, add AI to their products and build predictable B2B pipeline.",
    challenges: ["Roadmaps that outpace engineering capacity", "Adding AI features safely", "Long, competitive B2B sales cycles"],
    pillars: ["product-development", "ai-automation", "b2b-marketing"],
  },
  {
    id: "professional-services",
    name: "IT Consulting & Professional Services",
    icon: "briefcase",
    summary:
      "For consultancies, agencies and advisory firms that sell expertise and need visibility, qualified leads and efficient delivery operations.",
    challenges: ["Pipeline dependent on referrals", "Expertise not visible online or in AI answers", "Manual proposal and reporting work"],
    pillars: ["b2b-marketing", "ai-automation"],
  },
  {
    id: "ecommerce-retail",
    name: "E-commerce & Retail",
    icon: "cart",
    summary:
      "For online stores and retail brands that want profitable customer acquisition, higher conversion and stronger retention.",
    challenges: ["Rising acquisition costs", "Cart and checkout drop-off", "Manual order and inventory operations"],
    pillars: ["b2c-marketing", "ai-automation", "product-development"],
  },
  {
    id: "education-lifestyle",
    name: "Education & Lifestyle Brands",
    icon: "graduation",
    summary:
      "For education providers and lifestyle brands that build communities, run enrolment or membership journeys and grow through content.",
    challenges: ["Lead-to-enrolment conversion", "Content that doesn't drive action", "Manual admissions and follow-ups"],
    pillars: ["b2c-marketing", "ai-automation", "product-development"],
  },
  {
    id: "local-businesses",
    name: "Local & Service Businesses",
    icon: "pin",
    summary:
      "For clinics, studios, service providers and multi-location businesses that win customers through local search and referrals.",
    challenges: ["Low visibility on maps and local search", "Missed enquiries and slow follow-up", "Booking and admin handled by hand"],
    pillars: ["b2c-marketing", "ai-automation"],
  },
  {
    id: "established-businesses",
    name: "Established Businesses & Enterprises",
    icon: "building",
    summary:
      "For organisations pursuing digital transformation: modernising legacy systems, automating operations and adopting AI across teams.",
    challenges: ["Legacy systems that resist change", "Siloed data and processes", "AI adoption without a clear roadmap"],
    pillars: ["ai-automation", "product-development"],
  },
];

/* -------------------------------------------------------------------------- */
/* Work                                                                       */
/* -------------------------------------------------------------------------- */

export type WorkItem = {
  slug: string;
  name: string;
  type: "internal-venture" | "client";
  /** Placeholder entries are rendered as clearly labelled "coming soon" slots. */
  placeholder?: boolean;
  category: string;
  summary: string;
  capabilities: string[];
  pillars: PillarSlug[];
  url?: string;
};

export const work: WorkItem[] = [
  {
    slug: "talentmeta",
    name: "TalentMeta.ai",
    type: "internal-venture",
    category: "AI · HR Technology",
    summary:
      "An AI-powered recruitment platform, built and operated by Ideasphere as an internal venture, that automates candidate screening, matching and interview scheduling.",
    capabilities: ["Product strategy", "AI application development", "Workflow automation", "Web platform"],
    pillars: ["product-development", "ai-automation"],
    url: "https://www.talentmeta.ai/home",
    // TODO(content): add verified outcome metrics for TalentMeta.ai if they can be published.
  },
  {
    slug: "client-case-study-1",
    name: "Client case study",
    type: "client",
    placeholder: true,
    category: "AI Automation",
    summary:
      "Placeholder for a verified client engagement. Add the client name (with permission), challenge, solution and measured results.",
    capabilities: [],
    pillars: ["ai-automation"],
  },
  {
    slug: "client-case-study-2",
    name: "Client case study",
    type: "client",
    placeholder: true,
    category: "Product Development",
    summary:
      "Placeholder for a verified client engagement. Add the client name (with permission), challenge, solution and measured results.",
    capabilities: [],
    pillars: ["product-development"],
  },
  {
    slug: "client-case-study-3",
    name: "Client case study",
    type: "client",
    placeholder: true,
    category: "Marketing & Growth",
    summary:
      "Placeholder for a verified client engagement. Add the client name (with permission), challenge, solution and measured results.",
    capabilities: [],
    pillars: ["b2b-marketing", "b2c-marketing"],
  },
];

/* -------------------------------------------------------------------------- */
/* Insights                                                                   */
/* -------------------------------------------------------------------------- */

/** Planned articles. No article bodies exist yet, so these render as "coming soon". */
export const insightTopics: { title: string; summary: string; category: string; pillar: PillarSlug }[] = [
  {
    title: "Where AI automation pays off first in a growing business",
    summary: "A practical way to find and prioritise the processes worth automating.",
    category: "AI Automation",
    pillar: "ai-automation",
  },
  {
    title: "Planning an MVP that can grow into a real product",
    summary: "How to scope a first release without creating a rewrite later.",
    category: "Product Development",
    pillar: "product-development",
  },
  {
    title: "Generative Engine Optimization: getting cited by AI answer engines",
    summary: "What changes, and what doesn't, when buyers research with AI assistants.",
    category: "B2B Marketing",
    pillar: "b2b-marketing",
  },
  {
    title: "Building a B2B pipeline that doesn't depend on referrals",
    summary: "The few channels and systems that make demand predictable.",
    category: "B2B Marketing",
    pillar: "b2b-marketing",
  },
  {
    title: "Local SEO essentials for service and retail businesses",
    summary: "The fundamentals that help nearby customers find and choose you.",
    category: "B2C Marketing",
    pillar: "b2c-marketing",
  },
  {
    title: "Modernising legacy software without stopping the business",
    summary: "An incremental approach to replacing systems your team relies on.",
    category: "Product Development",
    pillar: "product-development",
  },
];

/* -------------------------------------------------------------------------- */
/* Contact form options                                                       */
/* -------------------------------------------------------------------------- */

export const serviceOptions: { value: string; label: string }[] = [
  { value: "ai-automation", label: "AI Automation & Intelligent Agents" },
  { value: "product-development", label: "Digital Product & Software Development" },
  { value: "b2b-marketing", label: "B2B Marketing & Growth" },
  { value: "b2c-marketing", label: "B2C Marketing & Growth" },
  { value: "not-sure", label: "Not sure yet, I'd like advice" },
  { value: "partnership", label: "Partnership" },
  { value: "other", label: "Something else" },
];

/**
 * Budget ranges shown on the contact form.
 * TODO(content): confirm currency and bands with the business.
 */
export const budgetOptions: string[] = [
  "Under ₹5 lakh",
  "₹5–15 lakh",
  "₹15–40 lakh",
  "₹40 lakh+",
  "Not sure yet",
];

/** Maps values from the previous contact form (?interest=) to new service values. */
export const legacyInterestMap: Record<string, string> = {
  "product-development": "product-development",
  "ai-product": "product-development",
  "product-design": "product-development",
  growth: "b2b-marketing",
  "co-building": "partnership",
  partnership: "partnership",
  other: "other",
};

/* -------------------------------------------------------------------------- */
/* Positioning additions (v2): concrete examples, entry offers, comparison    */
/* -------------------------------------------------------------------------- */

/**
 * Example workflows and builds for each practice. These describe the kind of
 * work we do; they are NOT client case studies and must not be presented as such.
 */
export const useCases: Record<PillarSlug, { title: string; body: string; stack: string }[]> = {
  "ai-automation": [
    {
      title: "Inbound lead agent",
      body: "Every website or LinkedIn lead is enriched, scored against your ideal customer profile, routed to the right owner and sent a personalised first reply, with the full history written to your CRM.",
      stack: "n8n · LLM · CRM",
    },
    {
      title: "Document intake",
      body: "Invoices, purchase orders or application forms are read, validated and entered into your systems. Only the exceptions reach a person for review.",
      stack: "Document AI · Workflow · ERP",
    },
    {
      title: "Support co-pilot",
      body: "Incoming tickets are classified and prioritised, and agents get a drafted answer grounded in your help centre and policies.",
      stack: "Retrieval · Helpdesk · LLM",
    },
  ],
  "product-development": [
    {
      title: "SaaS MVP",
      body: "A first release with sign-up, billing, roles and an admin console, scoped around the one workflow that proves your idea.",
      stack: "Next.js · Postgres · Stripe/Razorpay",
    },
    {
      title: "AI feature inside an existing product",
      body: "Search, summarisation or an assistant added to your product with evaluation, guardrails and usage tracking from day one.",
      stack: "LLM APIs · Retrieval · Analytics",
    },
    {
      title: "Spreadsheet-to-platform",
      body: "A business-critical process running on spreadsheets and email becomes a secure internal platform your team can rely on.",
      stack: "Web app · Integrations · Cloud",
    },
  ],
  "b2b-marketing": [
    {
      title: "Founder-led LinkedIn programme",
      body: "A positioning workshop, an editorial calendar and ghostwritten posts that build the founder's authority with the right buyers.",
      stack: "LinkedIn · Content · CRM",
    },
    {
      title: "Search and AI-answer visibility",
      body: "Technical SEO, structured content and comparison pages that help Google and AI assistants understand and cite your expertise.",
      stack: "SEO · GEO · Schema",
    },
    {
      title: "Pipeline engine",
      body: "Offers, landing pages and nurture sequences connected to your CRM, so marketing reports in qualified meetings, not clicks.",
      stack: "Landing pages · Email · Automation",
    },
  ],
  "b2c-marketing": [
    {
      title: "Paid acquisition reset",
      body: "Account restructure, creative testing framework and measurement setup across Google and Meta, focused on profitable acquisition.",
      stack: "Google Ads · Meta · GA4",
    },
    {
      title: "Local demand programme",
      body: "Google Business Profile optimisation, location pages and a review strategy that wins customers searching nearby.",
      stack: "Local SEO · Reviews · Maps",
    },
    {
      title: "Retention journeys",
      body: "Welcome, post-purchase and win-back journeys across email and WhatsApp that bring customers back.",
      stack: "Email · WhatsApp · CRM",
    },
  ],
};

/**
 * Productised ways to start an engagement.
 * TODO(content): confirm durations and whether to publish starting prices.
 */
export const startingPoints: {
  name: string;
  duration: string;
  for: string;
  body: string;
  outputs: string[];
  href: string;
}[] = [
  {
    name: "AI Automation Audit",
    duration: "2 weeks",
    for: "Teams that suspect AI could save time but don't know where to start",
    body: "We map your core processes, size the automation opportunities and build one working prototype on your own data.",
    outputs: ["Process map", "Prioritised automation roadmap", "Working prototype"],
    href: "/contact?service=ai-automation",
  },
  {
    name: "Product Discovery Sprint",
    duration: "2–3 weeks",
    for: "Founders and product teams with an idea or a stalled roadmap",
    body: "We define the first release, test a clickable prototype with users and produce a build plan you can take to any team.",
    outputs: ["Scoped first release", "Clickable prototype", "Architecture and estimate"],
    href: "/contact?service=product-development",
  },
  {
    name: "Growth Diagnostic",
    duration: "2 weeks",
    for: "B2B and consumer businesses whose growth has plateaued",
    body: "We audit positioning, channels, funnel and tracking, then hand you a focused 90-day plan with the few moves that matter most.",
    outputs: ["Channel and funnel audit", "Positioning recommendations", "90-day growth plan"],
    href: "/contact?service=b2b-marketing",
  },
];

/** How Ideasphere compares with the alternatives buyers usually consider. */
export const comparison: { label: string; dev: string; marketing: string; us: string }[] = [
  {
    label: "Starting point",
    dev: "A specification to build",
    marketing: "A channel to run",
    us: "The business problem and the outcome you need",
  },
  {
    label: "AI and automation",
    dev: "Added on request",
    marketing: "Rarely in scope",
    us: "Considered in every engagement",
  },
  {
    label: "After launch",
    dev: "Handover and maintenance",
    marketing: "Monthly activity reports",
    us: "Optimising adoption, efficiency and revenue",
  },
  {
    label: "Team",
    dev: "Engineers",
    marketing: "Marketers",
    us: "Product, engineering, automation and growth, working as one team",
  },
  {
    label: "Measured by",
    dev: "Features delivered",
    marketing: "Impressions and clicks",
    us: "Time saved, products shipped and qualified pipeline",
  },
];
