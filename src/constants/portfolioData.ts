import type {
  ExperienceItem,
  HackathonItem,
  LeadershipItem,
  PortfolioProfile,
  ProjectItem,
  SkillCategory,
} from '@/types/portfolio';

export const PORTFOLIO_PROFILE: PortfolioProfile = {
  name: 'Pranav Hari SRM',
  shortName: 'PRANAV HARI',
  tagline: 'Turning Ideas Into Reality.',
  primaryRoles: 'Frontend Developer | Full Stack Developer',
  roles: [
    'Frontend Developer',
    'Full Stack Developer',
    'Software Developer',
    'Web Developer',
  ],
  location: 'Tiruchirappalli, Tamil Nadu, India',
  education: 'B.Sc. Computer Science',
  college: 'Bishop Heber College',
  currentYear: '3rd Year',
  expectedGraduation: '2027',
  experience: '2 Years of Hands-on Development',
  bio: [
    'I am a 3rd-year B.Sc. Computer Science student at Bishop Heber College in Tiruchirappalli, Tamil Nadu, India, with two years of hands-on development experience.',
    'My work centers on frontend engineering, modern web technologies, interactive digital experiences, and full-stack web applications built with clean architecture and purposeful motion.',
  ],
  contact: {
    email: 'pranav2007ram@gmail.com',
    github: 'https://github.com/pranavhari007',
    githubUsername: 'pranavhari007',
    instagram: 'https://www.instagram.com/pranavhari007_/',
    whatsapp: '+91 9842351709',
    whatsappHref: 'https://wa.me/919842351709',
  },
};

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    items: [
      { name: 'HTML5', category: 'frontend', approxEstimate: 92 },
      { name: 'CSS3', category: 'frontend', approxEstimate: 90 },
      { name: 'JavaScript', category: 'frontend', approxEstimate: 88 },
      { name: 'React.js', category: 'frontend', approxEstimate: 88 },
      { name: 'Tailwind CSS', category: 'frontend', approxEstimate: 90 },
      { name: 'Vite', category: 'frontend', approxEstimate: 84 },
      { name: 'TypeScript', category: 'frontend', approxEstimate: 82 },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    items: [
      { name: 'Node.js', category: 'backend', approxEstimate: 78 },
      { name: 'Express.js', category: 'backend', approxEstimate: 78 },
      { name: 'PHP', category: 'backend', approxEstimate: 75 },
    ],
  },
  {
    id: 'programming',
    label: 'Programming',
    items: [
      { name: 'Python', category: 'programming', approxEstimate: 78 },
      { name: 'C', category: 'programming', approxEstimate: 74 },
      { name: 'Java', category: 'programming', approxEstimate: 74 },
      { name: 'Dart', category: 'programming', approxEstimate: 70 },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    items: [
      { name: 'MySQL', category: 'databases', approxEstimate: 80 },
      { name: 'MongoDB', category: 'databases', approxEstimate: 82 },
    ],
  },
  {
    id: 'animation',
    label: 'Animation',
    items: [
      { name: 'GSAP', category: 'animation', approxEstimate: 84 },
      { name: 'Framer Motion', category: 'animation', approxEstimate: 80 },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    items: [
      { name: 'Git', category: 'tools', approxEstimate: 84 },
      { name: 'GitHub', category: 'tools', approxEstimate: 86 },
    ],
  },
];

export const ALL_SKILLS = SKILL_CATEGORIES.flatMap((category) => category.items);

export const EXPERIENCE_TIMELINE: readonly ExperienceItem[] = [
  {
    id: 'media-wave-internship',
    role: 'Web Development Intern',
    organization: 'Media Wave Technologies',
    location: 'Tiruchirappalli',
    year: '2026',
    status: 'Successfully completed',
    project: 'Online Feedback Collection System',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL', 'XAMPP', 'phpMyAdmin'],
  },
];

export const LEADERSHIP_EXPERIENCE: readonly LeadershipItem[] = [
  {
    id: 'placement-ambassador',
    role: 'Placement Ambassador',
    institution: 'Bishop Heber College',
    period: 'B.Sc. Computer Science',
  },
];

export const HACKATHONS: readonly HackathonItem[] = [
  {
    id: 'sih-2026',
    event: 'SIH 2026',
    title: 'Multi-Vendor DVR/NVR Forensic Analysis Tool',
    problemStatementId: '26150',
    category: 'Software',
    status: 'Participated in SIH submission',
  },
  {
    id: 'boot-quest-2k26',
    event: 'Boot Quest / Boot Fest 2K26',
    title: 'Boot Quest / Boot Fest 2K26',
    status: 'Participated',
  },
];

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'playnow',
    number: '01',
    title: 'PLAYNOW',
    description: 'Sports turf and court booking platform.',
    role: 'Frontend Developer & UI/UX Designer',
    status: 'Live product with ongoing feature development',
    features: [
      'Venue discovery',
      'Sports turf and court booking',
      'Multiple slot booking',
      'Advance payments',
      'Open Matches',
      'Player discovery',
      'Match hosting',
      'Booking management',
    ],
    technologies: ['React.js', 'Tailwind CSS', 'UI/UX Design', 'JavaScript'],
    liveUrl: 'https://www.playnowarena.in',
    accent: '#FF6B35',
  },
  {
    id: 'air-string',
    number: '02',
    title: 'AIR STRING',
    description: 'Interactive air-gesture music experience.',
    status: 'Live interactive web experience',
    features: [
      'MediaPipe real-time hand tracking',
      'Canvas visual effects',
      'Interactive audio feedback',
      'Performance optimizations',
    ],
    technologies: ['MediaPipe', 'HTML5 Canvas', 'Web Audio', 'JavaScript'],
    liveUrl: 'https://air-string-pi.vercel.app/',
    accent: '#FF3030',
  },
  {
    id: 'knowu',
    number: '03',
    title: 'KNOWU',
    description: 'Aptitude mock-test platform.',
    status: 'Completed project',
    features: [
      'Student authentication',
      'Question bank',
      'Mock tests',
      'Test attempts',
      'Student analytics',
      'MongoDB backend',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/pranavhari007/know-u',
    liveUrl: 'https://know-u-three.vercel.app/',
    accent: '#FF6B35',
  },
  {
    id: 'dependency-task-system',
    number: '04',
    title: 'DEPENDENCY TASK SYSTEM',
    description:
      'MERN-based dependency management system featuring a Creator and Executor workflow.',
    status: 'Completed project',
    features: [
      'Creator and Executor workflow',
      'JWT authentication',
      'Role-based access control',
      'Task dependency management',
      'React frontend',
      'Tailwind CSS',
      'MongoDB',
    ],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT', 'Tailwind CSS'],
    githubUrl: 'https://github.com/pranavhari007/dependency-task-system',
    accent: '#FF3030',
  },
  {
    id: 'todolist',
    number: '05',
    title: 'TODOLIST',
    description: 'Task management application focused on clean daily task execution.',
    status: 'Completed project',
    features: [
      'Add tasks',
      'Edit tasks',
      'Delete tasks',
      'Complete tasks',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    accent: '#FF6B35',
  },
];
