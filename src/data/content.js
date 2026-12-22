// Core website copy, brand details, navigation structure, process, trust pillars, and studio FAQs.
// Services and Industries live in ./services.js and ./industries.js.

export { SERVICES, getServiceBySlug } from './services.js';
export { INDUSTRIES, getIndustryBySlug } from './industries.js';

export const BRAND = {
  name: 'Susang TechLabs',
  tagline: 'Innovating Digital Excellence',
  motto: 'Innovate • Transform • Succeed',
  badge: 'Turning Ideas into Impactful Solutions',
  phone: '+91 96796 00863',
  whatsapp: '919679600863', // country code + number, no spaces or +
  email: 'info@susangtechlabs.com',
  website: 'www.susangtechlabs.com',
  location: 'Kolkata, India',
  hours: 'Mon – Sat · 10:00 AM – 7:00 PM IST',
  responseTime: 'Within 1 business day',
};

export const WA_MESSAGE = `Hello Susang TechLabs,

I came across your website and would like to discuss a project with you.

Name: 
What I need (Mobile App / Web App / AI / Cloud / Enterprise / Analytics / API): 
Industry: 
Project idea: 
Timeline: 

Please let me know a good time to talk. Thank you.`;

export const waLink = (message = WA_MESSAGE) =>
  `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;

export const serviceWaLink = (serviceTitle) =>
  waLink(`Hello Susang TechLabs,\n\nI am interested in your ${serviceTitle} service.\n\nName: \nCompany / Industry: \nWhat I want to build: \nExpected timeline: \n\nPlease let me know a good time to discuss.`);

export const industryWaLink = (industryName) =>
  waLink(`Hello Susang TechLabs,\n\nI would like to explore digital solutions for ${industryName}.\n\nName: \nCompany: \nKey workflow or problem to solve: \n\nPlease let me know a good time to talk.`);

export const TOP_NAV = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services', dropdown: 'services' },
  { label: 'Industries', to: '/industries', dropdown: 'industries' },
  { label: 'Process', to: '/process' },
  { label: 'Why Us', to: '/why-us' },
];

export const TRUST = [
  { icon: 'shield', title: 'Quality & Security', text: 'Industry best practices across every build' },
  { icon: 'gauge', title: 'Scalable Solutions', text: 'Architecture ready for rapid business growth' },
  { icon: 'users', title: 'Expert Team', text: 'Senior engineers committed to excellence' },
  { icon: 'clock', title: 'On-Time Delivery', text: 'Agile milestones with 100% transparency' },
];

export const STUDIO_HIGHLIGHTS = [
  { value: '07', label: 'Core Services', text: 'From mobile & web engineering to AI, cloud, ERP, analytics and APIs.' },
  { value: '08', label: 'Industries Served', text: 'Domain-specific systems built for real operations across India and beyond.' },
  { value: '100%', label: 'Transparent Delivery', text: 'Clear sprint milestones, live staging demos and full code ownership.' },
  { value: 'End-to-End', label: 'Lifecycle Partner', text: 'Discovery, UI/UX, architecture, QA, cloud deployment and ongoing support.' },
];

export const STEPS = [
  {
    n: '01',
    title: 'Innovate',
    subtitle: 'Discovery, Strategy & Product Blueprint',
    text: 'We start by listening — your business goals, user journeys, operational bottlenecks and constraints — then shape ideas worth building before a single line of code is written.',
    points: [
      'Stakeholder workshops & workflow mapping',
      'Feature prioritization and MVP roadmap',
      'Wireframes, clickable UI prototypes & technical architecture',
      'Transparent effort estimate, milestone plan & risk register',
    ],
  },
  {
    n: '02',
    title: 'Transform',
    subtitle: 'Agile Engineering, QA & Security',
    text: 'Agile, milestone-driven delivery turns the validated blueprint into a secure, scalable product with regular demos you can click through and test every sprint.',
    points: [
      'Two-week sprint cycles with clear deliverables',
      'Clean, documented codebases with automated CI/CD checks',
      'Continuous QA testing, performance tuning & security reviews',
      'Staging environment access so you see progress in real time',
    ],
  },
  {
    n: '03',
    title: 'Succeed',
    subtitle: 'Launch, Measurement & Growth',
    text: 'We launch cleanly, monitor real-world performance, train your team and keep improving the product — so your software continues to drive measurable growth.',
    points: [
      'Zero-downtime production rollout & store publishing',
      'Observability, crash monitoring & backup automation',
      'Team onboarding, admin guides & handover documentation',
      'Post-launch warranty, SLA support & feature evolution',
    ],
  },
];

export const LIFECYCLE_STAGES = [
  {
    n: '01',
    title: 'Discovery & Requirement Audit',
    duration: 'Week 1–2',
    text: 'Deep-dive sessions with founders, operators and end users to map current workflows, edge cases, integrations and compliance rules.',
    outputs: ['Product requirement brief', 'User roles & permissions matrix', 'Integration inventory'],
  },
  {
    n: '02',
    title: 'UI/UX Design & Prototyping',
    duration: 'Week 2–3',
    text: 'Wireframes, design systems and interactive prototypes tested for clarity and speed across desktop, tablet and mobile devices.',
    outputs: ['Component design system', 'Clickable Figma prototype', 'Responsive screen specs'],
  },
  {
    n: '03',
    title: 'Architecture & Technical Setup',
    duration: 'Week 3',
    text: 'Choosing the right stack, database schema, API contracts, cloud topology and security baseline so the product scales cleanly from day one.',
    outputs: ['System architecture diagram', 'Database & API schema', 'CI/CD & staging setup'],
  },
  {
    n: '04',
    title: 'Iterative Sprint Engineering',
    duration: 'Ongoing sprints',
    text: 'Frontend, backend, mobile and AI modules are built in focused two-week sprints with code reviews, automated tests and live demo checkpoints.',
    outputs: ['Working sprint builds', 'API documentation', 'Progress & burndown report'],
  },
  {
    n: '05',
    title: 'Quality, Security & Load Testing',
    duration: 'Final 1–2 weeks',
    text: 'Functional QA, cross-device checks, API edge cases, role-access audits and performance stress testing prior to production cutover.',
    outputs: ['Test execution summary', 'Security & access audit', 'UAT sign-off checklist'],
  },
  {
    n: '06',
    title: 'Deployment, Handover & Support',
    duration: 'Launch & beyond',
    text: 'Smooth cloud/app-store release, monitoring dashboards, team training and optional retainer support for enhancements and uptime.',
    outputs: ['Production launch & backups', 'Source code & IP transfer', 'Runbooks & SLA options'],
  },
];

export const ENGAGEMENT_MODELS = [
  {
    tag: 'Best for clear scope',
    title: 'Fixed-Scope Project',
    text: 'Well-defined MVPs, mobile apps, websites or system integrations delivered against an agreed blueprint, timeline and milestone schedule.',
    points: ['Clear budget & milestone payments', 'Defined acceptance criteria', 'Full specification before build'],
  },
  {
    tag: 'Best for evolving products',
    title: 'Dedicated Engineering Team',
    text: 'Embed senior developers, designers and QA engineers alongside your team to ship continuously on a monthly roadmap.',
    points: ['Flexible sprint prioritization', 'Direct Slack / WhatsApp / Jira access', 'Easy scale-up as traction grows'],
  },
  {
    tag: 'Best for early ideas',
    title: 'Discovery & Prototype Sprint',
    text: 'A focused 2-week engagement that turns a rough concept into a validated architecture, clickable prototype and accurate build estimate.',
    points: ['De-risks investment before coding', 'Stakeholder-ready UI prototype', 'Actionable phased delivery plan'],
  },
];

export const WHY = [
  {
    icon: 'shield',
    title: 'Quality & Security',
    text: 'We follow industry best practices to deliver secure and reliable solutions — from encrypted APIs and role-based access control to automated code reviews and thorough QA.',
    details: [
      'OWASP-aligned input validation, auth & API hardening',
      'Peer code reviews and staging verification before release',
      'Automated backups, audit logs & least-privilege access',
    ],
  },
  {
    icon: 'gauge',
    title: 'Scalable Solutions',
    text: 'Built with scalable, modular architecture to support your business growth — whether you are launching to your first hundred users or expanding across regions.',
    details: [
      'Clean API-first backends ready for web, mobile & partners',
      'Cloud-native deployments that handle traffic spikes smoothly',
      'Maintainable codebases your future team can extend easily',
    ],
  },
  {
    icon: 'users',
    title: 'Expert Team',
    text: 'Experienced engineers, architects and designers committed to delivering excellence — working directly with you without layers of account-management noise.',
    details: [
      'Cross-functional talent across mobile, web, cloud, AI & ERP',
      'Direct communication with the people building your product',
      'Domain-grounded thinking across 8 distinct business sectors',
    ],
  },
  {
    icon: 'clock',
    title: 'On-Time Delivery',
    text: 'Agile approach with milestone-driven delivery and 100% transparency — so you always know what shipped, what is in progress and what comes next.',
    details: [
      'Weekly check-ins and live staging previews every sprint',
      'Realistic timelines backed by technical scoping upfront',
      'Zero surprise scope drift or hidden handoff fees',
    ],
  },
];

export const PRINCIPLES = [
  {
    title: 'Business Outcomes First',
    text: 'Technology only matters when it saves time, reduces errors, unlocks revenue or improves customer experience. Every feature maps back to a concrete goal.',
  },
  {
    title: '100% Client Ownership',
    text: 'Upon completion, your repository, cloud infrastructure, domain accounts, design files and documentation belong completely to you — zero vendor lock-in.',
  },
  {
    title: 'Built for Real-World Conditions',
    text: 'Unreliable field networks, multi-branch operations, GST/invoice rules and non-technical staff — we design for how businesses actually operate on the ground.',
  },
  {
    title: 'Long-Term Maintainability',
    text: 'No brittle shortcuts. Clear folder structure, typed contracts, environment configs and concise runbooks keep total cost of ownership low for years.',
  },
];

export const HOME_FAQS = [
  {
    q: 'What types of digital products does Susang TechLabs build?',
    a: 'We cover seven core engineering practices: Mobile App Development (Android, iOS, Cross-Platform), Web Application Development, Cloud & DevOps Solutions, AI & Machine Learning, Enterprise Software (ERP, CRM, HRMS, custom systems), Data Analytics & Automation, and System Integration & API Services.',
  },
  {
    q: 'How long does it take to build a custom app or platform?',
    a: 'A focused website or discovery prototype typically takes 2–4 weeks. An MVP mobile or web application usually ships in 6–12 weeks, while complex enterprise platforms (ERP, multi-branch systems or AI pipelines) are delivered in phased releases over 3–6 months so you get usable value early.',
  },
  {
    q: 'Do we own the source code and intellectual property?',
    a: 'Yes, completely. All source code, cloud infrastructure accounts, design assets and documentation are handed over to your organization under your ownership — we never lock clients into proprietary platforms.',
  },
  {
    q: 'Can you work with our existing software, ERP or legacy database?',
    a: 'Yes. Through our System Integration & API Services, we connect modern apps with ERPs, accounting software (such as Tally or Zoho), payment gateways, logistics partners, WhatsApp Business APIs and legacy databases cleanly and securely.',
  },
  {
    q: 'How do you keep projects on schedule and transparent?',
    a: 'Every project follows our Innovate • Transform • Succeed lifecycle with milestone-driven Agile sprints. You get a clear roadmap upfront, direct communication on WhatsApp/Slack/email and regular live staging demos so progress is always visible.',
  },
  {
    q: 'Do you provide post-launch support and maintenance?',
    a: 'Yes. After launch we offer structured warranty support, cloud monitoring, security patching, bug fixes and ongoing enhancement retainers tailored to your product’s pace of growth.',
  },
];

export const BUILT_SOLUTIONS = [
  {
    label: 'Mobile & Field Ops',
    title: 'Customer, Rider & Field-Team Apps',
    text: 'Cross-platform Android and iOS apps with offline sync, GPS/route tracking, instant alerts and role-based workflows.',
    to: '/services/mobile-app-development',
  },
  {
    label: 'Enterprise Core',
    title: 'Custom ERP, CRM & HRMS Suites',
    text: 'Centralized operations software covering inventory, billing, procurement, sales pipelines, attendance and payroll.',
    to: '/services/enterprise-software-solutions',
  },
  {
    label: 'Applied AI',
    title: 'AI Assistants & Predictive Workflows',
    text: 'Document extraction, smart forecasting, RAG knowledge bots and automated triage tuned to your private business data.',
    to: '/services/ai-machine-learning',
  },
  {
    label: 'Data & Integration',
    title: 'Executive Dashboards & API Hubs',
    text: 'Unified pipelines linking ERPs, payments, WhatsApp and cloud platforms into real-time leadership visibility.',
    to: '/services/data-analytics-automation',
  },
];
