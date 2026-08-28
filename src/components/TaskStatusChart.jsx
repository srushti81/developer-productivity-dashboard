import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useTheme } from '../context/ThemeContext'

const STATUS_COLORS = {
  'To Do': '#94A3B8',
  'In Progress': '#2563EB',
  'In Review': '#7C3AED',
  'Done': '#10B981',
}

function CustomTooltip({ active, payload, isDark }) {
  if (!active || !payload?.length) return null
  const item = payload[0]
  return (
    <div
      className={`rounded-xl border px-3.5 py-2.5 shadow-card text-xs ${
        isDark
          ? 'bg-surface-darkSubtle border-white/10 text-slate-200'
          : 'bg-white border-slate-200 text-slate-700'
      }`}
    >
      <p className="flex items-center gap-1.5 font-medium">
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.payload.fill }} />
        {item.name}: <span className="font-semibold">{item.value} tasks</span>
      </p>
    </div>
  )
}

function renderLegend(props) {
  const { payload } = props
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-2 justify-center mt-3">
      {payload.map((entry) => (
        <div key={entry.value} className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
          {entry.value}
        </div>
      ))}
    </div>
  )
}

export function TaskStatusChart({ data }) {
  const { isDark } = useTheme()
  const total = data.reduce((sum, d) => sum + d.value, 0)

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-1">
        <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100 text-sm">
          Task Status Distribution
        </h3>
      </div>
      <p className="text-xs text-slate-400 mb-2">{total} tasks total</p>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={62}
            outerRadius={92}
            paddingAngle={3}
            cornerRadius={6}
            strokeWidth={0}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={STATUS_COLORS[entry.name]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip isDark={isDark} />} />
          <Legend content={renderLegend} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
