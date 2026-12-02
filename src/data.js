import {
  SiHtml5, SiCss, SiJavascript, SiReact, SiNodedotjs, SiExpress, SiMongodb,
  SiMysql, SiSqlite, SiSpringboot, SiHibernate, SiPython, SiGit, SiGithub,
  SiApachemaven, SiEclipseide, SiSwagger, SiPostman, SiLinux, SiJsonwebtokens,
  SiQt, SiGnubash,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa'

export const profile = {
  name: 'Lungelo Brian Mhlongo',
  shortName: 'Lungelo Mhlongo',
  title: 'Junior Backend Developer',
  tagline: 'Java · Spring Boot · Python · REST APIs · SQL',
  location: 'Sandton, Johannesburg, South Africa',
  email: 'Brianlungelo1@gmail.com',
  phone: '066 148 0091',
  phoneHref: 'tel:+27661480091',
  github: 'https://github.com/Lungelo9723',
  linkedin: 'https://www.linkedin.com/in/lungelo-mhlongo-4a78b1187/',
  cv: './Lungelo_Mhlongo_CV.pdf',
}

export const stats = [
  { value: '#1', label: 'Ranked of 24 students in the bootcamp' },
  { value: '2', label: 'Programmes completed' },
  { value: '5', label: 'Projects built' },
  { value: '4+', label: 'Years in client-facing roles' },
]

export const about = [
  "I'm a junior backend developer with a strong foundation in Java, Spring Boot, Python and REST API development. I completed the Stellenbosch University Full Stack Web & Software Engineering bootcamp, in partnership with HyperionDev, with a 100% average. I've also completed the coursework for the accredited Python Programmer Skills Programme, with the final assessment (FISA) to be completed in January, and the Linux Foundation's Introduction to Linux course.",
  "I'm now completing the Board Infinity Full Stack Java & Spring Boot specialisation on Coursera, focused on deploying and scaling Spring Boot applications on AWS, while building a portfolio of real-world projects on GitHub.",
  'Before software, I worked in hospitality, from waiter to restaurant manager. It taught me to communicate clearly, stay calm under pressure and work as part of a team, all of which I bring to collaborative development.',
]

export const facts = [
  ['Based in', 'Sandton, Johannesburg'],
  ['Focus', 'Backend development'],
  ['Languages', 'English, Siswati, Tswana, Zulu'],
  ['Currently', 'Learning Spring Boot on AWS'],
]

export const skillGroups = [
  {
    title: 'Backend',
    items: [
      { name: 'Java', icon: FaJava },
      { name: 'Spring Boot', icon: SiSpringboot },
      { name: 'Hibernate', icon: SiHibernate },
      { name: 'Python', icon: SiPython },
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express', icon: SiExpress },
    ],
  },
  {
    title: 'Databases',
    items: [
      { name: 'MySQL', icon: SiMysql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'SQLite', icon: SiSqlite },
    ],
  },
  {
    title: 'Frontend',
    items: [
      { name: 'React', icon: SiReact },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'HTML', icon: SiHtml5 },
      { name: 'CSS', icon: SiCss },
      { name: 'PyQt5', icon: SiQt },
    ],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Maven', icon: SiApachemaven },
      { name: 'Eclipse', icon: SiEclipseide },
      { name: 'Postman', icon: SiPostman },
      { name: 'Swagger', icon: SiSwagger },
      { name: 'Linux', icon: SiLinux },
      { name: 'Bash', icon: SiGnubash },
    ],
  },
]

export const concepts = [
  'REST APIs',
  'MVC architecture',
  'Microservices',
  'JWT authentication',
  'Spring Security',
  'Spring Data JPA',
  'OOP',
  'CI/CD fundamentals',
]

export const projects = [
  {
    title: 'Maintenance Management App',
    subtitle: 'Full-stack MERN application',
    status: 'Completed',
    description:
      'A RESTful API backend with a React frontend for managing maintenance jobs.',
    points: [
      'Job creation and status filtering',
      'Batch updates',
      'Soft-delete archiving',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    link: 'https://github.com/Lungelo9723/maintenance-app',
    featured: true,
  },
  {
    title: 'React Auth To-Do App',
    subtitle: 'Secure full-stack application',
    status: 'Completed',
    description:
      'A to-do application with a proper authentication layer rather than a simple front-end login.',
    points: [
      'JWT authentication',
      'Role-based access control',
      'Custom Express middleware',
    ],
    tech: ['React', 'JWT', 'Express', 'MongoDB'],
    link: 'https://github.com/Lungelo9723/react-auth-todo-app',
  },
  {
    title: 'Spotify SQL Capstone',
    subtitle: 'Data analysis project',
    status: 'Completed',
    description:
      'SQL analysis of streaming history to surface insights about user listening behaviour.',
    points: [
      'Listening behaviour analysis',
      'Optimised queries',
      'Pattern identification',
    ],
    tech: ['SQL', 'MariaDB'],
    link: 'https://github.com/Lungelo9723/spotify-sql-capstone',
  },
  {
    title: 'FoodQuick',
    subtitle: 'Food ordering system',
    status: 'Completed',
    description:
      'A Java food ordering system that applies object-oriented design principles and object management.',
    points: ['OOP principles', 'Object management'],
    tech: ['Java', 'OOP'],
    link: 'https://github.com/Lungelo9723/FoodQuick',
  },
  {
    title: 'ShopFlow',
    subtitle: 'E-Commerce REST API',
    status: 'Early prototype',
    description:
      'A Spring Boot backend started as a hands-on way to practise MVC architecture, Spring Data JPA and MySQL.',
    points: ['MVC structure with Spring Data JPA and MySQL', 'Version-controlled with Git'],
    tech: ['Java', 'Spring Boot', 'Spring Data JPA', 'MySQL'],
    link: 'https://github.com/Lungelo9723/shopflow',
  },
]

export const education = [
  {
    title: 'Full Stack Web & Software Engineering',
    org: 'Stellenbosch University × HyperionDev',
    period: 'Aug 2025 – Nov 2026',
    status: 'Completed · 100% average',
    detail: 'Java, JavaScript, React, Node.js, Express, MongoDB, SQL and Git.',
  },
  {
    title: 'Python Programmer Skills Programme',
    org: 'Stellenbosch University × HyperionDev (accredited)',
    period: 'Coursework completed Nov 2026',
    status: 'Final assessment (FISA) in January 2027',
    detail:
      'Object-oriented programming, algorithms, file handling and exception handling in Python. Coursework is complete; the Final Integrated Supervised Assessment is scheduled for January, with the exact date still to be confirmed.',
  },
  {
    title: 'Full Stack Java Dev with Spring & Spring Boot',
    org: 'Board Infinity × Coursera',
    period: 'Apr 2026 – Present',
    status: 'In progress',
    detail:
      'Course 1: Spring Boot & MVC (done) · Course 2: Microservices & System Design (done) · Course 3: Deploying & Scaling on AWS (in progress).',
  },
  {
    title: 'Introduction to Linux (LFS101)',
    org: 'The Linux Foundation',
    period: 'Apr 2026',
    status: 'Completed',
    detail:
      'Command line, Bash scripting, text manipulation, networking and local security principles.',
  },
  {
    title: 'National Senior Certificate',
    org: 'Suikerland Secondary School · Mahlatsi Secondary School',
    period: '2011 – 2015',
    status: 'Completed',
    detail: '',
  },
]

export const certificates = [
  {
    title: 'Full Stack Web & Software Engineering',
    issuer: 'Stellenbosch University × HyperionDev',
    id: 'LM25080018811-8242',
    date: 'Nov 2026',
  },
  {
    title: 'Python Programmer Skills Programme',
    issuer: 'Stellenbosch University × HyperionDev',
    id: 'Final assessment pending',
    date: 'Jan 2027',
  },
  {
    title: 'Introduction to Linux (LFS101)',
    issuer: 'The Linux Foundation',
    id: 'LF-2p0gqswq4r',
    date: 'Apr 2026',
  },
  {
    title: 'Spring Boot Specialisation (Courses 1 & 2)',
    issuer: 'Board Infinity × Coursera',
    id: 'In progress',
    date: 'Apr 2026 – Present',
  },
]

export const experience = [
  {
    role: 'Waiter',
    company: 'Trumps Grillhouse and Butchery, Sandton',
    period: 'Feb 2023 – Present',
    points: [
      'Deliver a high-standard dining experience in a fast-paced, upscale environment.',
      'Strong interpersonal, time-management and client-facing communication.',
    ],
  },
  {
    role: 'Restaurant Manager',
    company: 'Megalo on 5th',
    period: 'Jun 2022 – Jan 2023',
    points: ['Customer service, stock purchasing and control, and supervising daily operations.'],
  },
  {
    role: 'Meat Master / Caterer',
    company: 'Biggy Smallz Spitmasters',
    period: 'Sept 2021 – May 2022',
    points: ['Prepared and served food for a wide range of clientele.'],
  },
  {
    role: 'Shop Assistant / Cashier',
    company: 'Kingsley Heath, Waterfall',
    period: 'Nov 2020 – Jan 2021',
    points: ['Customer service, transactions and debtors control account.'],
  },
]

export const goals = {
  intro:
    "I'm looking for my first full-time role in software development, where I can learn from experienced engineers while contributing from day one.",
  looking: [
    {
      title: 'Role',
      text: 'Junior backend, Java or full-stack developer positions, ideally working with Spring Boot and REST APIs.',
    },
    {
      title: 'Where',
      text: 'Johannesburg-based. Open to conversations about hybrid and remote opportunities.',
    },
    {
      title: 'Growth',
      text: 'Teams that value mentorship, code review and shipping real products, with exposure to cloud and microservices.',
    },
  ],
  values: [
    'Clear communication',
    'Teamwork',
    'Reliability',
    'Continuous learning',
    'Service mindset',
  ],
}
