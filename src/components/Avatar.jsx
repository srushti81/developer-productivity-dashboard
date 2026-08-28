import { teamMembers } from '../data/mockData'

const SIZES = {
  sm: 'h-6 w-6 text-[10px]',
  md: 'h-8 w-8 text-xs',
  lg: 'h-12 w-12 text-sm',
}

export function Avatar({ initials, color, size = 'md', ringed = false }) {
  return (
    <div
      className={`flex items-center justify-center rounded-full font-semibold text-white shrink-0 ${SIZES[size]} ${
        ringed ? 'ring-2 ring-white dark:ring-surface-darkSubtle' : ''
      }`}
      style={{ backgroundColor: color }}
      title={initials}
    >
      {initials}
    </div>
  )
}

export function AvatarGroup({ memberIds = [], max = 3, size = 'sm' }) {
  const members = memberIds
    .map((id) => teamMembers.find((m) => m.id === id))
    .filter(Boolean)
  const visible = members.slice(0, max)
  const overflow = members.length - visible.length

  return (
    <div className="flex items-center -space-x-2">
      {visible.map((m) => (
        <Avatar key={m.id} initials={m.initials} color={m.avatarColor} size={size} ringed />
      ))}
      {overflow > 0 && (
        <div
          className={`flex items-center justify-center rounded-full bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-300 font-semibold ring-2 ring-white dark:ring-surface-darkSubtle ${SIZES[size]}`}
        >
          +{overflow}
        </div>
      )}
    </div>
  )
}
