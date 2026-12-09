export const NAV_LOGO = 'MTI';

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const HERO = {
  eyebrow: 'Full Stack Developer · Chennai',
  headingFirst: 'Mohammed Thoufic',
  headingSecond: 'Isham A S',
  lead: 'I build enterprise web applications for logistics, railway and ERP clients, from requirements and REST APIs to production releases and support.',
  primaryCta: { label: 'Get in touch', href: '#contact' },
  secondaryCta: { label: 'View experience', href: '#experience' },
  stats: [
    { value: '4+', target: 4, suffix: '+', label: 'Years building web apps' },
    { value: '95%+', target: 95, suffix: '%+', label: 'QA pass rate on first deployment' },
    { value: '3', target: 3, suffix: '', label: 'Live enterprise platforms' },
  ],
};

export const ABOUT = {
  eyebrow: 'About',
  headingPrefix: 'Frontend lead with ',
  headingHighlight: 'backend depth',
  paragraph:
    'Strong UI developer in React.js, TypeScript, JavaScript (ES6+) and Redux, with solid backend experience in .NET Core, ASP.NET Web API, C# and Node.js. I design REST APIs, work with SQL Server and PostgreSQL, and have owned a live production platform end to end.',
};

export const EXPERIENCE = {
  eyebrow: 'Experience',
  headingPrefix: "Where I've ",
  headingHighlight: 'shipped',
  entries: [
    {
      title: 'Software Engineer · Full Stack Developer (Frontend Lead)',
      meta: 'Ideassion Technology Solutions · Feb 2026 – Present · SRD Logistics Platform',
      bullets: [
        'Own end-to-end delivery of a live logistics and shipment tracking platform, from architecture to production releases.',
        'Build the React.js and TypeScript frontend on a reusable component library, with real-time REST API integration, error boundaries, retry logic and loading states.',
        'Develop REST endpoints and SQL database integration for shipment workflows, with incremental releases and no unplanned downtime.',
      ],
    },
    {
      title: 'Backend Developer',
      meta: 'Ideassion Technology Solutions · Nov 2025 – Jan 2026 · Buckman Platform',
      bullets: [
        'Maintained and extended C# / .NET Web API endpoints and business logic on a live enterprise platform.',
        'Diagnosed production defects across API and database layers and wrote optimised SQL for operational reporting modules.',
      ],
    },
    {
      title: 'Software Engineer',
      meta: 'Triton Tech Labs · May – Oct 2025 · Saudi Arabian Railways',
      bullets: [
        'Built real-time railway monitoring dashboards in React with REST API polling, state synchronisation and Recharts KPI visualisations.',
      ],
    },
    {
      title: 'Software Engineer',
      meta: 'Ideassion Technology Solutions · Oct 2022 – Apr 2025 · Nippon Group (Blaze, PDA, Wolfpack)',
      bullets: [
        'Delivered React, TypeScript and Redux modules, including reusable components, large-dataset reporting grids with filtering, sorting and pagination.',
        'Delivered complex frontend features within strict 2-week sprints, with a 95%+ QA pass rate on first deployment.',
      ],
    },
    {
      title: 'Frontend Developer Intern',
      meta: 'Ideassion Technology Solutions · Jun – Sep 2022 · GRC ERP, Valam',
      bullets: [
        'Built React.js UI modules and REST API integrations for live ERP codebases in an Agile/Scrum team.',
      ],
    },
  ],
};

export const SKILLS = {
  eyebrow: 'Skills',
  headingPrefix: 'Tools of the ',
  headingHighlight: 'trade',
  marquee: [
    'React.js',
    'TypeScript',
    'JavaScript ES6+',
    'Redux',
    'Redux Saga',
    'React Hooks',
    '.NET Core',
    'ASP.NET Web API',
    'C#',
    'Node.js',
    'REST APIs',
    'SQL Server',
    'PostgreSQL',
    'Tailwind CSS',
    'Azure DevOps',
    'CI/CD',
  ],
  groups: [
    {
      title: 'Frontend',
      items: [
        'React.js',
        'TypeScript',
        'JavaScript ES6+',
        'Redux',
        'Redux Saga',
        'React Hooks',
        'Context API',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'Vite',
      ],
    },
    {
      title: 'Backend',
      items: ['.NET Core', 'ASP.NET Web API', 'C#', 'Node.js', 'Express.js', 'REST APIs'],
    },
    {
      title: 'Database',
      items: ['SQL Server', 'PostgreSQL', 'MySQL', 'Query Optimisation'],
    },
    {
      title: 'Tools & Process',
      items: [
        'Git',
        'GitHub',
        'Azure DevOps',
        'CI/CD',
        'Postman',
        'Agile / Scrum',
        'Code Reviews',
      ],
    },
  ],
};

export const EDUCATION = {
  eyebrow: 'Education & Certifications',
  headingPrefix: 'Learning, ',
  headingHighlight: 'continuously',
  cards: [
    {
      title: 'Master of Computer Applications (MCA)',
      subtitle: 'MEASI Institute of Information Technology, Chennai · 2020 – 2022',
    },
    {
      title: 'B.Sc. Computer Science',
      subtitle: 'The New College, Chennai · 2017 – 2020',
    },
    {
      title: 'Certifications',
      items: [
        'C# Certification (FreeCodeCamp)',
        'Critical Thinking in the AI Era (HP LIFE)',
        'Information Security Assessment (Ideassion)',
      ],
    },
  ],
};

export const CONTACT = {
  eyebrow: 'Contact',
  headingPrefix: "Let's build something ",
  headingHighlight: 'solid',
  links: [
    {
      label: 'mohammedthouficishamas@gmail.com',
      href: 'mailto:mohammedthouficishamas@gmail.com',
      external: false,
    },
    {
      label: '+91 79049 09219',
      href: 'tel:+917904909219',
      external: false,
    },
    {
      label: 'linkedin.com/in/mohammed-thoufic-isham-a-s-399533205',
      href: 'https://www.linkedin.com/in/mohammed-thoufic-isham-a-s-399533205/',
      external: true,
    },
  ],
};

export const FOOTER_TEXT =
  '© Mohammed Thoufic Isham A S · Built with React, Three.js and Tailwind CSS';
