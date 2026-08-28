import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Compass, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-surface-subtle dark:bg-surface-dark">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center max-w-md"
      >
        <div className="relative mx-auto mb-6 h-24 w-24">
          <div className="absolute inset-0 blur-2xl bg-primary-200/60 dark:bg-primary-900/30 rounded-full" />
          <div className="relative h-24 w-24 rounded-3xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-glow">
            <Compass size={40} className="text-white" strokeWidth={1.75} />
          </div>
        </div>
        <p className="text-6xl font-bold font-display text-gradient mb-2">404</p>
        <h1 className="text-lg font-semibold font-display text-slate-800 dark:text-slate-100 mb-2">
          You&apos;ve drifted off the roadmap
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved to a different sprint.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-500 text-white text-sm font-medium hover:bg-primary-600 transition-colors shadow-soft"
        >
          <Home size={16} />
          Back to Dashboard
        </Link>
      </motion.div>
    </div>
  )
}
