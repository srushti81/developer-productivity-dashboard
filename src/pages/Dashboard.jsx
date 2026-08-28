import { motion } from 'framer-motion'
import { FolderKanban, ListChecks, CheckCircle2, Clock, TrendingUp } from 'lucide-react'
import { useAppData } from '../context/AppDataContext'
import { StatCard } from '../components/StatCard'
import { WeeklyProductivityChart } from '../components/WeeklyProductivityChart'
import { TaskStatusChart } from '../components/TaskStatusChart'
import { ProjectCard } from '../components/ProjectCard'
import { DashboardSkeleton } from '../components/SkeletonLoaders'
import { ErrorState } from '../components/ErrorState'
import { EmptyState } from '../components/EmptyState'
import { getDashboardStats, getTaskStatusDistribution, weeklyProductivity, currentUser } from '../data/mockData'

export default function Dashboard() {
  const { projects, tasks, status, errorMessage, retry } = useAppData()

  if (status === 'error') {
    return <ErrorState message={errorMessage} onRetry={retry} />
  }

  if (status === 'loading') {
    return <DashboardSkeleton />
  }

  const stats = getDashboardStats(projects, tasks)
  const statusDistribution = getTaskStatusDistribution(tasks)
  const activeProjects = projects.filter((p) => p.status === 'Active').slice(0, 3)

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
      >
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-800 dark:text-slate-50">
            Welcome back, {currentUser.name.split(' ')[0]} 👋
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Here&apos;s what&apos;s happening across your workspace today.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-success-600 bg-success-50 dark:bg-success-500/10 dark:text-success-500 px-3 py-1.5 rounded-full w-fit">
          <TrendingUp size={14} />
          {stats.overallProgress}% overall progress
        </div>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard label="Total Projects" value={stats.totalProjects} icon={FolderKanban} color="primary" index={0} />
        <StatCard label="Total Tasks" value={stats.totalTasks} icon={ListChecks} color="accent" index={1} />
        <StatCard
          label="Completed Tasks"
          value={stats.completedTasks}
          icon={CheckCircle2}
          color="success"
          index={2}
        />
        <StatCard label="Pending Tasks" value={stats.pendingTasks} icon={Clock} color="warning" index={3} />
        <StatCard
          label="Overall Progress"
          value={stats.overallProgress}
          suffix="%"
          icon={TrendingUp}
          color="primary"
          index={4}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <WeeklyProductivityChart data={weeklyProductivity} />
        <TaskStatusChart data={statusDistribution} />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-semibold text-slate-800 dark:text-slate-100">
            Active Projects
          </h2>
          <a href="/projects" className="text-sm font-medium text-primary-500 hover:text-primary-600">
            View all →
          </a>
        </div>
        {activeProjects.length === 0 ? (
          <EmptyState title="No active projects" message="Every project is either completed or on hold right now." />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {activeProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
