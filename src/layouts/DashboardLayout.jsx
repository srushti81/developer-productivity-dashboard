import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from '../components/Sidebar'
import { Navbar } from '../components/Navbar'
import { useGlobalSearch } from '../context/GlobalSearchContext'

export function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { globalSearch, setGlobalSearch } = useGlobalSearch()

  return (
    <div className="min-h-screen flex bg-surface-subtle dark:bg-surface-dark">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex-1 min-w-0 flex flex-col">
        <Navbar
          onMenuClick={() => setMobileOpen(true)}
          globalSearch={globalSearch}
          onGlobalSearchChange={setGlobalSearch}
        />
        <main className="flex-1 px-4 sm:px-6 py-6 max-w-[1600px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
