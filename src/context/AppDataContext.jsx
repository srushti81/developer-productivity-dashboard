import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { projects as mockProjects, tasks as mockTasks } from '../data/mockData'

const AppDataContext = createContext(null)

// Simulates a network call to a future backend. Set FORCE_ERROR_ONCE to true
// during development to preview the error state on first load.
const FORCE_ERROR_ONCE = false
let hasErroredOnce = false

function simulateFetch(payload, { delay = 900, shouldFail = false } = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Unable to reach the workspace server. Please check your connection.'))
      } else {
        resolve(payload)
      }
    }, delay)
  })
}

export function AppDataProvider({ children }) {
  const [projects, setProjects] = useState([])
  const [tasks, setTasks] = useState([])
  const [status, setStatus] = useState('loading') // 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('')

  const loadData = useCallback(async () => {
    setStatus('loading')
    setErrorMessage('')
    try {
      const shouldFail = FORCE_ERROR_ONCE && !hasErroredOnce
      const [projectData, taskData] = await Promise.all([
        simulateFetch(mockProjects, { shouldFail }),
        simulateFetch(mockTasks, { delay: 950, shouldFail }),
      ])
      hasErroredOnce = true
      setProjects(projectData)
      setTasks(taskData)
      setStatus('success')
    } catch (err) {
      setErrorMessage(err.message)
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  return (
    <AppDataContext.Provider
      value={{ projects, tasks, status, errorMessage, retry: loadData }}
    >
      {children}
    </AppDataContext.Provider>
  )
}

export function useAppData() {
  const ctx = useContext(AppDataContext)
  if (!ctx) throw new Error('useAppData must be used within an AppDataProvider')
  return ctx
}
