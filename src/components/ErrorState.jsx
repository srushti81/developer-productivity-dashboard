import { motion } from 'framer-motion'
import { RefreshCw, WifiOff } from 'lucide-react'

export function ErrorState({
  title = 'Something went wrong',
  message = 'We couldn\u2019t load this data. Please try again.',
  onRetry,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col items-center justify-center text-center py-16 px-6 card"
    >
      <div className="h-16 w-16 rounded-2xl bg-danger-50 dark:bg-danger-500/10 flex items-center justify-center mb-5 border border-danger-100 dark:border-danger-500/20">
        <WifiOff size={26} className="text-danger-500" strokeWidth={1.75} />
      </div>
      <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100 mb-1.5 font-display">
        {title}
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-5">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-danger-500 text-white text-sm font-medium hover:bg-danger-600 transition-colors shadow-soft"
        >
          <RefreshCw size={15} />
          Retry
        </button>
      )}
    </motion.div>
  )
}
