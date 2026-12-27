// All portfolio content. Mark anything unknown as [NEEDS JASH: what is missing].
import { HACKATHONS, MORE_AWARDS, TOP_WINS } from './awards'

export const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'awards', label: 'Awards' },
  { id: 'contact', label: 'Contact' },
]

export const ROLE = 'QA Engineer & Web Developer'

export const HERO_BLURB =
  'I test web software, and I build it too. I automate quality checks with Playwright, build interfaces with React and TypeScript, and won championships at Lambo 2026 and the PSITE CV Innovation Challenge.'

export const ABOUT_QUOTE = `"The key is not to prioritize what's on your schedule, but to schedule your priorities."`

export const ABOUT_LEAD =
  'I work on both sides of software quality: building interfaces and testing them.'

export const ABOUT_TEXT =
  "I'm a BS Information Technology graduate from the University of Cebu - Banilad (2022-2026). I've worked as a QA Engineer & Web Developer at VERPTO, was QA Lead Intern at N-Compass TV, and helped build AI-powered web and mobile apps for competitions across the Philippines and Southeast Asia. I like turning complex technical ideas into clear, practical work for clients and teams."

export const ABOUT_FACTS = [
  { label: 'Based in', value: 'Cebu City, Philippines' },
  { label: 'Education', value: 'BS Information Technology, University of Cebu - Banilad' },
  { label: 'Focus', value: 'QA automation and web development' },
]

export const COMPETENCIES = [
  { title: 'Clear communication', desc: 'I explain technical ideas in plain words people can act on.' },
  { title: 'Attention to detail', desc: 'Precise defect triage and detailed bug reports.' },
  { title: 'Test planning', desc: 'Test plans and cases for functional, regression and system testing.' },
  { title: 'Risk-based testing', desc: 'Test reports that support release decisions.' },
  { title: 'Fast problem solving', desc: 'Hackathon-paced debugging and delivery under pressure.' },
  { title: 'Full-stack development', desc: 'React, TypeScript, C# and Spring Boot across web and mobile.' },
]

export const STATS = [
  { target: TOP_WINS.length + MORE_AWARDS.length, suffix: '', label: 'Awards & Recognition' },
  { target: 25, suffix: '+', label: 'Technologies' },
  { target: HACKATHONS.length, suffix: '', label: 'Hackathons' },
]

export const TIMELINE = [
  {
    title: 'QA Engineer & Web Developer', org: 'VERPTO', period: 'Feb 2026 - Nov 2026',
    points: [
      'Planned and ran functional, regression and system tests for web applications.',
      'Used my React and TypeScript knowledge to find and report interface bugs at the code level, which cut debugging time.',
      'Wrote test reports that helped the team decide when a release was ready.',
      'Built and tested responsive interfaces, and checked them across browsers before release.',
    ],
  },
  {
    title: 'Quality Assurance Lead Intern', org: 'N-Compass TV', period: 'Jan 2026 - Jun 2026',
    points: [
      'Wrote and ran more than 50 automated interface and end-to-end tests with Playwright and TypeScript.',
      'Built Hermes, which connects Plane, Discord and Kiwi TCMS so test cases are drafted by AI and approved by a person.',
      'Set up bug report templates and managed issues in Jira and Plane, which cut ticket triage time by 15%.',
      'Used AI coding assistants (Cursor and Copilot) to write, clean up and debug tests faster.',
    ],
    photo: '/images/web/internship-sm.webp', photoAlt: 'Jash in a group photo from the N-Compass TV internship',
  },
  {
    title: 'BS Information Technology', org: 'University of Cebu - Banilad', period: 'Aug 2022 - Jun 2026',
    points: [
      "Consistent Dean's Lister.",
      'Coursework in systems analysis, database management and IT project management.',
    ],
  },
  {
    title: 'Auditor, then Volunteer Associate', org: 'PSITS - Banilad Chapter', period: '2023 - 2025',
    points: [
      'Auditor in 2023, looking after finances and records.',
      'Volunteer Associate from 2024 to 2025, helping with community activities.',
    ],
  },
]

export const SKILL_GROUPS = [
  {
    title: 'QA',
    rows: [
      ['Testing', ['Playwright', 'Postman', 'Selenium', 'Jest']],
      ['Tracking', ['Jira', 'Plane', 'Kiwi TCMS']],
      ['How I test', ['Functional', 'regression', 'system', 'cross-browser', 'data-driven', 'API validation']],
    ],
  },
  {
    title: 'Development',
    rows: [
      ['Languages', ['TypeScript', 'JavaScript', 'C#', 'Python', 'Java', 'HTML', 'CSS']],
      ['Frameworks', ['React', 'React Native', 'Expo', 'Angular', 'Node.js', 'Spring Boot', 'FastAPI', 'Flutter', 'Razor MVC', 'Tailwind CSS', 'Bootstrap']],
      ['Databases', ['MySQL', 'T-SQL', 'MongoDB', 'Firebase', 'Supabase', 'Strapi']],
      ['Tools', ['Git', 'Vite', 'Docker', 'Figma', 'Canva']],
    ],
  },
  {
    title: 'Data and Analytics',
    rows: [
      ['Languages', ['SQL (MySQL, PostgreSQL, T-SQL)', 'Python']],
      ['What I do', ['Data validation', 'dashboard development', 'JSON and CSV processing']],
      ['Tools', ['Google Analytics', 'Excel']],
    ],
  },
  {
    title: 'AI and Automation',
    rows: [
      ['Automation', ['n8n', 'Apify', 'Hermes', 'CI/CD integration']],
      ['AI tools', ['Ollama', 'OpenRouter', 'Cursor', 'Copilot']],
    ],
  },
]

// The "More projects" list, in page order. `kinds` (live, ai, mobile) drives the filters.
// Leave out `label` or `link` when there is none, and nothing is shown for it.
export const PROJECTS = [
  {
    name: 'Prospect Analyzer', year: '2026',
    label: 'Internship project, login required', role: 'QA Lead Intern', loginRequired: true, wide: true, kinds: ['ai'],
    tech: ['Angular', 'C#', 'AI', 'SaaS'],
    desc: 'A credit-based B2B platform that scores how a business shows up on Google, the web and social channels. I tested how it gathers data across those channels and checked the API connection between the Angular frontend and the C# backend.',
    link: 'https://prospect-analyzer.n-compass.online/login?returnUrl=%2F',
  },
  {
    name: 'AEROGA', year: '2026', kinds: [],
    tech: ['Java 17', 'Spring Boot 3', 'MongoDB', 'JWT'],
    desc: 'An API gateway with secure login, rate limits for each API key, and request logs.',
  },
  {
    name: 'Jeswelry', year: '2026', kinds: [],
    tech: ['React', 'TypeScript', 'Tailwind CSS v4', 'Zustand', 'Supabase'],
    desc: 'An online jewelry store with a shopping cart, QR checkout, and an admin portal.',
  },
  {
    name: 'RUFUS', year: '2026', kinds: ['ai'],
    tech: ['React', 'GPT-4o-mini', 'AI'],
    desc: 'A tool that helps small business borrowers turn their financial records digital, with a dashboard for loan officers.',
  },
  {
    name: 'O.L.E.A.', year: '2026', label: 'Hackathon prototype', kinds: [],
    tech: ['C#', 'Python', 'Automation'],
    desc: 'A data pipeline that turns shipping contracts into Excel and JSON files.',
  },
  {
    name: 'ELIXER', year: '2026', label: 'Hackathon prototype', kinds: ['ai'],
    tech: ['React', 'FastAPI', 'GPT-4o'],
    desc: 'A bilingual health navigator prototype for Filipino users, with emergency alerts.',
  },
  {
    name: 'ACADUS', year: '2025', kinds: [],
    tech: ['C#', 'Razor MVC', 'SQL'],
    desc: 'A grade tracking platform for students, teachers, and administrators.',
  },
  {
    name: 'EXPoints', year: '2025', kinds: ['live'],
    tech: ['Next.js', 'Supabase'],
    desc: 'A game review site where users earn XP for taking part.',
    link: 'https://expointsgg.vercel.app/',
  },
  {
    name: 'Hotel Asia Website', year: '2026', kinds: [],
    tech: ['C#', 'ASP.NET', 'Responsive'],
    desc: 'A mobile-friendly hotel website for rooms, dining, and booking inquiries.',
  },
]

export const CONTACT = {
  email: 'JashmineVerdida08@gmail.com',
  location: 'Cebu City, Philippines',
  socials: [
    { title: 'LinkedIn', href: 'https://www.linkedin.com/in/jashmine-verdida-820a56352/' },
    { title: 'GitHub', href: 'https://github.com/jashverdida' },
    { title: 'Facebook', href: 'https://www.facebook.com/shajenim/' },
  ],
}
