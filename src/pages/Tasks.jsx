import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { useAppData } from '../context/AppDataContext'
import { useGlobalSearch } from '../context/GlobalSearchContext'
import { useDebounce } from '../hooks/useDebounce'
import { SearchFilterBar } from '../components/SearchFilterBar'
import { TaskTable } from '../components/TaskTable'
import { TableRowSkeleton } from '../components/SkeletonLoaders'
import { ErrorState } from '../components/ErrorState'
import { EmptyState } from '../components/EmptyState'
import { PRIORITIES, TASK_STATUSES } from '../data/mockData'

export default function Tasks() {
  const { tasks, status, errorMessage, retry } = useAppData()
  const { globalSearch } = useGlobalSearch()
  const [localSearch, setLocalSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')

  const search = useDebounce(localSearch || globalSearch, 200)

  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      const matchesSearch =
        !search ||
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.projectTitle.toLowerCase().includes(search.toLowerCase())
      const matchesStatus = statusFilter === 'All' || t.status === statusFilter
      const matchesPriority = priorityFilter === 'All' || t.priority === priorityFilter
      return matchesSearch && matchesStatus && matchesPriority
    })
  }, [tasks, search, statusFilter, priorityFilter])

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
      >
        <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-800 dark:text-slate-50">
          Tasks
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          {status === 'success' ? `${tasks.length} tasks tracked across all projects` : 'Loading tasks…'}
        </p>
      </motion.div>

      <SearchFilterBar
        searchValue={localSearch}
        onSearchChange={setLocalSearch}
        searchPlaceholder="Search tasks by title or project..."
        filters={[
          {
            label: 'Status',
            value: statusFilter,
            onChange: setStatusFilter,
            options: TASK_STATUSES,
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
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <tbody>
              {Array.from({ length: 8 }).map((_, i) => (
                <TableRowSkeleton key={i} />
              ))}
            </tbody>
          </table>
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No tasks found"
          message="Try adjusting your search or filters to find what you're looking for."
          actionLabel="Clear filters"
          onAction={clearAll}
        />
      ) : (
        <TaskTable tasks={filtered} />
      )}
    </div>
  )
}
