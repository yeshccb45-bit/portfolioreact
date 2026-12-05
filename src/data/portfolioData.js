import aiCert from '../assets/Ai workshop.jpg'
import internshipCert from '../assets/internship.jpg'
import iotCert from '../assets/Npteliot.jpg'

export const personalInfo = {
  name: 'Yeshwanth C',
  displayName: 'Yeshwanth C',
  shortName: 'Yeshwanth C',
  role: 'Software Developer | Full Stack Developer | Cloud Computing Enthusiast',
  intro:
    'I am a software developer passionate about building practical digital solutions using modern technologies. I enjoy developing full-stack applications, exploring cloud computing and working on technology-driven projects.',
  location: 'Bengaluru, India',
  coordinates: '12°58′ N · 77°35′ E',
  status: 'OPEN TO OPPORTUNITIES',
  email: 'yeshccb45@gmail.com',
  phone: '+91 6366704266',
  phoneHref: 'tel:+916366704266',
  github: 'https://github.com/yeshccb45-bit',
  linkedin: 'https://linkedin.com/in/yeshwanth-c1270',
  portfolioUrl: 'https://myportfolio-yesh1270.vercel.app',
  resumeHref: '/resume.pdf',
  resumeDownloadName: 'Yeshwanth_C_Resume.pdf',
}

export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]

export const heroSpecialties = [
  'Full-Stack Development',
  'Cloud Computing',
  'MERN Stack',
  'Artificial Intelligence',
]

export const aboutFacts = [
  { value: 'MCA', label: 'Currently Pursuing (2026–Present)' },
  { value: '8.48', label: 'BCA Cloud Computing CGPA' },
  { value: '1st', label: 'Tech Folks 2026 Hackathon' },
]

export const skillCategories = [
  {
    number: '01',
    title: 'Programming',
    iconKey: 'code',
    skills: ['C', 'C++', 'Java', 'Python'],
  },
  {
    number: '02',
    title: 'Web Development',
    iconKey: 'layout',
    skills: ['HTML', 'CSS', 'JavaScript', 'PHP'],
  },
  {
    number: '03',
    title: 'Frameworks',
    iconKey: 'server',
    skills: ['React.js', 'Node.js', 'Express.js'],
  },
  {
    number: '04',
    title: 'Databases',
    iconKey: 'database',
    skills: ['MySQL', 'MongoDB'],
  },
  {
    number: '05',
    title: 'Cloud',
    iconKey: 'cloud',
    skills: ['AWS (Basic)', 'Cloud Computing'],
  },
  {
    number: '06',
    title: 'IoT',
    iconKey: 'sparkles',
    skills: ['IoT Architecture', 'Sensors'],
  },
  {
    number: '07',
    title: 'Developer Tools',
    iconKey: 'terminal',
    skills: ['Git', 'GitHub', 'VS Code', 'Antigravity'],
  },
  {
    number: '08',
    title: 'Soft Skills',
    iconKey: 'users',
    skills: [
      'Problem Solving',
      'Analytical Thinking',
      'Teamwork',
      'Communication',
      'Time Management',
      'Attention to Detail',
    ],
  },
]

export const experiences = [
  {
    period: 'JUNE 2025 — AUGUST 2025',
    status: 'INTERNSHIP',
    role: 'Full Stack Developer Intern',
    company: 'Eduphoenix Solutions Pvt Ltd',
    description:
      'Engineered and deployed responsive full-stack web applications in an agile development environment across frontend, backend, APIs, and databases.',
    highlights: [
      'Developed responsive web applications using React.js and Node.js.',
      'Architected and implemented a full-stack hotel booking system with frontend–backend integration.',
      'Designed and integrated RESTful APIs with database management for reliable data processing.',
      'Collaborated with the team using Git and GitHub through code reviews and agile workflows.',
    ],
    tags: ['React.js', 'Node.js', 'RESTful APIs', 'MongoDB', 'Git & GitHub'],
  },
]

export const projects = [
  {
    title: 'SkillMorph – Resume & Career Alignment System',
    kind: 'MERN Stack Application',
    category: 'fullstack',
    description:
      'A MERN stack application for resume analysis and job matching using keyword extraction. Features ATS scoring against job descriptions, skill gap identification, and an actionable career insights dashboard.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    mark: 'SM',
    featured: true,
    previewType: 'platform',
  },
  {
    title: 'KrishiMitra – Multilingual Agri-Tech Platform',
    kind: 'Full-Stack Agriculture Platform',
    category: 'fullstack',
    description:
      'A full-stack agriculture platform enabling direct farmer-to-consumer marketplace trade, multilingual support, equipment sharing, price alerts, and an AI-powered farming assistant.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'AI Assistant'],
    mark: 'KM',
    featured: false,
    previewType: 'agritech',
  },
  {
    title: 'CMR VibeWaves',
    kind: 'Live Broadcasting Portal',
    category: 'web',
    description:
      'A dynamic web-based live broadcasting portal designed for real-time streaming and interaction, featuring user registration and content management.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    mark: 'VW',
    featured: false,
    previewType: 'broadcast',
  },
  {
    title: 'Bank Management System',
    kind: 'Command-Line Application',
    category: 'systems',
    description:
      'A command-line application for managing core banking operations including account creation, transactions, and record management backed by MySQL.',
    tags: ['JavaScript', 'PHP', 'MySQL CLI'],
    mark: 'BK',
    featured: false,
    previewType: 'cli',
  },
  {
    title: 'Access Control System',
    kind: 'Java Mini Project',
    category: 'systems',
    description:
      'A Java application implementing structured access control logic, role verification, and permission management.',
    tags: ['Java', 'OOP', 'Access Control'],
    mark: 'AC',
    featured: false,
    github: 'https://github.com/yeshccb45-bit/access-control-mini-project',
    previewType: 'security',
  },
]

export const educationList = [
  {
    period: '2026 — PRESENT',
    status: 'Currently Pursuing',
    title: 'Master of Computer Applications (MCA)',
    institution: 'East Point College of Higher Education, Bengaluru',
    isCurrent: true,
  },
  {
    period: '2023 — 2026',
    status: 'Completed',
    title: 'Bachelor of Computer Applications (Cloud Computing)',
    institution: 'CMR University, Bengaluru',
    result: 'CGPA: 8.48',
  },
  {
    period: 'JUN 2021 — APR 2023',
    status: 'Completed',
    title: 'Pre-University College (PCMC)',
    institution: 'Indranagar Composite PU College, Bengaluru',
    result: '87%',
  },
  {
    period: 'JUN 2020 — APR 2021',
    status: 'Completed',
    title: 'High School · 10th Standard',
    institution: "St Joseph's Indian High School, Bengaluru",
  },
]

export const communityInfo = {
  eyebrow: 'COMMUNITY & LANGUAGES',
  heading: 'Always in progress.',
  description:
    'Alongside academic coursework and hackathons, I actively participate in community service, technical workshops, and collaborative engineering.',
  hours: '120',
  hoursDetail: 'hours total: 90 community service + 30 community internship',
  languages: ['English', 'Hindi', 'Telugu', 'Tamil', 'Kannada'],
}

export const achievementsAndCerts = [
  {
    title: '1st Prize – SSCS Tech Folks 2026 Hackathon',
    issuer: 'CMR University',
    year: '2026',
    badge: 'HACKATHON WINNER',
    description:
      'Awarded 1st Prize at the SSCS Tech Folks 2026 Hackathon hosted by CMR University for building and presenting a practical technology solution.',
  },
  {
    image: internshipCert,
    title: 'Full Stack Developer Internship',
    issuer: 'Eduphoenix Solutions Pvt Ltd',
    year: '2025',
    description:
      'Completed a professional internship focusing on web application development using React.js, Node.js, and MongoDB.',
  },
  {
    image: aiCert,
    title: 'AI Workshop',
    issuer: 'Be10x',
    year: '2025',
    description:
      'Hands-on workshop covering Artificial Intelligence workflows, machine learning fundamentals, and applied AI tools.',
  },
  {
    image: iotCert,
    title: 'NPTEL IoT Certification',
    issuer: 'NPTEL (IIT)',
    year: '2024',
    description:
      'Successfully completed the NPTEL course on Internet of Things, covering IoT architecture, sensors, and cloud integration.',
  },
]
