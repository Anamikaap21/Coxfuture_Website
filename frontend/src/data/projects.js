export const PROJECTS = [
  {
    id: 'cabyatra',
    index: '01',
    category: 'Travel & Mobility',
    title: 'CabYatra',
    image: '/images/proj-cabyatra.jpg',
    subtitle: 'Real-time cab booking & outstation mobility platform',
    overview:
      'A mobile-first cab booking application offering seamless city and outstation rides with transparent pricing and real-time ride tracking.',
    challenge:
      'Passengers and fleet operators needed a reliable, responsive booking flow with live driver location updates and straightforward fare clarity.',
    solution: [
      'Engineered cross-platform mobile experiences for riders and drivers in React Native',
      'Built a real-time booking, dispatch, and route-tracking backend with Node.js and MySQL',
      'Designed clear fare calculation and ride status visibility from pickup to drop-off',
    ],
    techStack: ['React Native', 'Node.js', 'MySQL'],
    highlights: [
      { label: 'Booking Flow', value: 'Real-Time' },
      { label: 'Tracking', value: 'Live GPS' },
      { label: 'Pricing Model', value: 'Transparent' },
    ],
  },
  {
    id: 'lifeguru',
    index: '02',
    category: 'AI & Wellness',
    title: 'AI Wellness & Astrology Platform',
    image: '/images/proj-lifeguru.jpg',
    subtitle: 'AI-powered guidance and personalised consultation app',
    overview:
      'An AI-powered wellness and astrology platform offering virtual coaching, personalised recommendations, and seamless user engagement.',
    challenge:
      'Delivering responsive, tailored guidance at scale while keeping mobile interactions intuitive and fast.',
    solution: [
      'Developed mobile application interfaces in React Native backed by Node.js APIs',
      'Structured scalable user profile and session storage in MongoDB',
      'Integrated intelligent conversational guidance tailored to user preferences',
    ],
    techStack: ['React Native', 'Node.js', 'MongoDB'],
    highlights: [
      { label: 'Experience', value: 'Personalised' },
      { label: 'Platform', value: 'Cross-Platform' },
      { label: 'Architecture', value: 'Scalable NoSQL' },
    ],
  },
  {
    id: 'p4-global-market',
    index: '03',
    category: 'FinTech',
    title: 'P4 Global Market',
    image: '/images/proj-p4.jpg',
    subtitle: 'Modern trading and investment monitoring web platform',
    overview:
      'A modern FinTech web platform designed to give users a clean, responsive experience for exploring markets, managing trades, and monitoring investments.',
    challenge:
      'Financial dashboards require dense market information to remain readable, fast, and uncluttered across desktop and mobile viewports.',
    solution: [
      'Built an interactive React frontend focused on clarity and fast data updates',
      'Implemented Node.js backend services with structured MongoDB persistence',
      'Crafted intuitive portfolio tracking and market exploration views',
    ],
    techStack: ['React', 'Node.js', 'MongoDB'],
    highlights: [
      { label: 'Interface', value: 'Real-Time UI' },
      { label: 'Focus', value: 'Market Clarity' },
      { label: 'Stack', value: 'MERN' },
    ],
  },
  {
    id: 'mistle-perfume',
    index: '04',
    category: 'E-Commerce',
    title: 'Mistlae — Perfume App',
    image: '/images/proj-mistlae.jpg',
    subtitle: 'Mobile fragrance discovery and e-commerce experience',
    overview:
      'An elegant perfume shopping mobile app offering a smooth experience for discovering, exploring, and purchasing fragrances.',
    challenge:
      'Translating sensory luxury branding into a fast mobile catalog and friction-free checkout flow.',
    solution: [
      'Crafted refined product discovery cards, filters, and cart flows in React Native',
      'Connected catalog, order management, and user accounts via Node.js & MongoDB',
      'Optimized image loading and checkout interactions for mobile shoppers',
    ],
    techStack: ['React Native', 'Node.js', 'MongoDB'],
    highlights: [
      { label: 'Domain', value: 'D2C Retail' },
      { label: 'Checkout', value: 'Streamlined' },
      { label: 'Mobile', value: 'iOS & Android' },
    ],
  },
  {
    id: 'crm-platform',
    index: '05',
    category: 'Enterprise SaaS',
    title: 'Customer Relationship Management',
    image: '/images/proj-crm.jpg',
    subtitle: 'Centralized lead, pipeline, and customer follow-up suite',
    overview:
      'A comprehensive CRM platform built for managing leads, customers, sales pipelines, follow-ups, and long-term business relationships.',
    challenge:
      'Growing sales teams outgrow scattered spreadsheets and need unified visibility into lead stages and team follow-ups.',
    solution: [
      'Built structured pipeline boards, contact histories, and reminder workflows in React',
      'Implemented reliable relational data modeling with Node.js and MySQL',
      'Designed role-ready views for executives and sales coordinators',
    ],
    techStack: ['React', 'Node.js', 'MySQL'],
    highlights: [
      { label: 'Workflow', value: 'Pipeline Tracking' },
      { label: 'Data Store', value: 'Relational SQL' },
      { label: 'Adoption', value: 'Team-Ready' },
    ],
  },
  {
    id: 'attendance-management',
    index: '06',
    category: 'Workforce Management',
    title: 'Attendance Management System',
    image: '/images/proj-attendance.jpg',
    subtitle: 'Cross-platform workforce attendance & leave tracking',
    overview:
      'A smart attendance management platform for tracking employee records, daily attendance, leave requests, and workforce performance.',
    challenge:
      'Organizations needed an accurate, mobile-accessible way to replace manual registers and simplify leave approvals.',
    solution: [
      'Developed responsive mobile interfaces in Flutter for daily employee check-ins',
      'Built leave workflow APIs and reporting records with Node.js and MySQL',
      'Streamlined HR visibility across departments and attendance logs',
    ],
    techStack: ['Flutter', 'Node.js', 'MySQL'],
    highlights: [
      { label: 'Client App', value: 'Flutter' },
      { label: 'Tracking', value: 'Daily & Leave' },
      { label: 'Backend', value: 'Node.js + SQL' },
    ],
  },
];
