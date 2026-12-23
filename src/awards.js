// Every achievement here was confirmed as accurate by Jash.
const photo = (name, w, h) => ({ src: `/images/web/${name}.webp`, small: `/images/web/${name}-sm.webp`, w, h })

export const TOP_WINS = [
  { rank: 'Champion', title: "Lambo 2026: Cebu's AI Business Summit", org: 'Cebu AI Summit', year: 'Jun 2026', desc: 'Took the top spot among competing teams.', photo: photo('lambo', 1400, 1050) },
  { rank: 'Champion', title: 'PSITE CV Innovation Challenge', org: 'PSITE Central Visayas', year: '2026', desc: 'Designed and defended a scalable technical solution to a real-world problem.', photo: photo('psite', 1050, 1400) },
  { rank: 'Champion', title: 'ICT Congress Lightning Pitch', org: 'University of Cebu, inter-school', year: '2026', desc: 'Turned a complex technical project into a short, persuasive pitch.', photo: photo('ict-congress', 1400, 933) },
  { rank: 'Semifinalist', title: 'ASEAN AI Hackathon 2026', org: 'Southeast Asia, international', year: 'Apr - Jul 2026', desc: 'Competed against teams from across the ASEAN region.', photo: photo('asean', 1080, 1080) },
  { rank: 'Best Standup', title: 'CodeKada Hackathon', org: 'Organized by DevKada, national', year: '2026', desc: 'Recognized for Agile communication during a national development sprint.', photo: photo('codekada', 1080, 1350), focus: '50% 78%' },
]

export const MORE_AWARDS = [
  { rank: '2nd place', title: 'CCS Research Congress Podium', org: 'University of Cebu, inter-school', year: '2026', photo: photo('research-congress', 1050, 1400) },
  { rank: '2nd place', title: 'CCS Exhibit Lightning Pitch, for Project FIRA', org: 'University of Cebu, CCS', year: '2026', photo: photo('ccs-pitch', 1400, 933) },
  { rank: '2nd place', title: 'CCS Exhibit Poster Competition, for Project FIRA', org: 'University of Cebu, CCS', year: '2026', photo: photo('ccs-poster', 1400, 933) },
  { rank: '2nd place', title: 'Intramurals Math Quiz', org: 'UC - Banilad', year: '2026', photo: photo('math-quiz', 1050, 1400) },
  { rank: '3rd place', title: 'Paper to Data Logistics Hackathon, with O.L.E.A.', org: 'Oltek, sponsored', year: '2026', photo: photo('oltek', 1400, 1050) },
  { rank: '3rd place', title: 'UC-B Research Congress Podium', org: 'University of Cebu - Banilad', year: '2026', photo: photo('ucb-research', 1080, 1230) },
  { rank: '3rd place', title: 'Intramurals Science Quiz', org: 'UC - Banilad', year: '2023' },
  { rank: 'Finalist', title: 'VECO & Aboitiz Innovate Cebu', org: 'VECO & Aboitiz, regional', year: '2026' },
  { rank: 'Leadership and Excellence Award', title: 'Service as Auditor and Volunteer Associate', org: 'PSITS - Banilad Chapter', year: '2023 - 2025', photo: photo('psits', 1400, 1050) },
  { rank: "Dean's Lister", title: 'Academic excellence, BS Information Technology', org: 'University of Cebu - Banilad', year: '2022 - 2026', photo: photo('deans-list', 788, 1400) },
]

export const HACKATHONS = [
  'ASEAN AI Hackathon 2026',
  'CodeKada Hackathon',
  'Paper to Data Logistics Hackathon',
  'SIKAPTala National CS Hackathon',
  'AMD Developer Hackathon ACT II',
  'Agent Stack 48: AI Agents & Tools Hackathon',
  'NASA Space Apps Challenge 2026',
]

export const OTHER_COMPETITIONS = [
  'AI Ready ASEAN Youth Challenge, Singapore',
  'SEA-CICSIC Innovation Competition, Malaysia',
  'Climate LaunchPad, global green business competition',
]

// Only events that are not already listed above, so nothing is counted twice.
export const EVENTS = [
  { title: 'Cebu Solutionsfest 2026', year: 'Jun 2026' },
  { title: 'AI: Expectation vs. Reality', year: 'May 2026' },
  { title: 'ASEAN Youth Challenge training program', year: 'Jan - May 2026' },
  { title: 'AI Evolution: Trends Shaping Tomorrow', year: 'Apr 2026' },
  { title: 'IT Interns Industry Preparedness', year: 'Apr 2026' },
  { title: 'Human-AI Collaboration Ethics', year: 'Feb 2026' },
  { title: 'DOHE Seminar', year: 'Feb 2026' },
  { title: 'Alliance Jumpstart Training Program', year: 'Aug - Nov 2025' },
  { title: 'Campus to Commerce Workshop', year: 'Aug 2025' },
  { title: 'Adaptive Design Sprints Seminar', year: 'Sep 2024' },
]
