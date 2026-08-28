import { useState } from 'react'
import { motion } from 'framer-motion'
import { Pencil, Check, X, Mail, MapPin, CalendarCheck, Plus } from 'lucide-react'
import { currentUser } from '../data/mockData'
import { Avatar } from '../components/Avatar'
import { ProgressBar } from '../components/ProgressBar'

export default function Profile() {
  const [editing, setEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: currentUser.name,
    role: currentUser.role,
    email: currentUser.email,
    bio: currentUser.bio,
    location: currentUser.location,
  })
  const [draft, setDraft] = useState(profile)
  const [skills, setSkills] = useState(currentUser.skills)
  const [newSkill, setNewSkill] = useState('')

  function startEditing() {
    setDraft(profile)
    setEditing(true)
  }

  function saveEditing() {
    setProfile(draft)
    setEditing(false)
  }

  function cancelEditing() {
    setDraft(profile)
    setEditing(false)
  }

  function addSkill() {
    const trimmed = newSkill.trim()
    if (trimmed && !skills.includes(trimmed)) {
      setSkills([...skills, trimmed])
    }
    setNewSkill('')
  }

  function removeSkill(skill) {
    setSkills(skills.filter((s) => s !== skill))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-4xl mx-auto space-y-5"
    >
      {/* Header card */}
      <div className="card p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-gradient-to-br from-primary-200/40 to-accent-200/40 dark:from-primary-900/20 dark:to-accent-900/20 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row sm:items-start gap-5">
          <Avatar initials={currentUser.initials} color={currentUser.avatarColor} size="lg" />
          <div className="flex-1 min-w-0">
            {editing ? (
              <div className="space-y-3">
                <input
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  className="input-field font-display font-semibold text-lg"
                  placeholder="Full name"
                />
                <input
                  value={draft.role}
                  onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                  className="input-field text-sm"
                  placeholder="Role"
                />
              </div>
            ) : (
              <>
                <h1 className="text-xl font-bold font-display text-slate-800 dark:text-slate-50">
                  {profile.name}
                </h1>
                <p className="text-sm text-primary-500 font-medium mt-0.5">{profile.role}</p>
              </>
            )}

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3 text-sm text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <Mail size={14} /> {profile.email}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={14} /> {profile.location}
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarCheck size={14} /> Joined {currentUser.joined}
              </span>
            </div>
          </div>

          <div className="flex gap-2 shrink-0">
            {editing ? (
              <>
                <button
                  onClick={saveEditing}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary-500 text-white text-sm font-medium hover:bg-primary-600 transition-colors"
                >
                  <Check size={15} /> Save
                </button>
                <button
                  onClick={cancelEditing}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 text-sm font-medium hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
                >
                  <X size={15} /> Cancel
                </button>
              </>
            ) : (
              <button
                onClick={startEditing}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 text-sm font-medium hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
              >
                <Pencil size={14} /> Edit Profile
              </button>
            )}
          </div>
        </div>

        <div className="relative mt-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">About</p>
          {editing ? (
            <textarea
              value={draft.bio}
              onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
              rows={3}
              className="input-field resize-none"
            />
          ) : (
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{profile.bio}</p>
          )}
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card p-5">
          <p className="text-xs font-medium text-slate-400 mb-2">Active Projects</p>
          <p className="text-2xl font-bold font-display text-slate-800 dark:text-slate-50">
            {currentUser.activeProjects}
          </p>
        </div>
        <div className="card p-5">
          <p className="text-xs font-medium text-slate-400 mb-2">Completion Rate</p>
          <p className="text-2xl font-bold font-display text-slate-800 dark:text-slate-50 mb-2">
            {currentUser.completionRate}%
          </p>
          <ProgressBar value={currentUser.completionRate} showLabel={false} size="sm" />
        </div>
      </div>

      {/* Skills */}
      <div className="card p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-3">Skills</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {skills.map((skill) => (
            <span
              key={skill}
              className="badge bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-300 pr-1.5"
            >
              {skill}
              <button
                onClick={() => removeSkill(skill)}
                className="ml-0.5 hover:bg-primary-100 dark:hover:bg-primary-900/50 rounded-full p-0.5 transition-colors"
                aria-label={`Remove ${skill}`}
              >
                <X size={11} />
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2 max-w-sm">
          <input
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addSkill()}
            placeholder="Add a skill..."
            className="input-field text-sm"
          />
          <button
            onClick={addSkill}
            className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 text-sm font-medium hover:bg-slate-200 dark:hover:bg-white/10 transition-colors shrink-0"
          >
            <Plus size={15} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}
