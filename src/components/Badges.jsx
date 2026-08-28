import { AlertTriangle, ArrowDown, ArrowUp, Flame } from 'lucide-react'
import { priorityStyles, taskStatusStyles, projectStatusStyles } from '../utils/helpers'

const priorityIcons = {
  Low: ArrowDown,
  Medium: ArrowUp,
  High: AlertTriangle,
  Urgent: Flame,
}

export function PriorityBadge({ priority }) {
  const Icon = priorityIcons[priority] || ArrowUp
  return (
    <span className={`badge ${priorityStyles[priority]}`}>
      <Icon size={12} strokeWidth={2.5} />
      {priority}
    </span>
  )
}

export function TaskStatusBadge({ status }) {
  return (
    <span className={`badge ${taskStatusStyles[status]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}

export function ProjectStatusBadge({ status }) {
  return (
    <span className={`badge ${projectStatusStyles[status]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}
