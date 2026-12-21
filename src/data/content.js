// All website copy and contact details live here — edit this file, not the components.

export const BRAND = {
  name: 'Susang TechLabs',
  tagline: 'Innovating Digital Excellence',
  phone: '+91 96796 00863',
  whatsapp: '919679600863', // country code + number, no spaces or +
  email: 'info@susangtechlabs.com',
  website: 'www.susangtechlabs.com',
  location: 'Kolkata, India',
};

export const WA_MESSAGE = `Hello Susang TechLabs,

I came across your website and would like to discuss a project with you.

Name: 
What I need (Mobile App / Web App / AI / Cloud / Other): 
Project idea: 
Budget & timeline: 

Please let me know a good time to talk. Thank you.`;

export const waLink = (message = WA_MESSAGE) =>
  `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;

export const NAV = [
  { id: 'process', label: 'How we work' },
  { id: 'services', label: 'Services' },
  { id: 'industries', label: 'Industries' },
  { id: 'why', label: 'Why us' },
];

export const TRUST = [
  { icon: 'shield', title: 'Quality & Security', text: 'Industry best practices' },
  { icon: 'gauge', title: 'Scalable Solutions', text: 'Built to grow with you' },
  { icon: 'users', title: 'Expert Team', text: 'Committed to excellence' },
  { icon: 'clock', title: 'On-Time Delivery', text: '100% transparency' },
];

export const STEPS = [
  { n: '01', title: 'Innovate', text: 'We start by listening — your goals, your users, your constraints — and shape ideas worth building.' },
  { n: '02', title: 'Transform', text: 'Agile, milestone-driven delivery turns the plan into a secure, scalable product.' },
  { n: '03', title: 'Succeed', text: 'We launch, measure and keep improving, so the product keeps driving growth.' },
];

export const SERVICES = [
  { icon: 'mobile', title: 'Mobile App Development', text: 'Native-feel apps for every device, built to delight users.', tags: 'Android | iOS | Cross Platform' },
  { icon: 'web', title: 'Web Application Development', text: 'High-performance web platforms engineered to grow with you.', tags: 'Modern | Scalable | Secure' },
  { icon: 'cloud', title: 'Cloud & DevOps Solutions', text: 'Reliable pipelines and infrastructure that ship with confidence.', tags: 'AWS | Azure | CI/CD | Docker' },
  { icon: 'ai', title: 'AI & Machine Learning', text: 'Systems that learn from your data and act on it.', tags: 'Intelligent | Predictive | Generative' },
  { icon: 'enterprise', title: 'Enterprise Software Solutions', text: 'Software tailored to the way your organisation operates.', tags: 'ERP | CRM | HRMS | Custom Systems' },
  { icon: 'data', title: 'Data Analytics & Automation', text: 'Turn raw data into decisions and repetitive work into automation.', tags: 'Insights | Intelligence | Efficiency' },
  { icon: 'link', title: 'System Integration & API Services', text: 'Make all your tools work as one, securely and at scale.', tags: 'Connect | Integrate | Scale' },
];

export const INDUSTRIES = [
  { icon: 'factory', name: 'Manufacturing' },
  { icon: 'heart', name: 'Healthcare' },
  { icon: 'leaf', name: 'Poultry & Agriculture' },
  { icon: 'cap', name: 'Education' },
  { icon: 'cart', name: 'Retail & E-Commerce' },
  { icon: 'truck', name: 'Logistics' },
  { icon: 'rocket', name: 'Startups' },
  { icon: 'briefcase', name: 'Professional Services' },
];

export const WHY = [
  { icon: 'shield', title: 'Quality & Security', text: 'We follow industry best practices to deliver secure and reliable solutions.' },
  { icon: 'gauge', title: 'Scalable Solutions', text: 'Built with scalable architecture to support your business growth.' },
  { icon: 'users', title: 'Expert Team', text: 'Experienced professionals committed to delivering excellence.' },
  { icon: 'clock', title: 'On-Time Delivery', text: 'Agile approach with milestone-driven delivery and 100% transparency.' },
];
