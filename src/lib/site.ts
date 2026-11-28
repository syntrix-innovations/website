// Company details still marked "to be confirmed" in the brief.
// Empty values are hidden on the site; fill them in and they appear.
export const SITE_URL = "https://syntrix.lk"; // TODO: confirm primary domain
export const CONTACT = {
  email: "", // TODO: official email (contact form sends here)
  phone: "", // TODO: e.g. "+94 77 123 4567"
  whatsapp: "", // TODO: digits only, e.g. "94771234567"
  location: "Sri Lanka",
  linkedin: "",
  facebook: "",
  instagram: "",
};

export const TAGLINE = "Connecting Minds. Creating a Better World.";

export const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/solutions", label: "What We Do" },
  { href: "/products", label: "Products & Solutions" },
  { href: "/industries", label: "Industries" },
  { href: "/innovation", label: "Innovation & R&D" },
  { href: "/founders", label: "Founders" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact Us" },
];

export type IconName =
  | "chip" | "signal" | "code" | "cog" | "flask" | "handshake" | "plant" | "factory"
  | "grid" | "building" | "leaf" | "sparkle" | "drop" | "check" | "arrow" | "target"
  | "award" | "tool" | "refresh" | "eye" | "mail" | "phone" | "pin" | "users" | "layers"
  | "valve" | "chart" | "sun" | "shield" | "battery" | "globe" | "bell" | "search"
  | "wrench" | "box" | "rocket";

export const capabilities: {
  slug: string; icon: IconName; title: string; short: string; intro: string; items: string[];
  seoTitle: string; listLabel: string;
}[] = [
  {
    slug: "electronics",
    seoTitle: "Electronics Engineering & Embedded Systems Development",
    listLabel: "Our capabilities include",
    icon: "chip",
    title: "Electronics & Embedded Systems",
    short: "Designing and developing electronic systems, embedded controllers and intelligent hardware solutions for real-world applications.",
    intro: "We design and develop electronic systems that combine hardware, firmware and intelligent control.",
    items: [
      "Electronic circuit design and development",
      "Microcontroller-based systems",
      "Embedded firmware development",
      "Sensor integration and data acquisition",
      "Wireless communication systems",
      "Electronic prototyping and testing",
      "Custom electronic product development",
    ],
  },
  {
    slug: "iot",
    seoTitle: "IoT Solutions & Custom IoT Product Development",
    listLabel: "Our capabilities include",
    icon: "signal",
    title: "Internet of Things (IoT)",
    short: "Connecting physical devices, sensors and systems to enable remote monitoring, intelligent control and data-driven decision-making.",
    intro: "We develop connected systems that bring devices, data and operations together.",
    items: [
      "IoT hardware and device development",
      "Wireless sensor networks",
      "Remote monitoring systems",
      "Device connectivity and communication",
      "Cloud-connected solutions",
      "Data collection and visualization",
      "Smart monitoring and control platforms",
    ],
  },
  {
    slug: "software",
    seoTitle: "ERP Software & Custom Software Development",
    listLabel: "Our software capabilities include",
    icon: "code",
    title: "Software & Digital Solutions",
    short: "Developing business software, enterprise management systems, intelligent platforms and digital solutions that simplify operations.",
    intro: "We develop digital systems that help organisations manage operations, improve visibility and make better decisions.",
    items: [
      "Enterprise Resource Planning (ERP)",
      "Customer and supplier management",
      "Inventory and supply chain management",
      "Financial and operational management systems",
      "Business process automation",
      "Reporting and analytics",
      "System integration and custom software development",
      "AI-assisted business workflows",
    ],
  },
  {
    slug: "automation",
    seoTitle: "Automation & Smart Monitoring Systems",
    listLabel: "Our capabilities include",
    icon: "cog",
    title: "Automation & Smart Systems",
    short: "Creating intelligent monitoring and automation systems that improve productivity, operational efficiency and resource management.",
    intro: "We develop monitoring and control technologies that improve operational efficiency.",
    items: [
      "Industrial and agricultural monitoring",
      "Pump and equipment monitoring",
      "Intelligent control systems",
      "Automated alerts and notifications",
      "Remote equipment management",
      "Sensor-based automation",
      "Centralized monitoring platforms",
    ],
  },
  {
    slug: "research",
    seoTitle: "Electronics Product Development & R&D",
    listLabel: "Our development approach includes",
    icon: "flask",
    title: "Research & Product Development",
    short: "Transforming concepts into practical products through research, prototyping, engineering, testing and continuous improvement.",
    intro: "We support the development of new products and technologies from initial concepts to functional prototypes and production-ready designs.",
    items: [
      "Concept development",
      "Technical feasibility assessment",
      "Research and component selection",
      "Hardware and software development",
      "Prototype manufacturing",
      "Testing and refinement",
      "Product optimization",
    ],
  },
  {
    slug: "consulting",
    seoTitle: "Technology Integration & Consulting",
    listLabel: "Our services include",
    icon: "handshake",
    title: "Technology Integration & Consulting",
    short: "Helping organisations identify, implement and integrate suitable technologies into their existing operations.",
    intro: "We help businesses identify suitable technologies and integrate them into their existing operations.",
    items: [
      "Technology assessment",
      "Solution architecture",
      "Hardware and software integration",
      "Digital transformation planning",
      "Technical consultation",
      "Project development and coordination",
    ],
  },
];

export const industries: {
  slug: string; icon: IconName; title: string; text: string; intro: string; help: string[];
  solutions: string[]; product?: string;
}[] = [
  {
    slug: "agriculture",
    icon: "plant",
    title: "Agriculture & Agritech",
    text: "Intelligent monitoring, sensor networks, water management and automation solutions that support more efficient agricultural operations.",
    intro: "Water, labour and timing decide how well a farm performs. We build field-ready sensing, connectivity and automation that give growers, estates and plantations a live view of their operations and the tools to act on it.",
    help: [
      "Water-level and soil monitoring across fields and zones",
      "Wireless sensor networks for large and remote sites",
      "Pump, valve and irrigation automation",
      "Alerts and dashboards for field teams and managers",
      "Data to support sustainable practices such as Alternate Wetting & Drying",
    ],
    solutions: ["iot", "automation", "electronics"],
    product: "aquanex",
  },
  {
    slug: "industrial",
    icon: "factory",
    title: "Industrial & Manufacturing",
    text: "Electronic monitoring, connected devices, operational data systems and automation technologies.",
    intro: "Equipment that reports its own condition, processes that alert before they fail, and data that reaches decision-makers. We engineer the electronics, connectivity and software that make industrial operations more visible and efficient.",
    help: [
      "Equipment and machine condition monitoring",
      "Custom controllers and embedded electronics",
      "Sensor-based process automation",
      "Operational data collection and reporting",
      "Integration with existing plant and business systems",
    ],
    solutions: ["automation", "electronics", "iot"],
  },
  {
    slug: "infrastructure",
    icon: "grid",
    title: "Infrastructure & Utilities",
    text: "Monitoring and intelligent management solutions for water systems, connected infrastructure and distributed assets.",
    intro: "Distributed assets are hard to watch in person. We design monitoring networks that bring tanks, pumps, channels and remote installations onto one centralized view, with alerts when something needs attention.",
    help: [
      "Water system and storage-level monitoring",
      "Remote asset and equipment monitoring",
      "Distributed wireless monitoring networks",
      "Centralized monitoring platforms",
      "Automated alerts and notifications",
    ],
    solutions: ["iot", "automation", "consulting"],
    product: "aquanex",
  },
  {
    slug: "commercial",
    icon: "building",
    title: "Commercial Enterprises",
    text: "ERP platforms, business management systems, reporting, digital integration and operational automation.",
    intro: "Growing businesses outgrow spreadsheets and disconnected tools. We develop ERP and business management systems that bring customers, suppliers, inventory and finance together, with reporting that supports better decisions.",
    help: [
      "Enterprise Resource Planning (ERP)",
      "Customer, supplier and inventory management",
      "Financial and operational management systems",
      "Business process automation and AI-assisted workflows",
      "Reporting, analytics and system integration",
    ],
    solutions: ["software", "consulting"],
  },
  {
    slug: "environmental",
    icon: "leaf",
    title: "Environmental Monitoring",
    text: "Sensor-based solutions for collecting, monitoring and understanding environmental information.",
    intro: "Understanding the environment starts with reliable data. We build sensor-based systems that collect environmental information continuously, transmit it from the field and present it in a form people can act on.",
    help: [
      "Custom environmental sensing devices",
      "Solar-powered, field-deployable monitoring units",
      "Wireless data transmission from remote sites",
      "Cloud data collection and visualization",
      "Long-term records for reporting and analysis",
    ],
    solutions: ["iot", "electronics", "research"],
  },
  {
    slug: "emerging-technology",
    icon: "sparkle",
    title: "Emerging Technology",
    text: "Research and development of innovative products and technologies for evolving market opportunities.",
    intro: "New markets need new products. We work with organisations and innovators to explore ideas, test feasibility and engineer prototypes that can grow into commercial technology.",
    help: [
      "Concept development and feasibility assessment",
      "Rapid hardware and software prototyping",
      "Testing, validation and refinement",
      "Product optimization for production",
      "Technology partnerships and collaboration",
    ],
    solutions: ["research", "consulting", "electronics"],
  },
];

export const process: { title: string; text: string }[] = [
  { title: "Identify", text: "Understand the challenge, opportunity and intended outcome." },
  { title: "Explore", text: "Research technologies, evaluate feasibility and identify the best approach." },
  { title: "Engineer", text: "Develop the electronic, mechanical and software components required." },
  { title: "Prototype", text: "Transform the concept into a functional product or working system." },
  { title: "Validate", text: "Test performance, identify improvements and refine the solution." },
  { title: "Develop & Scale", text: "Prepare the solution for practical deployment, further development and commercial opportunities." },
];

export const whySyntrix: { icon: IconName; title: string; text: string }[] = [
  { icon: "target", title: "Purpose-Driven Innovation", text: "We develop technology around genuine problems and practical needs." },
  { icon: "award", title: "Engineering Excellence", text: "We combine technical knowledge with real-world engineering experience." },
  { icon: "tool", title: "Practical Solutions", text: "We focus on solutions that can be implemented, maintained and scaled." },
  { icon: "refresh", title: "Continuous Development", text: "We believe innovation is an ongoing process of learning and improvement." },
  { icon: "eye", title: "Future-Focused Thinking", text: "We explore emerging technologies to create opportunities for tomorrow." },
];

export const founders = [
  {
    number: "01",
    role: "Engineering & Product Development",
    credential: "Electronics & Electrical Engineering, University of Birmingham, England",
    experience: "15 years of corporate experience",
    bio: [
      "An Electronics and Electrical Engineering graduate from the University of Birmingham, England, with 15 years of corporate experience.",
      "His academic foundation and professional experience bring together engineering knowledge, practical problem-solving and an understanding of complex operational environments.",
      "Passionate about developing innovative products and technology solutions, he contributes to the company’s overall engineering direction, product development and innovation initiatives.",
    ],
  },
  {
    number: "02",
    role: "Software & Technology Development",
    credential: "Computer Engineering, University of Peradeniya, Sri Lanka",
    experience: "6+ years of industry experience",
    bio: [
      "A Computer Engineering graduate from the University of Peradeniya, Sri Lanka, with over six years of industry experience.",
      "Combines a strong engineering foundation with expertise in software architecture, enterprise solutions and product development, alongside knowledge of embedded systems and hardware integration.",
      "Passionate about technology-driven innovation, he focuses on transforming complex challenges into practical, intelligent and scalable solutions that create lasting value.",
    ],
  },
];

export const interestAreas = [
  "AquaNex / Smart Water Management",
  "Electronics & Embedded Systems",
  "IoT & Connected Technologies",
  "Software, ERP & Digital Solutions",
  "Automation & Smart Systems",
  "Research & Product Development",
  "Technology Consulting",
  "Partnership / Distribution",
  "Investment Opportunity",
  "Careers",
  "Other",
];

export const products: {
  slug: string; icon: IconName; name: string; tagline: string; text: string; href: string;
  image?: string; highlights: string[];
}[] = [
  {
    slug: "aquanex",
    icon: "drop",
    name: "AquaNex",
    tagline: "Intelligent Water Monitoring & Management",
    text: "Distributed IoT monitoring and control for agricultural water, irrigation and storage.",
    href: "/products/aquanex",
    image: "/images/platform-overview.jpg",
    highlights: ["Remote water-level monitoring", "Distributed field units", "Centralized master unit", "Alerts & cloud data"],
  },
  {
    slug: "grownex",
    icon: "plant",
    name: "GrowNex",
    tagline: "Intelligent Greenhouse Automation",
    text: "A modular greenhouse controller that watches the climate, soil and water, and runs fans, vents, misting and irrigation for you.",
    href: "/products/grownex",
    highlights: ["Climate, soil & water sensing", "Mist & valve control", "Modular: add what you need", "Rules, schedules & alerts"],
  },
];

export type NavItem = {
  href: string;
  label: string;
  menu?: { title: string; overview: string; items: { href: string; label: string; text: string; icon: IconName }[] };
};

export const mainNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  {
    href: "/solutions",
    label: "Solutions",
    menu: {
      title: "What we do",
      overview: "All solutions",
      items: capabilities.map((c) => ({ href: `/solutions/${c.slug}`, label: c.title, text: c.short, icon: c.icon })),
    },
  },
  {
    href: "/products",
    label: "Products",
    menu: {
      title: "Our products",
      overview: "All products & roadmap",
      items: products.map((p) => ({ href: p.href, label: p.name, text: p.tagline, icon: p.icon })),
    },
  },
  {
    href: "/industries",
    label: "Industries",
    menu: {
      title: "Industries we serve",
      overview: "All industries",
      items: industries.map((i) => ({ href: `/industries/${i.slug}`, label: i.title, text: i.text, icon: i.icon })),
    },
  },
  { href: "/innovation", label: "Innovation" },
  { href: "/contact", label: "Contact" },
];
