export function formatDate(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function daysUntil(dateStr) {
  const today = new Date()
  const due = new Date(dateStr)
  const diff = Math.ceil((due - today) / (1000 * 60 * 60 * 24))
  return diff
}

export function classNames(...args) {
  return args.filter(Boolean).join(' ')
}

export const priorityStyles = {
  Low: 'bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-slate-300',
  Medium: 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-300',
  High: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10 dark:text-warning-500',
  Urgent: 'bg-danger-50 text-danger-600 dark:bg-danger-500/10 dark:text-danger-500',
}

export const taskStatusStyles = {
  'To Do': 'bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-slate-300',
  'In Progress': 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-300',
  'In Review': 'bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-300',
  'Done': 'bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-500',
}

export const projectStatusStyles = {
  Planning: 'bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-slate-300',
  Active: 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-300',
  'On Hold': 'bg-warning-50 text-warning-600 dark:bg-warning-500/10 dark:text-warning-500',
  Completed: 'bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-500',
}

export const CHART_COLORS = {
  primary: '#2563EB',
  accent: '#7C3AED',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
}
