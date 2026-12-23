// All portfolio content. Mark anything unknown as [NEEDS JASH: what is missing].
import { HACKATHONS, MORE_AWARDS, TOP_WINS } from './awards'

export const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'awards', label: 'Awards' },
  { id: 'about', label: 'About' },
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
      ['Data', ['MySQL', 'T-SQL', 'MongoDB', 'Firebase', 'Supabase', 'Strapi']],
      ['Tools', ['Git', 'Vite', 'Docker', 'Figma', 'Canva']],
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

// `hidden: true` keeps a project's data but takes it off the page. These have no
// screenshot, video, repo or case study yet. Add one, then delete the flag.
// They also need `kinds` (live, ai, mobile) for the filters.
const ALL_PROJECTS = [
  {
    name: 'AEROGA', year: '2026',
    label: 'Project', hidden: true,
    tech: ['Java 17', 'Spring Boot 3', 'MongoDB', 'JWT'],
    desc: 'A full-stack API gateway with JWT authentication, sliding-window rate limiting per API key, full request logging with latency tracking, and 14 REST endpoints via OpenAPI/Swagger. Backend on Railway, React dashboard on Vercel.',
    link: '#',
  },
  {
    name: 'ACADUS', year: '2025',
    label: 'Project', hidden: true,
    tech: ['C#', 'Razor MVC', 'SQL'],
    desc: 'A centralized academic performance tracking platform with role-based access for students, teachers, and administrators, featuring real-time grade viewing and automated report generation.',
    link: '#',
  },
  {
    name: 'RUFUS', year: '2026',
    label: 'Project', hidden: true,
    tech: ['React', 'GPT-4o-mini', 'AI'],
    desc: 'A secure microfinance productivity tool allowing MSME borrowers to digitize financial ledgers. Loan officers use a centralized dashboard with zero-temperature AI data extraction and automated credit scoring.',
    link: '#',
  },
  {
    name: 'ELIXER', year: '2026',
    label: 'Hackathon prototype', hidden: true,
    tech: ['React', 'FastAPI', 'GPT-4o'],
    desc: 'A bilingual personal health navigator allowing underserved Filipino users to safely triage medical symptoms in their native language, with context-aware conversational AI and strict emergency escalation triggers.',
    link: '#',
  },
  {
    name: 'Prospect Analyzer', year: '2026',
    label: 'Internship project, login required', role: 'QA Lead Intern', loginRequired: true, kinds: ['ai'],
    tech: ['Angular', 'C#', 'AI', 'SaaS'],
    desc: 'A credit-based B2B platform that scores how a business shows up on Google, the web and social channels. I tested how it gathers data across those channels and checked the API connection between the Angular frontend and the C# backend.',
    link: 'https://prospect-analyzer.n-compass.online/login?returnUrl=%2F',
  },
  {
    name: 'O.L.E.A.', year: '2026',
    label: 'Hackathon prototype', hidden: true,
    tech: ['C#', 'Python', 'Automation'],
    desc: 'Optimal Logistics Extraction Automation: a high-speed data pipeline built for a competitive logistics hackathon to automate conversion of unstructured shipping contracts into Excel and JSON formats.',
    link: '#',
  },
  {
    name: 'Hotel Asia Website', year: '2026',
    label: 'Project', hidden: true,
    tech: ['C#', 'ASP.NET', 'Responsive'],
    desc: 'A modern, mobile-responsive hotel website built in C# showcasing rooms, facilities, dining, and location while streamlining guest inquiries and bookings.',
    link: '#',
  },
  {
    name: 'EXPoints', year: '2025',
    label: 'Project', hidden: true,
    // Stack is Next.js and Supabase, but Jash has not confirmed it for publishing yet.
    tech: [],
    desc: 'A web platform centralizing video game reviews where users earn XP points, rate, and comment, with role-based access, customizable profiles, and admin moderation tools.',
    link: '#',
  },
  {
    name: 'Jeswelry', year: '2026',
    label: 'Project', hidden: true,
    tech: ['React', 'TypeScript', 'Tailwind CSS v4', 'Zustand', 'Supabase'],
    desc: 'A full-stack fine jewelry e-commerce storefront and boutique admin portal featuring catalog pagination, inventory CRUD, and GCash/InstaPay QR checkout flows. Modular state management and role-based access across guest, user, and admin tiers, with end-to-end validation of cart, checkout, and order lifecycle edge cases.',
    link: '#',
  },
]

export const PROJECTS = ALL_PROJECTS.filter((p) => !p.hidden)

export const CONTACT = {
  email: 'JashmineVerdida08@gmail.com',
  location: 'Cebu City, Philippines',
  socials: [
    { title: 'LinkedIn', href: 'https://www.linkedin.com/in/jashmine-verdida-820a56352/' },
    { title: 'GitHub', href: 'https://github.com/jashverdida' },
    { title: 'Facebook', href: 'https://www.facebook.com/shajenim/' },
  ],
}
