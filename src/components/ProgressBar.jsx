import { motion } from 'framer-motion'

export function ProgressBar({ value, showLabel = true, size = 'md' }) {
  const height = size === 'sm' ? 'h-1.5' : 'h-2'
  const color =
    value >= 80 ? 'bg-success-500' : value >= 40 ? 'bg-primary-500' : 'bg-warning-500'

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Progress</span>
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{value}%</span>
        </div>
      )}
      <div className={`w-full ${height} rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden`}>
        <motion.div
          className={`${height} rounded-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
