export function StatCardSkeleton() {
  return (
    <div className="card p-5">
      <div className="skeleton h-3 w-20 mb-4" />
      <div className="skeleton h-7 w-16 mb-2" />
      <div className="skeleton h-3 w-24" />
    </div>
  )
}

export function ProjectCardSkeleton() {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="skeleton h-4 w-32" />
        <div className="skeleton h-5 w-14 rounded-full" />
      </div>
      <div className="skeleton h-3 w-full mb-1.5" />
      <div className="skeleton h-3 w-4/5 mb-4" />
      <div className="skeleton h-2 w-full rounded-full mb-4" />
      <div className="flex items-center justify-between">
        <div className="skeleton h-3 w-16" />
        <div className="flex -space-x-2">
          <div className="skeleton h-6 w-6 rounded-full" />
          <div className="skeleton h-6 w-6 rounded-full" />
        </div>
      </div>
    </div>
  )
}

export function TableRowSkeleton() {
  return (
    <tr className="border-b border-slate-100 dark:border-white/5">
      {Array.from({ length: 6 }).map((_, i) => (
        <td key={i} className="py-3.5 px-4">
          <div className="skeleton h-3.5 w-full max-w-[100px]" />
        </td>
      ))}
    </tr>
  )
}

export function ChartSkeleton({ height = 280 }) {
  return (
    <div className="card p-5">
      <div className="skeleton h-3.5 w-40 mb-6" />
      <div className="skeleton w-full rounded-xl" style={{ height }} />
    </div>
  )
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <ChartSkeleton />
        <ChartSkeleton />
      </div>
    </div>
  )
}

export function ProjectsGridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <ProjectCardSkeleton key={i} />
      ))}
    </div>
  )
}
