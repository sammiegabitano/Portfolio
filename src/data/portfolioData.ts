export interface SkillItem {
  name: string;
  category: 'Front End' | 'Backend' | 'Other Skills';
  summary: string;
}

export interface ProjectItem {
  id: 'lpmas' | 'sha-fd' | 'todo-list';
  code: string;
  title: string;
  fullTitle: string;
  category: 'IoT & Systems' | 'GeoMapping' | 'Web App';
  role: string;
  location: string;
  year: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  stack: string[];
  imagePath?: string;
  imageAlt?: string;
  hasInteractiveDemo?: boolean;
}

export interface EducationItem {
  period: string;
  program: string;
  institution: string;
  location: string;
  level: string;
  status: string;
  emblemPath?: string;
  emblemAlt?: string;
}

export const PROFILE = {
  name: 'Samantha L. Gabitano',
  shortName: 'Samantha Gabitano',
  role: 'Student & Project Manager',
  degree: '4th Year · BS in Information Technology',
  location: 'Sankanan, Manolo Fortich, Bukidnon',
  email: 'samanthagabitano015@gmail.com',
  motto: '∇𝕍𝕀𝕀 ∆𝕍𝕀𝕀𝕀',
  aboutParagraphs: [
    "I'm a 4th-year Bachelor of Science in Information Technology student at Northern Bukidnon State College, born and raised in Sankanan, Manolo Fortich, Bukidnon.",
    'As a student and project manager, I enjoy organizing group projects, creating clean web pages, and working with classmates to build simple and helpful applications.',
  ],
  portraitPath:
    '/assets/aistudio/829362584_2408365266357899_3449920686050526101_n__1_-removebg-preview_3d3f7d6c.png',
  hayagEmblemPath:
    '/assets/aistudio/775374425_37771005789213277_7925855005269244136_n_229c74f8.png',
  shafdEmblemPath:
    '/assets/aistudio/Gemini_Generated_Image_2d07d133.jpeg',
} as const;

export const WHAT_IM_DOING = [
  {
    id: 'frontend',
    title: 'Front End Development',
    description:
      'Building simple, responsive websites using HTML, CSS, JavaScript, and Bootstrap.',
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    description:
      'Working with Node.js, Supabase, and MariaDB to store and organize project data.',
  },
  {
    id: 'pm',
    title: 'Project Management',
    description:
      'Coordinating team tasks, timelines, and documentation for school and capstone projects.',
  },
  {
    id: 'hardware',
    title: 'Hardware & Networking',
    description:
      'Basic networking setup, computer hardware checks, and everyday troubleshooting.',
  },
] as const;

export const HERO_HIGHLIGHTS = [
  {
    value: '4th Year',
    label: 'BS Information Technology',
  },
  {
    value: '03',
    label: 'Featured Systems & Apps',
  },
  {
    value: '10',
    label: 'Technical & Ops Skills',
  },
  {
    value: '2010–Present',
    label: 'Bukidnon Academic Journey',
  },
] as const;

export const SKILLS: SkillItem[] = [
  // Front End
  {
    name: 'HTML & CSS',
    category: 'Front End',
    summary: 'Semantic page architecture, responsive layouts, and clean editorial styling.',
  },
  {
    name: 'JavaScript',
    category: 'Front End',
    summary: 'Interactive client-side logic, DOM state management, and web application workflows.',
  },
  {
    name: 'Bootstrap',
    category: 'Front End',
    summary: 'Rapid grid systems, accessible UI components, and consistent mobile-first layouts.',
  },
  // Backend
  {
    name: 'Node.js',
    category: 'Backend',
    summary: 'Server-side JavaScript runtimes, API endpoints, and IoT telemetry data routing.',
  },
  {
    name: 'Supabase',
    category: 'Backend',
    summary: 'Managed Postgres storage, real-time subscriptions, and structured application data.',
  },
  {
    name: 'MariaDB',
    category: 'Backend',
    summary: 'Relational database modeling, SQL querying, and persistent record management.',
  },
  // Other Skills
  {
    name: 'Canva',
    category: 'Other Skills',
    summary: 'Visual presentation decks, project branding assets, and clear documentation layouts.',
  },
  {
    name: 'Excel',
    category: 'Other Skills',
    summary: 'Project scheduling, resource tracking, structured spreadsheets, and reporting.',
  },
  {
    name: 'Networking Basic',
    category: 'Other Skills',
    summary: 'IP addressing, local connectivity setup, and device communication troubleshooting.',
  },
  {
    name: 'Computer Hardware & Troubleshooting',
    category: 'Other Skills',
    summary: 'Component diagnostics, system assembly, peripheral setup, and fault isolation.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'lpmas',
    code: 'Project 01',
    title: 'LPMAS',
    fullTitle:
      'LPMAS: An IoT-Based Light Pollution Monitoring and Alert System for Greenhouse Floriculture in Sankanan, Manolo Fortich, Bukidnon.',
    category: 'IoT & Systems',
    role: 'Project Manager & Systems Lead',
    location: 'Sankanan, Manolo Fortich, Bukidnon',
    year: 'Capstone Research',
    summary:
      'An IoT-driven environmental monitoring platform designed to protect photoperiod-sensitive greenhouse flowers in Sankanan from stray artificial night lighting.',
    problem:
      'Commercial floriculture crops rely on strict dark-period cycles to bloom predictably. Unmonitored external artificial light intrusion around greenhouses disrupts flowering schedules and crop quality.',
    solution:
      'Coordinated hardware sensor integration and a web monitoring dashboard that tracks ambient nighttime lux levels inside Sankanan greenhouses and triggers timely alerts when light thresholds are exceeded.',
    highlights: [
      'Led project timelines, milestone tracking, and team task coordination as Project Manager.',
      'Structured real-time sensor threshold monitoring and alert logs for greenhouse growers.',
      'Bridged hardware troubleshooting with web-based telemetry visualization.',
    ],
    stack: ['IoT Light Sensors', 'Node.js', 'JavaScript', 'HTML & CSS', 'Database Logging'],
  },
  {
    id: 'sha-fd',
    code: 'Project 02',
    title: 'SHA-FD',
    fullTitle:
      'SHA-FD: A GeoMapping for Local Farmers Market and Fruit stand near Syre Highway',
    category: 'GeoMapping',
    role: 'Project Manager & Frontend Builder',
    location: 'Syre Highway, Bukidnon',
    year: 'Community Web Project',
    summary:
      'A location-aware web mapping directory helping commuters and local residents discover fresh produce stalls, farmers markets, and roadside fruit stands along Syre Highway.',
    problem:
      'Travelers and local buyers often miss seasonal fruit stands and small-scale farmers markets along Syre Highway due to limited online visibility and scattered location information.',
    solution:
      'Organized and built an interactive geo-mapping interface highlighting verified vendor pins, market categories, and clear route references near Syre Highway.',
    highlights: [
      'Managed feature scope, community vendor mapping structure, and UI layout.',
      'Designed clear visual identity and map pin organization for roadside fruit stands.',
      'Built responsive browser access for mobile travelers along Bukidnon routes.',
    ],
    stack: ['HTML & CSS', 'JavaScript', 'Bootstrap', 'GeoMapping', 'Supabase'],
    imagePath: PROFILE.shafdEmblemPath,
    imageAlt: 'SHA-FD Geo-Mapping for Local Farmers Market and Fruit Stand Near Syre Highway emblem',
  },
  {
    id: 'todo-list',
    code: 'Project 03',
    title: 'To - Do List',
    fullTitle: 'To - Do List: Interactive Task & Project Action Tracker',
    category: 'Web App',
    role: 'Developer & Designer',
    location: 'Web Application',
    year: 'Frontend Build',
    summary:
      'A focused, responsive task management web application built with HTML, CSS, and JavaScript to organize daily study deliverables and project milestones.',
    problem:
      'Coordinating academic coursework alongside team project deliverables requires a distraction-free checklist with instant status filtering and zero setup friction.',
    solution:
      'Implemented a clean browser-based task tracker supporting instant task creation, completion toggles, active/completed filtering, and persistent local browser storage.',
    highlights: [
      'Clean state updates for adding, completing, filtering, and clearing tasks.',
      'Persistent browser storage so tasks remain saved across page reloads.',
      'Interactive live demo available directly inside this portfolio.',
    ],
    stack: ['HTML & CSS', 'JavaScript', 'LocalStorage', 'Responsive UI'],
    hasInteractiveDemo: true,
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2023 – Present',
    program: 'Bachelor of Science in Information Technology',
    institution: 'Northern Bukidnon State College',
    location: 'Manolo Fortich, Bukidnon',
    level: 'Tertiary · 4th Year Student',
    status: 'Current Program',
    emblemPath: PROFILE.hayagEmblemPath,
    emblemAlt: 'HAYAG Northern Bukidnon State College emblem',
  },
  {
    period: '2021 – 2023',
    program: 'Information and Communication Technology',
    institution: 'Asian Business Cabletow Cooperative Academy',
    location: 'Senior High School Track',
    level: 'Senior High School',
    status: 'Completed',
  },
  {
    period: '2017 – 2021',
    program: 'Junior High School',
    institution: 'Sankanan, Manolo Fortich, Bukidnon',
    location: 'Sankanan, Manolo Fortich, Bukidnon',
    level: 'Secondary Education',
    status: 'Completed',
  },
  {
    period: '2010 – 2017',
    program: 'Elementary',
    institution: 'Sankanan, Manolo Fortich, Bukidnon',
    location: 'Sankanan, Manolo Fortich, Bukidnon',
    level: 'Primary Education',
    status: 'Completed',
  },
];
