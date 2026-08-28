import { createContext, useContext, useState } from 'react'

const GlobalSearchContext = createContext(null)

export function GlobalSearchProvider({ children }) {
  const [globalSearch, setGlobalSearch] = useState('')
  return (
    <GlobalSearchContext.Provider value={{ globalSearch, setGlobalSearch }}>
      {children}
    </GlobalSearchContext.Provider>
  )
}

export function useGlobalSearch() {
  const ctx = useContext(GlobalSearchContext)
  if (!ctx) throw new Error('useGlobalSearch must be used within GlobalSearchProvider')
  return ctx
}
