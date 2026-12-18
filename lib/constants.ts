export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  icon: "Globe" | "Smartphone" | "Megaphone" | "Search" | "MapPin";
  features: string[];
  deliverables: string[];
  startingPrice: string;
  timeline: string;
  faqs: Array<{ question: string; answer: string }>;
}

export interface ProjectItem {
  title: string;
  category: "Website" | "App" | "Ads" | "SEO";
  image: string;
  slug: string;
  client: string;
  resultBadge: string;
  description: string;
}

export interface CaseStudyItem {
  slug: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  result: string;
  resultSub: string;
  image: string;
  metrics: Array<{ label: string; value: string }>;
}

export interface TestimonialItem {
  name: string;
  company: string;
  role: string;
  avatar: string;
  rating: number;
  quote: string;
}

export interface TeamMember {
  name: string;
  role: string;
  initials: string;
  avatar: string;
  bio: string;
  socials: {
    linkedin: string;
    twitter: string;
    github: string;
  };
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  title: string;
  slug: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  author: string;
  sections: Array<{ heading: string; body: string }>;
}

export interface ComparisonFeature {
  feature: string;
  coxfuture: string;
  others: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: "Compass" | "PenTool" | "Code2" | "Rocket";
}

export interface TechStackItem {
  name: string;
  category: string;
  color: string;
}

export const SITE_CONFIG = {
  name: "Coxfuture Technology",
  shortName: "Coxfuture",
  tagline: "Engineering Digital Growth for Ambitious Indian Businesses.",
  description:
    "Coxfuture Technology is a full-service software and digital growth agency specializing in Website Development, App Development, Meta Ads, SEO, and Google My Business Optimization for small and medium businesses across India.",
  email: "hello@coxfuture.com",
  phone: "+91 98765 43210",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210",
  address: "402, Meridian Business Tower, Sector 18, Bengaluru, Karnataka 560001, India",
  calendlyUrl: "https://calendly.com/coxfuture/30min",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerLinks = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Blog & Insights", href: "/blog" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    { label: "Website Development", href: "/services/web-development" },
    { label: "App Development", href: "/services/app-development" },
    { label: "Meta Ads Management", href: "/services/meta-ads" },
    { label: "Search Engine Optimization", href: "/services/seo" },
    { label: "GMB Optimization", href: "/services/gmb" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

export const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com/company/coxfuture" },
  { label: "Instagram", href: "https://instagram.com/coxfuturetech" },
  { label: "Twitter / X", href: "https://x.com/coxfuturetech" },
  { label: "GitHub", href: "https://github.com/coxfuture" },
] as const;

export const trustStats = [
  { label: "Projects Delivered", value: 50, suffix: "+", decimals: 0 },
  { label: "Happy Clients", value: 30, suffix: "+", decimals: 0 },
  { label: "Average Rating", value: 4.9, suffix: "★", decimals: 1 },
  { label: "Years Experience", value: 3, suffix: "+", decimals: 0 },
] as const;

export const clientLogos = [
  "Aarav Retail",
  "Kaveri Diagnostics",
  "Veda Organics",
  "ZestPay India",
  "UrbanNest Spaces",
  "MedCore Clinics",
  "Apex Logistics",
  "Saffron Hospitality",
] as const;

export const services: ServiceItem[] = [
  {
    slug: "web-development",
    title: "Website Development",
    shortTitle: "Website Development",
    description:
      "Blazing-fast Next.js, custom web apps, and high-converting business websites engineered for speed and lead capture.",
    longDescription:
      "We design and build custom, mobile-first websites and web applications using modern architectures like Next.js, React, and Shopify. Every pixel is crafted to load instantaneously, rank higher on Google, and turn casual visitors into qualified leads.",
    icon: "Globe",
    features: [
      "Custom UI/UX tailored to your brand",
      "Sub-second load times & Core Web Vitals 95+",
      "Conversion-focused landing architecture",
      "WhatsApp, CRM & payment gateway integration",
    ],
    deliverables: [
      "Responsive Next.js / React or Shopify build",
      "Technical SEO & schema markup setup",
      "Analytics, Meta Pixel & Google Tag Manager",
      "30-day post-launch warranty & training",
    ],
    startingPrice: "₹24,999",
    timeline: "2–5 Weeks",
    faqs: [
      {
        question: "Do you build custom designs or use pre-made templates?",
        answer:
          "Every website is designed from scratch around your business goals, target buyers, and brand identity — never recycled generic templates.",
      },
      {
        question: "Will I be able to edit text and images myself?",
        answer:
          "Yes. We provide a clean CMS or easy-to-manage structure along with a walkthrough video so your team can update content effortlessly.",
      },
    ],
  },
  {
    slug: "app-development",
    title: "App Development",
    shortTitle: "App Development",
    description:
      "Cross-platform iOS & Android mobile apps with smooth native performance, secure backends, and intuitive UX.",
    longDescription:
      "From on-demand booking platforms to internal business tools and consumer marketplaces, we engineer reliable Flutter and React Native mobile applications ready for the Apple App Store and Google Play Store.",
    icon: "Smartphone",
    features: [
      "Single codebase for iOS & Android",
      "Real-time push notifications & live tracking",
      "UPI, Razorpay & Stripe payment integrations",
      "Scalable cloud APIs & admin dashboards",
    ],
    deliverables: [
      "iOS & Android production builds",
      "Admin web portal for operations",
      "Play Store & App Store submission support",
      "Automated error monitoring & analytics",
    ],
    startingPrice: "₹75,000",
    timeline: "6–12 Weeks",
    faqs: [
      {
        question: "Do you handle App Store and Play Store publishing?",
        answer:
          "Yes, we assist with developer account setup, store screenshots, compliance checks, and full submission through approval.",
      },
      {
        question: "Can my app integrate with my existing website or ERP?",
        answer:
          "Absolutely. We build clean REST/GraphQL integrations so inventory, orders, and customer data sync seamlessly.",
      },
    ],
  },
  {
    slug: "meta-ads",
    title: "Meta Ads",
    shortTitle: "Meta Ads",
    description:
      "ROI-focused Facebook & Instagram ad campaigns with high-converting creatives, funnel testing, and daily optimization.",
    longDescription:
      "Stop burning ad spend on boosted posts. We engineer full-funnel Meta Ads systems — combining scroll-stopping video and static creatives, precise audience targeting, Conversion API tracking, and relentless ROAS optimization.",
    icon: "Megaphone",
    features: [
      "High-converting ad creatives & copywriting",
      "Meta Pixel & Conversions API (CAPI) setup",
      "A/B creative & audience split testing",
      "Weekly ROAS & cost-per-lead reporting",
    ],
    deliverables: [
      "Full campaign & funnel architecture",
      "Custom ad creatives & hook variations",
      "Retargeting & lookalike audience setup",
      "Live KPI dashboard & weekly strategy calls",
    ],
    startingPrice: "₹15,000/mo",
    timeline: "Launch in 5 Days",
    faqs: [
      {
        question: "Is ad spend included in your management fee?",
        answer:
          "No, ad spend is billed directly by Meta to your ad account so you have 100% transparency and ownership over every rupee spent.",
      },
      {
        question: "How soon will I start seeing leads?",
        answer:
          "Campaigns typically exit the initial learning phase within 5–7 days, with lead flow starting from day one of launch.",
      },
    ],
  },
  {
    slug: "seo",
    title: "SEO",
    shortTitle: "SEO",
    description:
      "Data-driven technical SEO, content strategy, and authority building that puts your business on page one of Google.",
    longDescription:
      "Paid ads stop the moment you pause your budget. Our Search Engine Optimization programs build compounding organic visibility across high-intent commercial keywords so buyers actively searching for your services find you first.",
    icon: "Search",
    features: [
      "Deep technical site audit & speed fixes",
      "High-intent Indian & global keyword research",
      "On-page optimization & authority content",
      "Transparent monthly ranking & traffic reports",
    ],
    deliverables: [
      "Complete technical SEO overhaul",
      "Keyword map & competitor gap analysis",
      "Monthly SEO-optimized articles & landing pages",
      "High-authority local & industry backlinks",
    ],
    startingPrice: "₹18,000/mo",
    timeline: "3–6 Months Compound Growth",
    faqs: [
      {
        question: "How long does SEO take to show measurable results?",
        answer:
          "Technical fixes and low-competition keywords often move within 4–6 weeks, while competitive commercial rankings compound significantly over 3–6 months.",
      },
      {
        question: "Do you guarantee #1 rankings?",
        answer:
          "No ethical agency can promise a fixed Google position, but we guarantee transparent execution, measurable traffic growth, and white-hat practices.",
      },
    ],
  },
  {
    slug: "gmb",
    title: "Google My Business (GMB) Optimization",
    shortTitle: "GMB Optimization",
    description:
      "Hyperlocal Google Business Profile optimization to rank in the Map Pack and multiply inbound calls and walk-ins.",
    longDescription:
      "When customers near you search for services on Google Search or Maps, the top 3 Map Pack results capture over 70% of clicks and calls. We optimize every signal on your Google Business Profile to dominate local intent.",
    icon: "MapPin",
    features: [
      "Profile setup, verification & category tuning",
      "Review generation & response workflows",
      "Geo-tagged photos & weekly Google Posts",
      "Local citation building & Map Pack tracking",
    ],
    deliverables: [
      "Full GMB audit & keyword-rich optimization",
      "QR review card system for walk-in customers",
      "Weekly posts, Q&A seeding & photo updates",
      "Monthly calls, direction requests & rank report",
    ],
    startingPrice: "₹8,999",
    timeline: "Setup in 48 Hours",
    faqs: [
      {
        question: "Can you help verify a suspended or unverified GMB listing?",
        answer:
          "Yes, we guide you through video verification, reinstatement appeals, and compliance cleanups to get your profile live safely.",
      },
      {
        question: "Which businesses benefit most from GMB Optimization?",
        answer:
          "Clinics, salons, restaurants, real estate offices, coaching institutes, showrooms, agencies, and any service business serving local cities.",
      },
    ],
  },
];

export const gmbFeatures = [
  "Profile Setup & Verification",
  "Review Management",
  "Local SEO Optimization",
  "Google Maps Ranking",
  "Weekly Posts & Updates",
] as const;

export const gmbStats = [
  "4.9 Avg Rating",
  "100+ Profiles Optimized",
  "Top 3 Local Ranking",
  "3x More Calls Generated",
  "Setup in 48hrs",
] as const;

export const techStack: TechStackItem[] = [
  { name: "React", category: "Frontend", color: "#61DAFB" },
  { name: "Next.js", category: "Framework", color: "#F5F5F7" },
  { name: "Node.js", category: "Backend", color: "#68A063" },
  { name: "TypeScript", category: "Language", color: "#3178C6" },
  { name: "Tailwind CSS", category: "Styling", color: "#38BDF8" },
  { name: "WordPress", category: "CMS", color: "#21759B" },
  { name: "Shopify", category: "E-Commerce", color: "#95BF47" },
  { name: "Flutter", category: "Mobile", color: "#42A5F5" },
  { name: "MongoDB", category: "Database", color: "#47A248" },
  { name: "PostgreSQL", category: "Database", color: "#336791" },
  { name: "Figma", category: "Design", color: "#F24E1E" },
  { name: "Meta Ads", category: "Growth", color: "#0081FB" },
];

export const whyChooseUs = [
  {
    title: "Fast Delivery",
    description: "Rapid sprint cycles that launch production websites in weeks, not quarters.",
    icon: "Zap" as const,
  },
  {
    title: "24/7 Support",
    description: "Round-the-clock monitoring and direct WhatsApp escalation whenever you need us.",
    icon: "Headphones" as const,
  },
  {
    title: "Dedicated Manager",
    description: "One single point of contact who knows your business, goals, and metrics deeply.",
    icon: "UserCheck" as const,
  },
  {
    title: "Transparent Pricing",
    description: "Clear milestone quotes with zero hidden retainers or surprise change-order fees.",
    icon: "ShieldCheck" as const,
  },
  {
    title: "Result-Driven",
    description: "Every pixel and ad rupee is tied directly to leads, calls, and measurable revenue.",
    icon: "TrendingUp" as const,
  },
];

export const projects: ProjectItem[] = [
  {
    title: "Kaveri Diagnostics Booking Portal",
    category: "Website",
    image: "/images/portfolio-kaveri.svg",
    slug: "kaveri-diagnostics-portal",
    client: "Kaveri Diagnostics, Bengaluru",
    resultBadge: "3.2x Online Bookings",
    description:
      "High-speed Next.js patient portal with instant home-collection slot booking and automated WhatsApp confirmations.",
  },
  {
    title: "ZestPay Merchant Companion App",
    category: "App",
    image: "/images/portfolio-zestpay.svg",
    slug: "zestpay-merchant-app",
    client: "ZestPay FinTech, Pune",
    resultBadge: "45K+ Active Downloads",
    description:
      "Flutter-powered iOS & Android app enabling SMEs to track daily UPI settlements, GST invoices, and credit payouts.",
  },
  {
    title: "Veda Organics D2C Funnel",
    category: "Ads",
    image: "/images/portfolio-veda.svg",
    slug: "veda-organics-meta-ads",
    client: "Veda Organics, Jaipur",
    resultBadge: "4.8x ROAS on Meta",
    description:
      "Full-funnel Instagram & Facebook video ad engine paired with high-converting landing pages for Ayurvedic skincare.",
  },
  {
    title: "UrbanNest Luxury Interiors",
    category: "Website",
    image: "/images/portfolio-urbannest.svg",
    slug: "urbannest-interiors",
    client: "UrbanNest Spaces, Mumbai",
    resultBadge: "+190% Consultation Leads",
    description:
      "Interactive architectural showcase featuring room cost calculators and immersive project galleries.",
  },
  {
    title: "Apex Logistics National SEO",
    category: "SEO",
    image: "/images/portfolio-apex.svg",
    slug: "apex-logistics-seo",
    client: "Apex Freight Solutions, Delhi NCR",
    resultBadge: "Top 3 for 42 Keywords",
    description:
      "Technical SEO rebuild and B2B service page architecture capturing high-intent enterprise shipping inquiries.",
  },
  {
    title: "FitPulse Gym & Coaching App",
    category: "App",
    image: "/images/portfolio-fitpulse.svg",
    slug: "fitpulse-fitness-app",
    client: "FitPulse Studios, Hyderabad",
    resultBadge: "92% Member Retention",
    description:
      "Mobile fitness companion with personalized workout plans, diet logs, and automated membership renewals.",
  },
];

export const caseStudies: CaseStudyItem[] = [
  {
    slug: "medcore-dental-chain",
    client: "MedCore Dental Clinics",
    industry: "Healthcare • 4 Locations",
    challenge:
      "Low local visibility on Google Maps and a slow brochure website losing mobile patients to aggregators.",
    solution:
      "Rebuilt their site on Next.js with instant appointment slots and overhauled all 4 Google Business Profiles.",
    result: "+250% Leads in 3 Months",
    resultSub: "310+ monthly inbound calls directly from Google Maps",
    image: "/images/case-study-medcore.svg",
    metrics: [
      { label: "Inbound Calls", value: "3.4x" },
      { label: "Avg Map Rank", value: "#1–#2" },
      { label: "Cost Per Lead", value: "-54%" },
    ],
  },
  {
    slug: "aarav-ethnic-wear",
    client: "Aarav Ethnic Couture",
    industry: "D2C Fashion • Pan-India",
    challenge:
      "High cart abandonment and rising Meta Ads customer acquisition costs eroding profit margins.",
    solution:
      "Engineered a lightning-fast storefront with COD-to-UPI incentives and restructured Meta Ads with UGC creatives.",
    result: "5.2x Return on Ad Spend",
    resultSub: "Scaled monthly online revenue from ₹4.2L to ₹21.8L",
    image: "/images/case-study-aarav.svg",
    metrics: [
      { label: "Blended ROAS", value: "5.2x" },
      { label: "Checkout Speed", value: "0.9s" },
      { label: "Conversion Rate", value: "+140%" },
    ],
  },
  {
    slug: "horizon-edtech-academy",
    client: "Horizon Skill Academy",
    industry: "EdTech & Coaching • Pune",
    challenge:
      "Heavy dependence on expensive cold calling with inconsistent student enrollment pipelines.",
    solution:
      "Built an SEO content hub + automated Meta lead-gen funnel integrated with instant WhatsApp counseling.",
    result: "+340% Organic Traffic",
    resultSub: "Generated 1,400+ qualified student inquiries in 90 days",
    image: "/images/case-study-horizon.svg",
    metrics: [
      { label: "Organic Visits", value: "+340%" },
      { label: "Qualified Leads", value: "1,420" },
      { label: "Enrollment Lift", value: "2.8x" },
    ],
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "Deep audit of your market, competitors, unit economics, and customer journey.",
    icon: "Compass",
  },
  {
    number: "02",
    title: "Design",
    description: "Conversion-engineered wireframes and bold visual systems crafted for trust.",
    icon: "PenTool",
  },
  {
    number: "03",
    title: "Develop",
    description: "Clean, scalable code, tracking pixels, and performance tuning built for speed.",
    icon: "Code2",
  },
  {
    number: "04",
    title: "Deliver",
    description: "Thorough QA, smooth launch, team handover, and continuous growth optimization.",
    icon: "Rocket",
  },
];

export const testimonials: TestimonialItem[] = [
  {
    name: "Rohan Deshmukh",
    company: "MedCore Dental Clinics",
    role: "Founder & Managing Director",
    avatar: "RD",
    rating: 5,
    quote:
      "Coxfuture transformed our online presence completely. Within 60 days of optimizing our Google Business Profiles and launching the new website, our daily patient calls more than tripled.",
  },
  {
    name: "Ananya Iyer",
    company: "Veda Organics",
    role: "Co-Founder",
    avatar: "AI",
    rating: 5,
    quote:
      "Unlike agencies that vanish after onboarding, their team reviewed our Meta Ads creatives every single week. Our ROAS went from 1.9x to 4.8x without increasing wasted spend.",
  },
  {
    name: "Vikramjit Singh",
    company: "Apex Freight Solutions",
    role: "Operations Head",
    avatar: "VS",
    rating: 5,
    quote:
      "Our B2B logistics website now ranks in the top 3 across major industrial corridors in India. Their technical SEO execution and transparent reporting are genuinely world-class.",
  },
  {
    name: "Priya Nair",
    company: "UrbanNest Spaces",
    role: "Principal Architect",
    avatar: "PN",
    rating: 5,
    quote:
      "Clients regularly compliment how sleek and fast our portfolio feels on mobile. The interactive estimate tool Coxfuture built pre-qualifies leads before they even call us.",
  },
  {
    name: "Siddharth Mehta",
    company: "ZestPay India",
    role: "Product Lead",
    avatar: "SM",
    rating: 5,
    quote:
      "They shipped our merchant companion app on schedule with zero production hiccups. Clean code, crisp UI, and proactive communication throughout every sprint.",
  },
];

export const team: TeamMember[] = [
  {
    name: "Aryan Kapoor",
    role: "Founder & CEO",
    initials: "AK",
    avatar: "/images/team-aryan.svg",
    bio: "Product strategist obsessed with helping Indian SMBs punch above their weight online.",
    socials: { linkedin: "https://linkedin.com", twitter: "https://x.com", github: "https://github.com" },
  },
  {
    name: "Neha Verma",
    role: "Lead Full-Stack Developer",
    initials: "NV",
    avatar: "/images/team-neha.svg",
    bio: "Next.js & cloud architecture specialist crafting sub-second web applications.",
    socials: { linkedin: "https://linkedin.com", twitter: "https://x.com", github: "https://github.com" },
  },
  {
    name: "Kabir Malhotra",
    role: "UI/UX Design Director",
    initials: "KM",
    avatar: "/images/team-kabir.svg",
    bio: "Designs high-converting interfaces that blend editorial clarity with motion craft.",
    socials: { linkedin: "https://linkedin.com", twitter: "https://x.com", github: "https://github.com" },
  },
  {
    name: "Shreya Menon",
    role: "Digital Marketing Lead",
    initials: "SM",
    avatar: "/images/team-shreya.svg",
    bio: "Performance marketer scaling Meta Ads funnels across D2C, healthcare, and services.",
    socials: { linkedin: "https://linkedin.com", twitter: "https://x.com", github: "https://github.com" },
  },
  {
    name: "Devansh Joshi",
    role: "Mobile App Developer",
    initials: "DJ",
    avatar: "/images/team-devansh.svg",
    bio: "Flutter & React Native engineer building smooth, reliable cross-platform apps.",
    socials: { linkedin: "https://linkedin.com", twitter: "https://x.com", github: "https://github.com" },
  },
  {
    name: "Tanvi Kulkarni",
    role: "SEO & GMB Specialist",
    initials: "TK",
    avatar: "/images/team-tanvi.svg",
    bio: "Local search strategist helping regional businesses dominate Google Maps & organic SERPs.",
    socials: { linkedin: "https://linkedin.com", twitter: "https://x.com", github: "https://github.com" },
  },
];

export const comparisonFeatures: ComparisonFeature[] = [
  {
    feature: "Delivery Speed",
    coxfuture: "2–4 Weeks Rapid Sprints",
    others: "2–4 Months with Delays",
  },
  {
    feature: "Dedicated Manager",
    coxfuture: "1-on-1 Strategist Included",
    others: "Ticket Queue / Rotating Reps",
  },
  {
    feature: "24/7 Support",
    coxfuture: "Direct WhatsApp & Priority SLA",
    others: "Business Hours Email Only",
  },
  {
    feature: "Post-Launch Support",
    coxfuture: "30-Day Free Warranty & Training",
    others: "Paid Hourly Change Orders",
  },
  {
    feature: "Transparent Pricing",
    coxfuture: "Fixed Milestones, Zero Hidden Fees",
    others: "Vague Estimates & Add-Ons",
  },
  {
    feature: "Result Guarantee",
    coxfuture: "Conversion & ROI Focused KPIs",
    others: "Vanity Metrics & Impressions",
  },
];

export const faqs: FAQItem[] = [
  {
    question: "How long does a website take to build?",
    answer:
      "A high-converting business website typically takes 2 to 3 weeks from kickoff to launch. Custom e-commerce stores or web applications with complex integrations usually take 4 to 6 weeks, delivered in weekly milestone previews.",
  },
  {
    question: "What is the pricing for your services?",
    answer:
      "Our websites start at ₹24,999, GMB Optimization starts at ₹8,999, Meta Ads management starts at ₹15,000/month, and custom mobile apps start at ₹75,000. Use our interactive Project Estimator above for an instant tailored range.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Yes! Every development project includes 30 days of complimentary bug fixes, performance monitoring, and team training. We also offer flexible monthly maintenance retainers for ongoing updates and growth.",
  },
  {
    question: "What is your development process?",
    answer:
      "We follow a transparent 4-step workflow: Discover (audit & strategy), Design (interactive Figma prototypes), Develop (clean Next.js/Flutter code with tracking), and Deliver (QA, launch, and growth optimization).",
  },
  {
    question: "Do you offer payment in installments?",
    answer:
      "Yes. Projects are typically split into 3 comfortable milestones — 40% to kick off, 30% upon design & staging approval, and 30% on final deployment.",
  },
  {
    question: "How many revisions are included?",
    answer:
      "We include up to 3 structured revision rounds during both the UI/UX design phase and the staging development phase so you are 100% confident before launch.",
  },
  {
    question: "Do you work with small businesses?",
    answer:
      "Small and medium businesses across India are our core focus. Whether you are a local clinic, D2C brand, coaching institute, or B2B service firm, we tailor packages that deliver fast ROI.",
  },
  {
    question: "Can you manage my Meta Ads monthly?",
    answer:
      "Yes. Our monthly Meta Ads retainer covers audience research, ad copywriting, creative direction, Conversion API tracking, daily bid optimization, and weekly transparent reporting.",
  },
];

export const blogs: BlogPost[] = [
  {
    title: "5 Reasons Your Business Needs a Website in 2026",
    slug: "5-reasons-business-needs-website-2026",
    category: "Web Development",
    date: "November 18, 2026",
    readTime: "5 min read",
    excerpt:
      "Relying solely on Instagram or third-party marketplaces puts your brand at risk. Here is why an owned website is your highest-ROI digital asset.",
    image: "/images/blog-website-2026.svg",
    author: "Aryan Kapoor",
    sections: [
      {
        heading: "1. You Own the Customer Relationship",
        body: "Social algorithms shift overnight and marketplace commissions keep climbing. A fast, conversion-focused website captures first-party leads via WhatsApp, email, and interactive forms that belong to your business forever.",
      },
      {
        heading: "2. Instant Credibility for High-Ticket Buyers",
        body: "Before calling or booking a consultation, over 80% of Indian B2B and urban consumers search your brand on Google. A polished digital flagship separates trusted market leaders from unverified vendors.",
      },
      {
        heading: "3. 24/7 Automated Lead Qualification",
        body: "With interactive calculators, clear case studies, and instant booking flows, your website answers buyer objections and books qualified calls even while your team sleeps.",
      },
    ],
  },
  {
    title: "How GMB Optimization Can 3x Your Local Leads",
    slug: "how-gmb-optimization-3x-local-leads",
    category: "Local SEO & GMB",
    date: "November 04, 2026",
    readTime: "4 min read",
    excerpt:
      "Ranking in Google's top 3 Map Pack is the fastest way for clinics, showrooms, and local service providers to capture high-intent phone calls.",
    image: "/images/blog-gmb-leads.svg",
    author: "Tanvi Kulkarni",
    sections: [
      {
        heading: "Why the Map Pack Captures Most Local Clicks",
        body: "When someone searches 'best dental clinic near me' or 'interior designer in Pune', Google places the 3-business Map Pack above organic links. Most buyers call directly from those three cards without ever scrolling further.",
      },
      {
        heading: "Signals That Move You Into the Top 3",
        body: "Accurate primary and secondary categories, consistent NAP citations, keyword-rich service descriptions, weekly Google Posts, and steady authentic review velocity signal strong local relevance to Google.",
      },
    ],
  },
  {
    title: "Meta Ads vs Google Ads — Which One Should You Choose?",
    slug: "meta-ads-vs-google-ads-which-to-choose",
    category: "Performance Marketing",
    date: "October 22, 2026",
    readTime: "6 min read",
    excerpt:
      "Capture existing demand on Google or create scalable demand on Instagram and Facebook? Use this simple framework to allocate your ad budget wisely.",
    image: "/images/blog-meta-vs-google.svg",
    author: "Shreya Menon",
    sections: [
      {
        heading: "Google Ads: Capturing High-Intent Searchers",
        body: "If customers already know what they need and search actively (emergency repairs, clinics, B2B software), Google Search Ads capture immediate intent at the exact moment of need.",
      },
      {
        heading: "Meta Ads: Scaling Visual Demand & Retargeting",
        body: "For D2C products, real estate, coaching, aesthetics, and lifestyle services, Instagram and Facebook Reels create desire at a lower cost per thousand impressions — and retarget website visitors until they convert.",
      },
    ],
  },
];

export const careerOpenings = [
  {
    title: "Senior Next.js & TypeScript Engineer",
    location: "Bengaluru / Remote (India)",
    type: "Full-Time",
    experience: "3+ Years",
    summary:
      "Architect lightning-fast marketing sites, SaaS dashboards, and custom web apps with GSAP and Tailwind CSS.",
  },
  {
    title: "Performance Marketing Specialist (Meta Ads)",
    location: "Remote (India)",
    type: "Full-Time",
    experience: "2+ Years",
    summary:
      "Own end-to-end Facebook & Instagram ad accounts, creative testing, CAPI tracking, and weekly client ROAS growth.",
  },
  {
    title: "UI/UX & Motion Designer",
    location: "Bengaluru / Hybrid",
    type: "Full-Time",
    experience: "2+ Years",
    summary:
      "Craft Awwwards-grade Figma design systems, micro-interactions, and high-converting landing pages.",
  },
  {
    title: "Local SEO & GMB Growth Analyst",
    location: "Remote (India)",
    type: "Full-Time",
    experience: "1–3 Years",
    summary:
      "Scale Google Business Profile rankings, technical site audits, and organic lead pipelines for Indian SMBs.",
  },
];

export const companyValues = [
  {
    title: "Craft Over Shortcuts",
    description:
      "We write maintainable code, obsess over typography and animation curves, and refuse to ship bloated templates.",
  },
  {
    title: "Outcomes Over Vanity",
    description:
      "Likes and impressions never pay salaries. Every deliverable is measured against leads, calls, speed, and ROI.",
  },
  {
    title: "Radical Transparency",
    description:
      "Weekly demos, shared ad accounts, clear fixed pricing, and honest guidance — even when the honest answer is to wait.",
  },
];

export const companyTimeline = [
  {
    year: "2024",
    title: "Foundation in Bengaluru",
    description: "Started as a focused engineering & design studio helping local founders modernize their digital presence.",
  },
  {
    year: "2025",
    title: "Full-Stack Growth Expansion",
    description: "Added dedicated Meta Ads, SEO, and Google My Business units so clients never have to juggle multiple agencies.",
  },
  {
    year: "2026",
    title: "50+ Projects & Pan-India Scale",
    description: "Partnering with 30+ ambitious Indian SMBs across healthcare, D2C, fintech, real estate, and B2B services.",
  },
];
