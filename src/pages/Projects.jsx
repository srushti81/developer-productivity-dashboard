import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useAppData } from '../context/AppDataContext'
import { useGlobalSearch } from '../context/GlobalSearchContext'
import { useDebounce } from '../hooks/useDebounce'
import { ProjectCard } from '../components/ProjectCard'
import { SearchFilterBar } from '../components/SearchFilterBar'
import { ProjectsGridSkeleton } from '../components/SkeletonLoaders'
import { ErrorState } from '../components/ErrorState'
import { EmptyState } from '../components/EmptyState'
import { PRIORITIES, PROJECT_STATUSES } from '../data/mockData'

export default function Projects() {
  const { projects, status, errorMessage, retry } = useAppData()
  const { globalSearch } = useGlobalSearch()
  const [localSearch, setLocalSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')

  const search = useDebounce(localSearch || globalSearch, 200)

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      const matchesStatus = statusFilter === 'All' || p.status === statusFilter
      const matchesPriority = priorityFilter === 'All' || p.priority === priorityFilter
      return matchesSearch && matchesStatus && matchesPriority
    })
  }, [projects, search, statusFilter, priorityFilter])

  const activeFilterCount = [statusFilter, priorityFilter].filter((f) => f !== 'All').length + (localSearch ? 1 : 0)

  function clearAll() {
    setLocalSearch('')
    setStatusFilter('All')
    setPriorityFilter('All')
  }

  if (status === 'error') {
    return <ErrorState message={errorMessage} onRetry={retry} />
  }

  return (
    <div className="space-y-5">
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
      >
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-800 dark:text-slate-50">
            Projects
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {status === 'success' ? `${projects.length} projects across your workspace` : 'Loading projects…'}
          </p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-500 text-white text-sm font-medium hover:bg-primary-600 transition-colors shadow-soft w-fit">
          <Plus size={16} />
          New Project
        </button>
      </motion.div>

      <SearchFilterBar
        searchValue={localSearch}
        onSearchChange={setLocalSearch}
        searchPlaceholder="Search projects by name or description..."
        filters={[
          {
            label: 'Status',
            value: statusFilter,
            onChange: setStatusFilter,
            options: PROJECT_STATUSES,
          },
          {
            label: 'Priority',
            value: priorityFilter,
            onChange: setPriorityFilter,
            options: PRIORITIES,
          },
        ]}
        activeFilterCount={activeFilterCount}
        onClearAll={clearAll}
      />

      {status === 'loading' ? (
        <ProjectsGridSkeleton />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No projects found"
          message="Try adjusting your search or filters to find what you're looking for."
          actionLabel="Clear filters"
          onAction={clearAll}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      )}
    </div>
  )
}
