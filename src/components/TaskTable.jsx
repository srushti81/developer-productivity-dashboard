import { motion } from 'framer-motion'
import { ArrowUpDown } from 'lucide-react'
import { useState } from 'react'
import { PriorityBadge, TaskStatusBadge } from './Badges'
import { Avatar } from './Avatar'
import { formatDate } from '../utils/helpers'

const columns = [
  { key: 'title', label: 'Task' },
  { key: 'projectTitle', label: 'Project' },
  { key: 'priority', label: 'Priority' },
  { key: 'status', label: 'Status' },
  { key: 'dueDate', label: 'Due Date' },
  { key: 'assignee', label: 'Assignee' },
]

export function TaskTable({ tasks }) {
  const [sortKey, setSortKey] = useState(null)
  const [sortDir, setSortDir] = useState('asc')

  const sorted = [...tasks].sort((a, b) => {
    if (!sortKey) return 0
    const av = a[sortKey]
    const bv = b[sortKey]
    const cmp = String(av).localeCompare(String(bv))
    return sortDir === 'asc' ? cmp : -cmp
  })

  function toggleSort(key) {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm min-w-[720px]">
          <thead>
            <tr className="border-b border-slate-100 dark:border-white/5 bg-slate-50/60 dark:bg-white/[0.02]">
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => toggleSort(col.key)}
                  className="text-left font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide py-3.5 px-4 cursor-pointer select-none hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                >
                  <div className="flex items-center gap-1.5">
                    {col.label}
                    <ArrowUpDown
                      size={12}
                      className={sortKey === col.key ? 'text-primary-500' : 'text-slate-300 dark:text-slate-600'}
                    />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((task, i) => (
              <motion.tr
                key={task.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2, delay: Math.min(i * 0.015, 0.3) }}
                className="border-b border-slate-50 dark:border-white/5 last:border-0 hover:bg-slate-50/80 dark:hover:bg-white/[0.03] transition-colors"
              >
                <td className="py-3.5 px-4 font-medium text-slate-700 dark:text-slate-200 max-w-[240px]">
                  <span className="truncate block">{task.title}</span>
                </td>
                <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400 max-w-[160px]">
                  <span className="truncate block">{task.projectTitle}</span>
                </td>
                <td className="py-3.5 px-4">
                  <PriorityBadge priority={task.priority} />
                </td>
                <td className="py-3.5 px-4">
                  <TaskStatusBadge status={task.status} />
                </td>
                <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                  {formatDate(task.dueDate)}
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-2">
                    <Avatar initials={task.assigneeInitials} color={task.assigneeColor} size="sm" />
                    <span className="text-slate-600 dark:text-slate-300 hidden xl:inline truncate">
                      {task.assignee}
                    </span>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
