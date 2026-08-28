import { useState, useRef, useEffect } from 'react'
import { Bell, Menu, Search, Sparkles, Check } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Avatar } from './Avatar'
import { currentUser } from '../data/mockData'

const notifications = [
  { id: 1, text: 'Arjun Mehta commented on "Sprint Analytics Suite"', time: '5m ago', unread: true },
  { id: 2, text: 'MediSahayak AI hit 96% completion', time: '1h ago', unread: true },
  { id: 3, text: 'Fatima Sheikh assigned you a new task', time: '3h ago', unread: false },
  { id: 4, text: 'CI/CD Pipeline Revamp moved to On Hold', time: 'Yesterday', unread: false },
]

export function Navbar({ onMenuClick, globalSearch, onGlobalSearchChange }) {
  const [showNotifications, setShowNotifications] = useState(false)
  const [unreadCount, setUnreadCount] = useState(notifications.filter((n) => n.unread).length)
  const popoverRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setShowNotifications(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className="sticky top-0 z-30 glass-header">
      <div className="flex items-center gap-3 px-4 sm:px-6 py-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>

        <div className="flex items-center gap-2 lg:hidden">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
            <Sparkles size={16} className="text-white" />
          </div>
        </div>

        <div className="flex-1 max-w-xl relative">
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => onGlobalSearchChange(e.target.value)}
            placeholder="Search projects, tasks, people..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-100/80 dark:bg-white/5 border border-transparent focus:border-primary-300 focus:bg-white dark:focus:bg-white/10 focus:ring-2 focus:ring-primary-100 dark:focus:ring-primary-900/30 outline-none text-sm transition-all placeholder:text-slate-400"
          />
        </div>

        <div className="flex items-center gap-1.5 sm:gap-3 ml-auto">
          <div className="relative" ref={popoverRef}>
            <button
              onClick={() => {
                setShowNotifications((s) => !s)
                setUnreadCount(0)
              }}
              className="relative p-2.5 rounded-xl text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
              aria-label="Notifications"
            >
              <Bell size={19} />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-danger-500 ring-2 ring-white dark:ring-surface-darkSubtle" />
              )}
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-80 max-w-[90vw] card shadow-card overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-100">Notifications</span>
                    <span className="text-xs text-primary-500 font-medium flex items-center gap-1">
                      <Check size={12} /> All caught up
                    </span>
                  </div>
                  <div className="max-h-80 overflow-y-auto scrollbar-thin">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className="px-4 py-3 flex items-start gap-3 border-b border-slate-50 dark:border-white/5 last:border-0 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                      >
                        <span
                          className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${
                            n.unread ? 'bg-primary-500' : 'bg-transparent'
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="text-sm text-slate-700 dark:text-slate-200 leading-snug">{n.text}</p>
                          <p className="text-xs text-slate-400 mt-0.5">{n.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="h-6 w-px bg-slate-200 dark:bg-white/10 hidden sm:block" />

          <button className="flex items-center gap-2 pl-0.5 pr-1 py-0.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
            <Avatar initials={currentUser.initials} color={currentUser.avatarColor} size="md" />
          </button>
        </div>
      </div>
    </header>
  )
}
