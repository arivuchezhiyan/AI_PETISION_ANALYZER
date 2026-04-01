import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="glass-nav fixed top-0 w-full z-50 border-b border-surface-container">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 font-bold text-xl text-gradient">
          <span className="material-symbols-outlined text-primary-800" style={{fontSize: '28px'}}>public</span>
          <span>Civic Luminary</span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6">
          {isAuthenticated ? (
            <>
              <span className="text-on-surface-variant text-sm font-medium">Hi, {user?.name?.split(' ')[0]}</span>
              <button
                onClick={handleLogout}
                className="btn btn-secondary text-sm"
              >
                <span className="material-symbols-outlined text-sm mr-1">logout</span>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-on-surface hover:text-primary-800 font-medium transition-colors flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">login</span>
                Login
              </Link>
              <Link to="/register" className="btn btn-primary text-sm flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">person_add</span>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
