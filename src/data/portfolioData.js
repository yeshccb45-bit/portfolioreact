import aiCert from '../assets/Ai workshop.jpg'
import internshipCert from '../assets/internship.jpg'
import iotCert from '../assets/Npteliot.jpg'

export const personalInfo = {
  name: 'Yeshwanth C',
  shortName: 'yeshwanth',
  role: 'Full Stack Web Developer & Cloud Enthusiast',
  location: 'Bengaluru, India',
  coordinates: '12°58′ N · 77°35′ E',
  status: 'OPEN TO OPPORTUNITIES',
  email: 'yeshccb45@gmail.com',
  phone: '+91 6366704266',
  phoneHref: 'tel:+916366704266',
  github: 'https://github.com/yeshccb45-bit',
  linkedin: 'https://www.linkedin.com/in/yeshwanth-c1270/',
  resumeHref: 'mailto:yeshccb45@gmail.com?subject=Resume%20request',
}

export const navigation = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const heroSpecialties = [
  'Full-Stack Development',
  'Cloud Computing',
  'Artificial Intelligence',
]

export const aboutFacts = [
  { value: '8.48', label: 'BCA CGPA' },
  { value: 'MCA', label: 'East Point College' },
  { value: '120+', label: 'Community & Intern Hours' },
]

export const skillCategories = [
  {
    number: '01',
    title: 'Programming Languages',
    iconKey: 'code',
    skills: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'PHP'],
  },
  {
    number: '02',
    title: 'Frontend Development',
    iconKey: 'layout',
    skills: ['HTML', 'CSS', 'React.js', 'Next.js'],
  },
  {
    number: '03',
    title: 'Backend Development',
    iconKey: 'server',
    skills: ['Node.js', 'Express.js', 'PHP', 'REST APIs'],
  },
  {
    number: '04',
    title: 'Databases',
    iconKey: 'database',
    skills: ['SQL', 'PostgreSQL', 'MongoDB', 'MySQL', 'DBMS'],
  },
  {
    number: '05',
    title: 'Cloud Computing',
    iconKey: 'cloud',
    skills: ['AWS (Basic)', 'Cloud Fundamentals', 'IoT Architecture', 'Sensors'],
  },
  {
    number: '06',
    title: 'Developer Tools',
    iconKey: 'terminal',
    skills: ['Vite', 'Command Line', 'Deployment Basics'],
  },
  {
    number: '07',
    title: 'AI & Emerging Tech',
    iconKey: 'sparkles',
    skills: ['Artificial Intelligence', 'Machine Learning', 'Neural Networks'],
  },
  {
    number: '08',
    title: 'Ways of Working',
    iconKey: 'users',
    skills: [
      'Time Management',
      'Communication',
      'Team Collaboration',
      'Problem Solving',
      'Adaptability',
    ],
  },
]

export const experiences = [
  {
    period: 'JUN — AUG 2025',
    status: 'INTERNSHIP',
    role: 'Full Stack Developer Intern',
    company: 'Eduphoenix Solutions Pvt Ltd',
    description:
      'Built web application features and worked across the frontend and backend in a collaborative agile environment.',
    highlights: [
      'Developed web applications using React.js and Node.js.',
      'Built a hotel booking system with frontend–backend integration.',
      'Collaborated with the team through code reviews and agile workflows.',
      'Worked with APIs, databases, and deployment basics.',
    ],
    tags: ['React.js', 'Node.js', 'APIs', 'MongoDB'],
  },
]

export const projects = [
  {
    title: 'SkillMorph',
    kind: 'Learning Platform',
    description:
      'A professional platform designed to empower users with skill-building pathways. Features a modern UI, roadmap tracking, and production-ready architecture.',
    tags: ['React', 'Node.js', 'MongoDB', 'Vite'],
    mark: 'SM',
    featured: true,
    github: 'https://github.com/yeshccb45-bit',
    previewType: 'platform',
  },
  {
    title: 'CMR VibeWaves',
    kind: 'Live Broadcasting',
    description:
      'A dynamic web-based live broadcasting portal designed for real-time streaming and interaction. Features user registration and content management.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    mark: 'VW',
    featured: false,
    github: 'https://github.com/yeshccb45-bit',
    previewType: 'broadcast',
  },
  {
    title: 'Bank Management System',
    kind: 'Command-Line Application',
    description:
      'A command-line application for managing core banking operations. Implements account creation, transactions, and record management with MySQL.',
    tags: ['JavaScript', 'PHP', 'MySQL CLI', 'CLI'],
    mark: 'BK',
    featured: false,
    github: 'https://github.com/yeshccb45-bit',
    previewType: 'cli',
  },
  {
    title: 'Access Control System',
    kind: 'Java Application',
    description:
      'A Java mini-project implementing structured access control logic, role verification, and permission handling.',
    tags: ['Java', 'OOP', 'Access Control'],
    mark: 'AC',
    featured: false,
    github: 'https://github.com/yeshccb45-bit/access-control-mini-project',
    previewType: 'security',
  },
]

export const educationList = [
  {
    period: 'PRESENT',
    title: 'Master of Computer Applications (MCA)',
    detail: 'Currently Pursuing',
    institution: 'East Point College of Higher Education, Bengaluru',
  },
  {
    period: 'JUL 2023 — 2026',
    title: 'Bachelor of Computer Applications',
    detail: 'Specialization in Cloud Computing',
    institution: 'CMR University, Bengaluru',
    result: 'CGPA: 8.48',
  },
  {
    period: 'JUN 2021 — APR 2023',
    title: 'Pre-University College (PCMC)',
    institution: 'Indranagar Composite PU College, Bengaluru',
  },
  {
    period: 'JUN 2020 — APR 2021',
    title: 'High School · 10th Standard',
    institution: "St Joseph's Indian High School, Bengaluru",
  },
]

export const communityInfo = {
  eyebrow: 'LEARNING & COMMUNITY',
  heading: 'Always in progress.',
  description:
    'From AI workshops and IoT study to giving back in my community, I believe the best learning happens by staying curious and getting involved.',
  hours: '120',
  hoursDetail: 'hours total: 90 community service + 30 community internship',
  languages: ['English', 'Hindi', 'Telugu', 'Tamil', 'Kannada'],
}

export const certifications = [
  {
    image: aiCert,
    title: 'AI Workshop Participation',
    issuer: 'Organized by Be10x',
    year: '2025',
    description:
      'Gained hands-on experience in Artificial Intelligence concepts, including machine learning and neural networks. Collaborated with peers on real-world AI projects.',
  },
  {
    image: internshipCert,
    title: 'Full Stack Developer Internship',
    issuer: 'Eduphoenix Solutions Pvt Ltd',
    year: '2025',
    description:
      'Completed a professional internship focusing on web application development using React, Node.js, and MongoDB. Contributed to live client projects.',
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
