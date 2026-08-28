import { motion } from 'framer-motion'
import { Moon, Sun, Bell, Globe, User, KeyRound, Trash2 } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { currentUser } from '../data/mockData'

function Toggle({ checked, onChange, label }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 rounded-full transition-colors shrink-0 ${
        checked ? 'bg-primary-500' : 'bg-slate-200 dark:bg-white/10'
      }`}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
        className="absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-sm"
        style={{ x: checked ? 20 : 0 }}
      />
    </button>
  )
}

function SettingsRow({ icon: Icon, title, description, children }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div className="flex items-start gap-3.5 min-w-0">
        <div className="h-9 w-9 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center shrink-0 text-slate-500 dark:text-slate-300">
          <Icon size={17} />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{title}</p>
          {description && <p className="text-xs text-slate-400 mt-0.5">{description}</p>}
        </div>
      </div>
      {children}
    </div>
  )
}

export default function Settings() {
  const { isDark, toggleTheme } = useTheme()
  const [notificationsEnabled, setNotificationsEnabled] = useLocalStorage('pulse-notifications', true)
  const [emailDigest, setEmailDigest] = useLocalStorage('pulse-email-digest', false)
  const [language, setLanguage] = useLocalStorage('pulse-language', 'English')

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-3xl mx-auto space-y-5"
    >
      <div>
        <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-800 dark:text-slate-50">
          Settings
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Manage your preferences and workspace configuration.
        </p>
      </div>

      {/* Appearance */}
      <div className="card p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-1">Appearance</p>
        <div className="divide-y divide-slate-100 dark:divide-white/5">
          <SettingsRow
            icon={isDark ? Moon : Sun}
            title="Dark mode"
            description="Switch between light and dark themes. Saved to this browser."
          >
            <Toggle checked={isDark} onChange={toggleTheme} label="Toggle dark mode" />
          </SettingsRow>
        </div>
      </div>

      {/* Notifications */}
      <div className="card p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-1">Notifications</p>
        <div className="divide-y divide-slate-100 dark:divide-white/5">
          <SettingsRow
            icon={Bell}
            title="Push notifications"
            description="Get notified about task assignments and comments."
          >
            <Toggle checked={notificationsEnabled} onChange={setNotificationsEnabled} label="Toggle notifications" />
          </SettingsRow>
          <SettingsRow
            icon={Bell}
            title="Weekly email digest"
            description="A summary of your team's progress every Monday."
          >
            <Toggle checked={emailDigest} onChange={setEmailDigest} label="Toggle email digest" />
          </SettingsRow>
        </div>
      </div>

      {/* Language */}
      <div className="card p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-1">Language & Region</p>
        <SettingsRow icon={Globe} title="Display language" description="Choose the language for the interface.">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="input-field w-auto py-2 text-sm font-medium cursor-pointer"
          >
            <option>English</option>
            <option>Hindi</option>
            <option>Kannada</option>
            <option>Marathi</option>
            <option>Spanish</option>
          </select>
        </SettingsRow>
      </div>

      {/* Account */}
      <div className="card p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-1">Account</p>
        <div className="divide-y divide-slate-100 dark:divide-white/5">
          <SettingsRow icon={User} title="Signed in as" description={currentUser.email}>
            <span className="text-xs font-medium text-slate-400">{currentUser.name}</span>
          </SettingsRow>
          <SettingsRow icon={KeyRound} title="Password" description="Last changed 3 months ago.">
            <button className="text-sm font-medium text-primary-500 hover:text-primary-600">Change</button>
          </SettingsRow>
          <SettingsRow icon={Trash2} title="Delete account" description="Permanently remove your account and data.">
            <button className="text-sm font-medium text-danger-500 hover:text-danger-600">Delete</button>
          </SettingsRow>
        </div>
      </div>
    </motion.div>
  )
}
