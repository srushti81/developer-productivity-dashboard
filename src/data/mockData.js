// Mock data layer — simulates what a backend API would eventually return.
// Swap these for real fetch() calls once the API is ready.

export const teamMembers = [
  {
    id: 'u1',
    name: 'Srushti Patil',
    role: 'ECE Student · Frontend',
    email: 'srushti.patil@innovationhacks.dev',
    avatarColor: '#2563EB',
    initials: 'SP',
  },
  {
    id: 'u2',
    name: 'Arjun Mehta',
    role: 'Backend Engineer',
    email: 'arjun.mehta@innovationhacks.dev',
    avatarColor: '#7C3AED',
    initials: 'AM',
  },
  {
    id: 'u3',
    name: 'Fatima Sheikh',
    role: 'Product Designer',
    email: 'fatima.sheikh@innovationhacks.dev',
    avatarColor: '#10B981',
    initials: 'FS',
  },
  {
    id: 'u4',
    name: 'Rohan Verma',
    role: 'DevOps Engineer',
    email: 'rohan.verma@innovationhacks.dev',
    avatarColor: '#F59E0B',
    initials: 'RV',
  },
  {
    id: 'u5',
    name: 'Ananya Iyer',
    role: 'QA Engineer',
    email: 'ananya.iyer@innovationhacks.dev',
    avatarColor: '#EF4444',
    initials: 'AI',
  },
]

export const PRIORITIES = ['Low', 'Medium', 'High', 'Urgent']
export const TASK_STATUSES = ['To Do', 'In Progress', 'In Review', 'Done']
export const PROJECT_STATUSES = ['Planning', 'Active', 'On Hold', 'Completed']

export const projects = [
  {
    id: 'p1',
    title: 'Jarvis Workspace AI',
    description: 'Enterprise AI workplace assistant integrating GitHub, Gmail, Calendar and Jira into a unified command center.',
    progress: 82,
    dueDate: '2026-09-12',
    priority: 'High',
    status: 'Active',
    team: ['u1', 'u2', 'u4'],
    tag: 'AI Platform',
  },
  {
    id: 'p2',
    title: 'MediSahayak AI',
    description: 'Rural healthcare triage tool with multilingual voice support and offline-first PWA capability.',
    progress: 96,
    dueDate: '2026-08-30',
    priority: 'Urgent',
    status: 'Active',
    team: ['u1', 'u3', 'u5'],
    tag: 'Healthcare',
  },
  {
    id: 'p3',
    title: 'CollegeWise Predictor',
    description: 'Transparent college admission scoring engine with an explainable predictor algorithm.',
    progress: 100,
    dueDate: '2026-07-18',
    priority: 'Medium',
    status: 'Completed',
    team: ['u1', 'u3'],
    tag: 'EdTech',
  },
  {
    id: 'p4',
    title: 'Sprint Analytics Suite',
    description: 'Internal dashboard for visualizing sprint velocity, burndown charts and team capacity.',
    progress: 45,
    dueDate: '2026-10-05',
    priority: 'Medium',
    status: 'Active',
    team: ['u2', 'u4', 'u5'],
    tag: 'Internal Tools',
  },
  {
    id: 'p5',
    title: 'DesignSystem 2.0',
    description: 'Unified component library and design tokens shared across all Innovation Hacks products.',
    progress: 60,
    dueDate: '2026-09-28',
    priority: 'High',
    status: 'Active',
    team: ['u3', 'u1'],
    tag: 'Design',
  },
  {
    id: 'p6',
    title: 'Audio Codec Research',
    description: 'MPEG audio encoding/decoding pipeline research and seminar documentation for coursework.',
    progress: 30,
    dueDate: '2026-11-02',
    priority: 'Low',
    status: 'Planning',
    team: ['u1'],
    tag: 'Research',
  },
  {
    id: 'p7',
    title: 'CI/CD Pipeline Revamp',
    description: 'Migrate build pipelines to a faster, container-based deployment workflow with rollback support.',
    progress: 18,
    dueDate: '2026-12-01',
    priority: 'High',
    status: 'On Hold',
    team: ['u4', 'u2'],
    tag: 'DevOps',
  },
  {
    id: 'p8',
    title: 'Portfolio Sites Batch',
    description: 'Framework-free single-page portfolio builds for early-career student clients.',
    progress: 100,
    dueDate: '2026-06-20',
    priority: 'Low',
    status: 'Completed',
    team: ['u1', 'u3'],
    tag: 'Freelance',
  },
]

const taskTitles = [
  'Design onboarding flow wireframes',
  'Set up FastAPI project skeleton',
  'Integrate Google Gemini API',
  'Build multilingual voice input component',
  'Write unit tests for auth middleware',
  'Configure JWT refresh token rotation',
  'Optimize Recharts bundle size',
  'Implement dark mode token system',
  'Fix mobile sidebar overflow bug',
  'Add pagination to task table',
  'Write API integration docs',
  'Set up PostgreSQL schema migrations',
  'Build empty state illustrations',
  'Review PR: notification service',
  'Deploy staging build to Render',
  'Create Jira webhook listener',
  'Draft seminar report on MPEG codecs',
  'Design priority badge variants',
  'Implement search debounce hook',
  'Audit accessibility on forms',
  'Configure Vercel preview deployments',
  'Build weekly productivity bar chart',
  'Write Cypress e2e smoke tests',
  'Set up Neon database branching',
  'Refactor sidebar into layout shell',
  'Add offline caching with service workers',
  'Design team avatar stacking component',
  'Implement settings persistence via localStorage',
  'Fix pie chart legend overlap',
  'Prepare sprint demo deck',
]

const dueDates = [
  '2026-08-26', '2026-08-28', '2026-08-30', '2026-09-01', '2026-09-03',
  '2026-09-05', '2026-09-07', '2026-09-09', '2026-09-11', '2026-09-14',
]

function pick(arr, seed) {
  return arr[seed % arr.length]
}

export const tasks = taskTitles.map((title, i) => {
  const project = pick(projects, i * 3 + 1)
  const assignee = pick(teamMembers, i * 2 + 1)
  return {
    id: `t${i + 1}`,
    title,
    projectId: project.id,
    projectTitle: project.title,
    priority: pick(PRIORITIES, i * 5 + 2),
    status: pick(TASK_STATUSES, i * 7 + 1),
    dueDate: pick(dueDates, i),
    assigneeId: assignee.id,
    assignee: assignee.name,
    assigneeInitials: assignee.initials,
    assigneeColor: assignee.avatarColor,
  }
})

export const weeklyProductivity = [
  { day: 'Mon', tasksCompleted: 6, hoursLogged: 7.2 },
  { day: 'Tue', tasksCompleted: 9, hoursLogged: 8.0 },
  { day: 'Wed', tasksCompleted: 5, hoursLogged: 6.4 },
  { day: 'Thu', tasksCompleted: 11, hoursLogged: 8.6 },
  { day: 'Fri', tasksCompleted: 8, hoursLogged: 7.8 },
  { day: 'Sat', tasksCompleted: 3, hoursLogged: 3.1 },
  { day: 'Sun', tasksCompleted: 1, hoursLogged: 1.4 },
]

export function getTaskStatusDistribution(taskList = tasks) {
  return TASK_STATUSES.map((status) => ({
    name: status,
    value: taskList.filter((t) => t.status === status).length,
  }))
}

export function getDashboardStats(projectList = projects, taskList = tasks) {
  const completed = taskList.filter((t) => t.status === 'Done').length
  const pending = taskList.length - completed
  const overallProgress = Math.round(
    projectList.reduce((sum, p) => sum + p.progress, 0) / projectList.length
  )
  return {
    totalProjects: projectList.length,
    totalTasks: taskList.length,
    completedTasks: completed,
    pendingTasks: pending,
    overallProgress,
  }
}

export const currentUser = {
  name: 'Srushti Patil',
  role: 'ECE Student',
  email: 'srushti.patil@innovationhacks.dev',
  avatarColor: '#2563EB',
  initials: 'SP',
  bio: 'Electronics & Communication student building full-stack, AI-integrated products. Currently interning with Innovation Hacks.',
  location: 'Karnataka, India',
  skills: ['React', 'FastAPI', 'Tailwind CSS', 'PostgreSQL', 'Python', 'Embedded Systems', 'Google Gemini API', 'Next.js'],
  activeProjects: 4,
  completionRate: 87,
  joined: 'Jan 2026',
}
