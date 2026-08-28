import { motion } from 'framer-motion'

const colorMap = {
  primary: 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-300',
  accent: 'bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-300',
  success: 'bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-500',
  warning: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10 dark:text-warning-500',
  danger: 'bg-danger-50 text-danger-600 dark:bg-danger-500/10 dark:text-danger-500',
}

export function StatCard({ label, value, suffix = '', icon: Icon, color = 'primary', trend, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="card card-hover p-5"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-400 mb-2">{label}</p>
          <p className="text-2xl font-bold font-display text-slate-800 dark:text-slate-50">
            {value}
            {suffix}
          </p>
          {trend && (
            <p className={`text-xs font-medium mt-1.5 ${trend.positive ? 'text-success-500' : 'text-danger-500'}`}>
              {trend.positive ? '↑' : '↓'} {trend.text}
            </p>
          )}
        </div>
        <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${colorMap[color]}`}>
          <Icon size={19} strokeWidth={2.2} />
        </div>
      </div>
    </motion.div>
  )
}
