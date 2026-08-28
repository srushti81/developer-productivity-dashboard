import { motion } from 'framer-motion'
import { FolderSearch } from 'lucide-react'

export function EmptyState({
  title = 'No projects found',
  message = 'Try adjusting your search or filters to find what you\u2019re looking for.',
  actionLabel,
  onAction,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col items-center justify-center text-center py-16 px-6 card"
    >
      <div className="relative mb-5">
        <div className="absolute inset-0 blur-2xl bg-primary-200/60 dark:bg-primary-900/30 rounded-full scale-110" />
        <div className="relative h-20 w-20 rounded-2xl bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-900/30 dark:to-accent-900/30 flex items-center justify-center border border-primary-100 dark:border-white/10">
          <FolderSearch size={32} className="text-primary-500" strokeWidth={1.75} />
        </div>
      </div>
      <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100 mb-1.5 font-display">
        {title}
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-5">{message}</p>
      {actionLabel && (
        <button
          onClick={onAction}
          className="px-4 py-2 rounded-xl bg-primary-500 text-white text-sm font-medium hover:bg-primary-600 transition-colors shadow-soft"
        >
          {actionLabel}
        </button>
      )}
    </motion.div>
  )
}
