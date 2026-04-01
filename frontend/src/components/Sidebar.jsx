import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Sidebar = () => {
  const { user } = useAuth()
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  const sidebarLinkClass = (active) => 
    `flex items-center gap-3 p-3 rounded-lg font-medium transition-all ${
      active 
        ? 'bg-primary-800 text-white' 
        : 'text-on-surface hover:bg-surface-container'
    }`

  if (user?.role === 'citizen') {
    return (
      <aside className="w-56 bg-surface-container-low border-r border-surface-container p-6 min-h-screen fixed left-0 top-20 overflow-y-auto">
        <div className="space-y-2">
          <Link
            to="/citizen/dashboard"
            className={sidebarLinkClass(isActive('/citizen/dashboard'))}
          >
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </Link>
          <Link
            to="/citizen/submit"
            className={sidebarLinkClass(isActive('/citizen/submit'))}
          >
            <span className="material-symbols-outlined">add</span>
            Submit Petition
          </Link>
          <Link
            to="/citizen/track"
            className={sidebarLinkClass(isActive('/citizen/track'))}
          >
            <span className="material-symbols-outlined">track_changes</span>
            Track Petition
          </Link>
        </div>
      </aside>
    )
  }

  if (user?.role === 'admin') {
    return (
      <aside className="w-56 bg-surface-container-low border-r border-surface-container p-6 min-h-screen fixed left-0 top-20 overflow-y-auto">
        <div className="space-y-2">
          <Link
            to="/admin/dashboard"
            className={sidebarLinkClass(isActive('/admin/dashboard'))}
          >
            <span className="material-symbols-outlined">analytics</span>
            Dashboard
          </Link>
          <Link
            to="/"
            className={sidebarLinkClass(false)}
          >
            <span className="material-symbols-outlined">settings</span>
            Settings
          </Link>
        </div>
      </aside>
    )
  }

  if (user?.role === 'officer') {
    return (
      <aside className="w-56 bg-surface-container-low border-r border-surface-container p-6 min-h-screen fixed left-0 top-20 overflow-y-auto">
        <div className="space-y-2">
          <Link
            to="/officer/dashboard"
            className={sidebarLinkClass(isActive('/officer/dashboard'))}
          >
            <span className="material-symbols-outlined">assignment</span>
            My Petitions
          </Link>
        </div>
      </aside>
    )
  }

  return null
}

export default Sidebar
