import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { useTheme } from '../context/ThemeContext'
import { CHART_COLORS } from '../utils/helpers'

function CustomTooltip({ active, payload, label, isDark }) {
  if (!active || !payload?.length) return null
  return (
    <div
      className={`rounded-xl border px-3.5 py-2.5 shadow-card text-xs ${
        isDark
          ? 'bg-surface-darkSubtle border-white/10 text-slate-200'
          : 'bg-white border-slate-200 text-slate-700'
      }`}
    >
      <p className="font-semibold mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.fill || p.color }} />
          {p.name}: <span className="font-semibold">{p.value}</span>
        </p>
      ))}
    </div>
  )
}

export function WeeklyProductivityChart({ data }) {
  const { isDark } = useTheme()
  const gridColor = isDark ? 'rgba(255,255,255,0.06)' : '#EEF2F7'
  const tickColor = isDark ? '#94A3B8' : '#94A3B8'

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-1">
        <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100 text-sm">
          Weekly Productivity
        </h3>
        <span className="badge bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-300">
          This week
        </span>
      </div>
      <p className="text-xs text-slate-400 mb-4">Tasks completed per day</p>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barCategoryGap="32%">
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
          <XAxis
            dataKey="day"
            tick={{ fill: tickColor, fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip
            cursor={{ fill: isDark ? 'rgba(255,255,255,0.04)' : '#F8FAFC' }}
            content={<CustomTooltip isDark={isDark} />}
          />
          <Bar
            dataKey="tasksCompleted"
            name="Tasks completed"
            fill={CHART_COLORS.primary}
            radius={[8, 8, 8, 8]}
            maxBarSize={36}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
