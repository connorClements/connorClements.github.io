// All site copy lives here so content can be updated without touching components.
// Written for a non-technical reader first: plain language, outcomes over jargon.

export const profile = {
  name: 'Connor Clements',
  role: 'Full Stack Developer',
  location: 'Paisley, Scotland',
  email: 'connor.clements@live.co.uk',
  linkedin: 'https://www.linkedin.com/in/connor-clements-dev',
  github: 'https://github.com/connorClements',
  current: 'Ecce',
}

export const stats = [
  { value: '5+', label: 'years building for the web' },
  { value: '3', label: 'development roles' },
  { value: '2024', label: 'New Business of the Year, with Reclaro' },
]

export const about = [
  "I'm a full stack developer. That means I work on every part of a website or web app: the pages people see and use, the systems and databases behind them, and the servers they run on.",
  "Over the last five years I've added AI, messaging, notifications and support tools to a growing business platform, built an energy comparison platform from the ground up, and today I look after online shops and content management systems for clients. I mostly work with Laravel and Vue.",
  "Before I moved into tech I was a biochemist working in analytical labs, investigating quality issues in a highly regulated environment. I still approach problems the same way: find the cause, fix it properly, and write down what I learned.",
  'Outside of work you’ll usually find me on the golf course, at the gym, or spending time with my partner, our daughter and our dog.',
]

export const services = [
  {
    title: 'Build',
    text: 'New websites, web apps and features, from the first conversation through to launch.',
    icon: 'M12 4v16M4 12h16',
  },
  {
    title: 'Connect',
    text: 'Link your platform to AI and to the other software your business already uses.',
    icon: 'M10 14a4 4 0 005.66 0l3-3a4 4 0 00-5.66-5.66l-1 1M14 10a4 4 0 00-5.66 0l-3 3a4 4 0 005.66 5.66l1-1',
  },
  {
    title: 'Look after',
    text: 'Hosting, updates, monitoring and fixes, so everything keeps running smoothly.',
    icon: 'M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z',
  },
]

export const experience = [
  {
    company: 'Ecce',
    role: 'Midweight Developer',
    period: 'Jun 2026 – Present',
    location: 'Remote',
    current: true,
    points: [
      'Meet with clients to understand what they need, then turn that into features that get built and launched.',
      'Look after the cloud hosting behind client websites: releasing updates, monitoring and keeping things fast.',
      'Maintain and upgrade the in-house online shop and content management platforms.',
      'Investigate and fix issues reported by clients.',
    ],
    tags: ['Online shops', 'Content management', 'Cloud hosting', 'Client support'],
  },
  {
    company: 'Reclaro',
    role: 'Full Stack Developer',
    period: 'Dec 2022 – May 2026',
    location: 'Newcastle, England',
    points: [
      "Helped maintain Reclaro's software platform and built many of its new features, working on both what users see and the systems behind it.",
      'Integrated AI into the platform, and built the Strategy Simplifier, an AI-powered tool on the company website that helped attract new customers.',
      'Introduced an awards system, custom support ticketing, messaging through comments and an extensive notifications system.',
      'Added secure sign-in with single sign-on (SSO), so users can log in with their existing work accounts, and multi-factor authentication (MFA) for extra protection.',
      "Designed and maintained the company's API and webhooks, which let the platform share information with clients' own systems and other apps in real time.",
      'Looked after the company website and worked closely with the sales and marketing teams.',
    ],
    award: 'Part of the team that won New Business of the Year at the BusinessIQ Awards 2024.',
    tags: ['AI', 'SSO & MFA', 'Notifications', 'Support ticketing', 'API & webhooks'],
  },
  {
    company: 'Codeplayground',
    role: 'Full Stack Developer',
    period: 'Aug 2021 – Dec 2022',
    location: 'Newcastle, England',
    points: [
      'Built custom websites and web apps for clients, from first requirements through to launch.',
      'Built BizSwitch, an energy comparison platform for businesses, with its own content management system and secure user accounts.',
      'Connected client apps to outside services and made them easier to use.',
    ],
    tags: ['Laravel', 'Vue.js', 'Nuxt', 'Tailwind CSS'],
  },
]

export const background = [
  {
    title: 'Analytical / Senior Lab Technician',
    org: 'Merck',
    period: '2018 – 2020',
    detail: 'Testing in a highly regulated lab, leading investigations into quality issues.',
  },
  { title: 'MSc Life Sciences', org: 'Glasgow Caledonian University', period: '2017' },
  { title: 'BSc (Hons) Biochemistry & Pharmacology', org: 'University of Strathclyde', period: '2014' },
]

// Images: Reclaro sites captured from reclaro.com / reclaro.app; BizSwitch from its latest Instagram post.
// `fit: 'contain'` + `bg` letterboxes square artwork instead of cropping it.
export const projects = [
  {
    name: 'Visible Schools',
    kind: 'Business website',
    description:
      'Built the website for Visible Schools, a Dorset team supplying printing, branded merchandise, clothing and signage to schools across the UK. It showcases their full product range and takes free quote requests.',
    tags: ['Website', 'Product catalogue', 'Quote requests'],
    image: '/img/projects/visible-schools.jpg',
    alt: 'The Visible Schools website homepage',
    url: 'https://visible-schools.co.uk',
    icon: 'M4 5h16v10H4zM8 19h8M12 15v4',
    tone: 'from-sandy/60 to-accent/30',
  },
  {
    name: 'Reclaro platform',
    url: 'https://www.reclaro.com',
    image: '/img/projects/reclaro.jpg',
    alt: 'The Reclaro website homepage',
    org: 'Reclaro',
    kind: 'Business software',
    description:
      "Helped maintain and grow Reclaro's platform, building in AI, single sign-on and multi-factor authentication, an awards system, support ticketing, messaging, notifications, and the API and webhooks that connect it to clients' own systems.",
    tags: ['AI', 'SSO & MFA', 'Notifications', 'Webhooks'],
    icon: 'M4 5h16v10H4zM8 19h8M12 15v4',
    tone: 'from-sandy/60 to-accent/30',
  },
  {
    name: 'Strategy Simplifier',
    image: '/img/projects/strategy-simplifier.jpg',
    alt: 'The Strategy Simplifier tool on the Reclaro website',
    org: 'Reclaro',
    kind: 'AI tool',
    description:
      'Built an AI-powered tool for the Reclaro website: visitors describe their business vision and get a personalised strategy plan in under two minutes, which helps bring in new customers.',
    tags: ['OpenAI', 'Lead generation'],
    icon: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z',
    tone: 'from-saffron/60 to-sienna/30',
  },
  {
    name: 'BizSwitch',
    image: '/img/projects/bizswitch.jpg',
    alt: 'BizSwitch marketing artwork: save money on your business energy bills',
    fit: 'contain',
    bg: '#2c2560',
    org: 'Codeplayground',
    kind: 'Comparison platform',
    description:
      'Built an energy comparison platform for businesses, with a custom content management system so the client can update the site, plus secure user accounts.',
    tags: ['Laravel', 'Vue.js', 'Custom CMS'],
    icon: 'M13 3L5 14h6l-1 7 8-11h-6l1-7z',
    tone: 'from-accent/50 to-charcoal/20',
  },
]

// IT Career Switch course (2020–21). Live demos retired: their third-party API keys expired.
// Source is kept in /archive.
export const course = {
  name: 'IT Career Switch',
  period: '2020 – 2021',
  note: 'The training course that marked the move from science into software, earning Microsoft Certification 98-383 along the way.',
  projects: [
    { name: 'Gazetteer', blurb: 'A country explorer on an interactive map.', image: '/img/projects/gazetteer.png' },
    { name: 'Company Directory', blurb: 'A staff directory for managing employees and departments.', image: '/img/projects/directory.png' },
  ],
}

export const skills = [
  {
    group: 'What you see',
    blurb: 'The pages and screens people use',
    items: ['Vue.js', 'Nuxt', 'Inertia', 'Tailwind CSS', 'Bootstrap', 'JavaScript', 'HTML & CSS'],
  },
  {
    group: 'Behind the scenes',
    blurb: 'The logic, data and connections',
    items: ['PHP', 'Laravel', 'MySQL databases', 'APIs & webhooks', 'Twig'],
  },
  {
    group: 'Hosting & launch',
    blurb: 'Getting it online and keeping it there',
    items: ['AWS', 'DigitalOcean', 'Laravel Forge', 'Automated deployments (CI/CD)', 'Server maintenance & patching', 'Monitoring'],
  },
  {
    group: 'Teamwork',
    blurb: 'How I collaborate and track work',
    items: ['Git & GitHub', 'Bitbucket', 'Jira'],
  },
]
