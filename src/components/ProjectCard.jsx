import { motion } from 'framer-motion'
import { CalendarDays, MoreHorizontal } from 'lucide-react'
import { ProgressBar } from './ProgressBar'
import { PriorityBadge, ProjectStatusBadge } from './Badges'
import { AvatarGroup } from './Avatar'
import { formatDate, daysUntil } from '../utils/helpers'

export function ProjectCard({ project, index = 0 }) {
  const daysLeft = daysUntil(project.dueDate)
  const overdue = daysLeft < 0 && project.status !== 'Completed'

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.3) }}
      className="card card-hover p-5 flex flex-col"
    >
      <div className="flex items-start justify-between gap-2 mb-2.5">
        <div className="min-w-0">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-accent-500">
            {project.tag}
          </span>
          <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100 text-[15px] leading-snug mt-0.5 truncate">
            {project.title}
          </h3>
        </div>
        <button className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 shrink-0">
          <MoreHorizontal size={17} />
        </button>
      </div>

      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4 line-clamp-2">
        {project.description}
      </p>

      <div className="mb-4">
        <ProgressBar value={project.progress} />
      </div>

      <div className="flex items-center gap-2 mb-4 flex-wrap">
        <PriorityBadge priority={project.priority} />
        <ProjectStatusBadge status={project.status} />
      </div>

      <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-100 dark:border-white/5">
        <div
          className={`flex items-center gap-1.5 text-xs font-medium ${
            overdue ? 'text-danger-500' : 'text-slate-400'
          }`}
        >
          <CalendarDays size={14} />
          {formatDate(project.dueDate)}
        </div>
        <AvatarGroup memberIds={project.team} />
      </div>
    </motion.div>
  )
}
