export interface SkillItem {
  name: string;
  level: number;
  category: 'Languages' | 'Frontend' | 'Database' | 'Tools' | 'Core Concepts';
  note: string;
}

export interface ProjectItem {
  id: 'coffee-pos' | 'jesi-cosmetic';
  index: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  description: string;
  longDescription: string;
  technologies: string[];
  highlights: string[];
  role: string;
  context: string;
  liveUrl: string | null;
  githubUrl: string | null;
}

export interface EducationItem {
  period: string;
  institution: string;
  degree: string;
  status: string;
  location: string;
  description: string;
  coursework?: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  type: 'Work Experience' | 'Academic Practice';
  location: string;
  summary: string;
  responsibilities: string[];
}

export const PROFILE = {
  fullName: 'Siv Lita',
  shortName: 'Siv Lita',
  roleLine: 'IT Student & Aspiring Software Developer',
  typingRoles: [
    'IT Student',
    'Junior Software Developer',
    'Web Developer',
    'Java Programmer',
  ],
  university: 'Royal University of Phnom Penh (RUPP)',
  yearLevel: 'Second-Year Student',
  location: 'Phnom Penh, Cambodia',
  email: 'sivlyta86@gmail.com',
  phoneDisplay: '+855 96 477 8909',
  phoneRaw: '0964778909',
  telegramHandle: '0964778909',
  photoUrl: '/assets/aistudio/CV_photo_bcb28758.jpg',
  heroDescription:
    "I'm a passionate IT student at the Royal University of Phnom Penh, interested in software development, web technologies, and database management. I enjoy building creative digital solutions, solving problems, and continuously improving my technical skills.",
  aboutParagraphs: [
    "I am currently in my second year studying Information Technology at the Royal University of Phnom Penh (RUPP). My curiosity started with understanding how everyday software works, and has grown into a focused commitment to both frontend and backend development.",
    "Outside the classroom, hands-on experience working as a barista and service crew cashier taught me how real businesses track orders, manage inventory, and serve customers under pressure. That practical perspective directly shapes how I design useful software like my Java Swing Coffee Shop Management System.",
    "I enjoy learning new programming languages, sharpening my object-oriented thinking, and collaborating with classmates to turn coursework ideas into clean, dependable applications.",
  ],
  languages: [
    { name: 'Khmer', level: 'Native / Mother tongue' },
    { name: 'English', level: 'Intermediate (Speaking, Reading, Listening, Writing)' },
  ],
  creativeTools: ['Canva', 'CapCut', 'Adobe Premiere Pro', 'Microsoft Word, Excel & PowerPoint'],
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: null as string | null,
      placeholderNote: 'GitHub profile URL is not linked yet. Feel free to reach out by email or Telegram.',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: null as string | null,
      placeholderNote: 'LinkedIn profile URL is not linked yet. Feel free to reach out by email or Telegram.',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: null as string | null,
      placeholderNote: 'Facebook profile URL is not linked yet. Feel free to reach out by email or Telegram.',
    },
  ],
};

export const STATS = [
  { value: '2+', label: 'Years of Learning', detail: 'University IT & self-study' },
  { value: '5+', label: 'Technical Skills', detail: 'Java, PHP, SQL, Web & OOP' },
  { value: '2+', label: 'Academic Projects', detail: 'Desktop POS & E-Commerce' },
  { value: '2', label: 'Years Work Experience', detail: 'Cashier, Barista & Operations' },
];

export const SKILL_CATEGORIES = [
  'All',
  'Languages',
  'Frontend',
  'Database',
  'Tools',
  'Core Concepts',
] as const;

export type SkillFilter = (typeof SKILL_CATEGORIES)[number];

export const SKILLS: SkillItem[] = [
  {
    name: 'Java',
    level: 78,
    category: 'Languages',
    note: 'Core syntax, Swing GUIs, and object-oriented desktop applications',
  },
  {
    name: 'PHP',
    level: 70,
    category: 'Languages',
    note: 'Server-side scripting, forms, and dynamic web pages with MySQL',
  },
  {
    name: 'SQL',
    level: 74,
    category: 'Languages',
    note: 'Schema queries, joins, CRUD operations, and relational data design',
  },
  {
    name: 'HTML5',
    level: 85,
    category: 'Frontend',
    note: 'Semantic page structure, accessible forms, and responsive layouts',
  },
  {
    name: 'CSS3',
    level: 80,
    category: 'Frontend',
    note: 'Flexbox, Grid, typography hierarchy, and smooth UI transitions',
  },
  {
    name: 'JavaScript',
    level: 68,
    category: 'Frontend',
    note: 'DOM interaction, client-side validation, and modern ES6 fundamentals',
  },
  {
    name: 'MySQL',
    level: 74,
    category: 'Database',
    note: 'Table normalization, relationships, and local database administration',
  },
  {
    name: 'Database Management',
    level: 72,
    category: 'Database',
    note: 'Modeling entities for products, orders, menus, and transactions',
  },
  {
    name: 'Visual Studio Code',
    level: 84,
    category: 'Tools',
    note: 'Primary editor for HTML, CSS, JavaScript, and PHP projects',
  },
  {
    name: 'NetBeans',
    level: 78,
    category: 'Tools',
    note: 'IDE used to design and build Java Swing desktop software',
  },
  {
    name: 'Git & GitHub',
    level: 66,
    category: 'Tools',
    note: 'Version control basics, repositories, and coursework collaboration',
  },
  {
    name: 'XAMPP',
    level: 75,
    category: 'Tools',
    note: 'Local Apache & MariaDB/MySQL development environment for PHP apps',
  },
  {
    name: 'MySQL Workbench',
    level: 70,
    category: 'Tools',
    note: 'Visual ER diagrams, query testing, and schema inspection',
  },
  {
    name: 'Object-Oriented Programming',
    level: 80,
    category: 'Core Concepts',
    note: 'Encapsulation, inheritance, classes, and modular code organization',
  },
  {
    name: 'Data Structures & Algorithms',
    level: 68,
    category: 'Core Concepts',
    note: 'Arrays, lists, sorting, searching, and analytical problem breakdown',
  },
  {
    name: 'Problem Solving',
    level: 82,
    category: 'Core Concepts',
    note: 'Translating real-world workflows into logical application steps',
  },
  {
    name: 'Teamwork',
    level: 88,
    category: 'Core Concepts',
    note: 'Clear communication proven in university labs and busy retail shifts',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'coffee-pos',
    index: '01',
    title: 'Coffee Shop Management System',
    subtitle: 'Desktop Point-of-Sale & Order Application',
    year: '2025',
    category: 'Desktop Application',
    description:
      'A Java Swing desktop application designed to manage coffee shop orders, menu selections, quantities, and customer transactions.',
    longDescription:
      'Inspired by my real-world experience working as a barista and cashier at Kesorkol Coffee and Eatery, this Java Swing desktop application streamlines counter operations. Staff can pick beverages across categories, adjust drink quantities, review live subtotals and change due, and generate clear customer transaction summaries using clean object-oriented classes.',
    technologies: ['Java', 'Java Swing', 'OOP'],
    highlights: [
      'Interactive menu grid with drink selection and quantity controls',
      'Automatic calculation of order subtotal, discounts, and total balance',
      'Structured receipt summary panel for clear customer transactions',
      'Modular object-oriented architecture built and tested in NetBeans',
    ],
    role: 'Student Developer (Design, Logic & UI)',
    context: 'Academic Project · Royal University of Phnom Penh',
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'jesi-cosmetic',
    index: '02',
    title: 'JESI-COSMETIC Website',
    subtitle: 'Skincare E-Commerce Storefront',
    year: '2025',
    category: 'Web Application',
    description:
      'A skincare e-commerce website designed to showcase skincare products and provide a user-friendly shopping experience.',
    longDescription:
      'Built to explore full-stack web fundamentals with PHP and MySQL, JESI-COSMETIC presents skincare collections in an approachable storefront. It focuses on clear product photography layout, category browsing, organized product detail cards, and backend database connectivity managed locally via XAMPP and MySQL Workbench.',
    technologies: ['HTML', 'CSS', 'PHP', 'MySQL'],
    highlights: [
      'Responsive skincare product catalog with clean category browsing',
      'Structured PHP backend connecting product listings to a MySQL database',
      'User-friendly shopping experience focused on clarity and product readability',
      'Developed and tested locally with XAMPP and MySQL Workbench',
    ],
    role: 'Student Web Developer (Frontend & Database)',
    context: 'Academic Web Development Project · RUPP',
    liveUrl: null,
    githubUrl: null,
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2024 – Present',
    institution: 'Royal University of Phnom Penh (RUPP)',
    degree: "Bachelor's Degree in Information Technology",
    status: 'Second Year · Currently Studying',
    location: 'Phnom Penh, Cambodia',
    description:
      'Building a strong foundation in software engineering principles, structured programming, relational databases, and modern web technologies through lectures, lab assignments, and team projects.',
    coursework: [
      'Programming Fundamentals',
      'Object-Oriented Programming (Java)',
      'Database Management Systems (SQL)',
      'Web Development',
      'Data Structures and Algorithms',
    ],
  },
  {
    period: '2021 – 2023',
    institution: 'Prek Krabao High School',
    degree: 'BacII — National High School Diploma',
    status: 'Graduated',
    location: 'Prey Veng, Cambodia',
    description:
      'Completed upper secondary education and national BacII examination prior to pursuing Information Technology studies in Phnom Penh.',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2024 – 2025',
    role: 'Service Crew & Cashier',
    organization: 'GEGE Kitchen Cambodia',
    type: 'Work Experience',
    location: 'Phnom Penh',
    summary:
      'Managed high-paced customer service, accurate order handling, and daily financial closing procedures.',
    responsibilities: [
      'Processed customer orders and operated cashier point-of-sale workflows accurately',
      'Maintained clear, friendly communication with customers during peak hours',
      'Reconciled cash register shifts every evening with consistent attention to detail',
      'Participated in monthly inventory stock counts and reporting',
    ],
  },
  {
    period: '2023 – 2024',
    role: 'Barista & Cashier',
    organization: 'Kesorkol Coffee and Eatery',
    type: 'Work Experience',
    location: 'Phnom Penh',
    summary:
      'Combined specialty beverage craft with sales reporting and stock coordination—work that later inspired my Java Swing Coffee Shop Management System.',
    responsibilities: [
      'Prepared espresso and specialty beverages including Rosetta, Tulip, and Heart latte art',
      'Compiled daily, weekly, and monthly sales reports for store operations',
      'Tracked supply levels and submitted timely inventory stock requests',
      'Handled front-counter ordering and cashier transactions smoothly',
    ],
  },
  {
    period: '2024 – Present',
    role: 'IT Undergraduate & Project Collaborator',
    organization: 'Royal University of Phnom Penh',
    type: 'Academic Practice',
    location: 'Phnom Penh',
    summary:
      'Focused on practical lab coursework, building desktop and database-backed web applications while strengthening teamwork skills.',
    responsibilities: [
      'Developing Java Swing applications with NetBeans following object-oriented principles',
      'Building dynamic PHP & MySQL web projects using XAMPP and MySQL Workbench',
      'Practicing algorithmic thinking, debugging, and clean documentation alongside peers',
    ],
  },
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export function buildPlainTextResume(): string {
  const lines = [
    `${PROFILE.fullName.toUpperCase()}`,
    `${PROFILE.roleLine}`,
    `${PROFILE.university} | ${PROFILE.yearLevel}`,
    `Location: ${PROFILE.location}`,
    `Email: ${PROFILE.email} | Phone/Telegram: ${PROFILE.phoneDisplay}`,
    '',
    'PROFILE',
    PROFILE.heroDescription,
    '',
    'EDUCATION',
    ...EDUCATION.flatMap((edu) => [
      `${edu.institution} (${edu.period})`,
      `  ${edu.degree} — ${edu.status}`,
      edu.coursework ? `  Relevant Coursework: ${edu.coursework.join(', ')}` : '',
    ]).filter(Boolean),
    '',
    'TECHNICAL SKILLS',
    `  Languages: Java, PHP, SQL`,
    `  Frontend: HTML5, CSS3, JavaScript`,
    `  Database: MySQL, Database Management`,
    `  Tools: Visual Studio Code, NetBeans, Git & GitHub, XAMPP, MySQL Workbench`,
    `  Core: Object-Oriented Programming (OOP), Data Structures & Algorithms, Problem Solving, Teamwork`,
    `  Media & Office: ${PROFILE.creativeTools.join(', ')}`,
    '',
    'FEATURED ACADEMIC PROJECTS',
    ...PROJECTS.flatMap((p) => [
      `${p.title} (${p.year}) [${p.technologies.join(', ')}]`,
      `  ${p.description}`,
    ]),
    '',
    'EXPERIENCE & ACTIVITIES',
    ...EXPERIENCE.flatMap((e) => [
      `${e.role} — ${e.organization} (${e.period})`,
      ...e.responsibilities.map((r) => `  - ${r}`),
    ]),
    '',
    'LANGUAGES',
    ...PROFILE.languages.map((l) => `  - ${l.name}: ${l.level}`),
  ];
  return lines.join('\n');
}
