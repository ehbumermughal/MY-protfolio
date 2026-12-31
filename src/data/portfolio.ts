// ─────────────────────────────────────────────────────────────
//  SAARA CONTENT YAHAN HAI — sirf yeh file edit karein.
//  Rule: sirf sach likhein. Jo field khali ('') ho, woh site pe chhup jati hai.
// ─────────────────────────────────────────────────────────────

export type Project = {
  title: string
  tagline: string
  category: string
  /** Screenshot: public/projects/ mein image rakhein, phir "/projects/name.png" likhein. Khali = design wala preview. */
  image?: string
  tech: string[]
  liveUrl?: string
  githubUrl?: string
  /** true = live link pe login maanga jata hai (card pe "Sign-in required" dikhta hai) */
  loginRequired?: boolean
  /** Popup mein: project kya hai */
  about: string
  /** Popup mein: project ke features */
  features: string[]
}

export type Experience = {
  role: string
  company?: string
  period: string
  location?: string
  description?: string
  highlights: string[]
  tech: string[]
}

export const profile = {
  name: 'Umer',
  /** Terminal prompt aur logo mein use hota hai (chhote huroof, bina space) */
  handle: 'umer',
  title: 'Full Stack Developer',
  /** Hero mein type hone wali lines */
  roles: ['Full Stack Developer', 'React · Next.js', 'Node.js · NestJS', 'PostgreSQL'],
  tagline: 'Full stack developer working with React, Next.js, Node.js, NestJS and PostgreSQL.',
  /** Khali = chhup jata hai */
  location: '',
  email: '',
  /** true karein to hero mein "available" badge dikhega (availability ka text bhi likhein) */
  available: false,
  availability: '',
  /** Resume PDF ko public/resume.pdf mein rakhein aur yahan "/resume.pdf" likhein. Khali = button chhup jayega. */
  resumeUrl: '',
  about: [
    "I'm a full stack developer with one year of experience. I work with React and Next.js on the frontend, Node.js and NestJS on the backend, and PostgreSQL for the database.",
    'Alongside my work, I am currently studying at Virtual University of Pakistan.',
  ],
  highlights: [
    'Frontend: React & Next.js',
    'Backend: Node.js & NestJS',
    'Database: PostgreSQL',
    'Studying at Virtual University',
  ],
}

export const education = {
  institution: 'Virtual University of Pakistan',
  status: 'Currently studying',
}

export const socials = {
  github: '',
  linkedin: '',
  x: '',
}

export const stats = [
  { value: '1', label: 'Year of experience' },
  { value: '4', label: 'Live projects' },
]

export const skillGroups = [
  { title: 'Frontend', icon: 'frontend', items: ['React', 'Next.js'] },
  { title: 'Backend', icon: 'backend', items: ['Node.js', 'NestJS'] },
  { title: 'Database', icon: 'database', items: ['PostgreSQL'] },
] as const

// Projects ki details in apps ke code se li gayi hain (pages aur packages).
const appStack = ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Supabase', 'Tailwind CSS', 'TanStack Query']

export const projects: Project[] = [
  {
    title: 'FlowBoard',
    tagline: 'Project management for EHB Technologies.',
    category: 'Project management',
    tech: [...appStack, 'dnd-kit', 'Recharts'],
    liveUrl: 'https://flowboard.ehb.world/ehb-development',
    loginRequired: true,
    about:
      'A project management web app for EHB Technologies. Teams plan and track their work in projects and sprints. It is also where people sign in for the other EHB apps.',
    features: [
      'Project boards with drag and drop, plus list, calendar and timeline views',
      'Sprints, issues and reports',
      'Rich text editor with mentions and images',
      'Time tracking settings and worklogs',
      'Members, teams, roles and permissions',
      'Notifications, audit log and trash',
      'API tokens and integrations',
    ],
  },
  {
    title: 'Clocknest',
    tagline: 'Attendance, time tracking and activity for EHB Technologies.',
    category: 'Attendance & time tracking',
    tech: [...appStack, 'Recharts'],
    liveUrl: 'https://clocknest.ehb.world/clocknest/overview',
    loginRequired: true,
    about:
      'An attendance and time tracking app for EHB Technologies, covering attendance, logged time, leave and payroll.',
    features: [
      'Attendance overview, calendar and timeline',
      'Logged time and activity tracking',
      'Leave, holidays, requests and approvals',
      'Schedules, grace time, rules and policies',
      'Payroll setup and payslips',
      'Roles and audit log',
    ],
  },
  {
    title: 'Helpdesk',
    tagline: 'Announcements, concerns, leave and the rules — in one place.',
    category: 'Helpdesk',
    tech: appStack,
    liveUrl: 'https://helpdesk.ehb.world/helpdesk',
    loginRequired: true,
    about:
      'The helpdesk of EHB Tracker: company announcements, employee concerns, leave and the company rules.',
    features: [
      'Announcements',
      'Concerns with categories and an inbox',
      'Leave and leave policies',
      'Holidays',
      'Policies, rules and work rules',
      'Roles and notifications',
    ],
  },
  {
    title: 'Ideafy',
    tagline: 'User stories and innovations for EHB Technologies.',
    category: 'User stories & ideas',
    tech: [...appStack, 'TipTap'],
    liveUrl: 'https://ideafy.ehb.world/ideafy',
    loginRequired: true,
    about:
      'A web app for writing, reviewing and approving user stories and innovations, organised in projects and features.',
    features: [
      'Story workflow: draft, review, approve, publish, reject and reopen',
      'Page editor with tables, images and templates',
      'Projects and features tree with View / Comment / Edit / Manage access',
      'Turn a story into a FlowBoard ticket',
      'Search (Ctrl + K), CSV import and export',
      'Notifications, e-mail notices, trash and audit log',
    ],
  },
]

export const experience: Experience[] = [
  {
    role: 'Full Stack Developer',
    period: '1 year',
    description: 'Working on the live web apps shown in the Work section: FlowBoard, Clocknest, Helpdesk and Ideafy.',
    highlights: [],
    tech: ['React', 'Next.js', 'Node.js', 'PostgreSQL'],
  },
]
