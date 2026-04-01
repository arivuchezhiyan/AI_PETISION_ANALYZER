import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const ProtectedRoute = ({ children, requiredRole = null }) => {
  const { isAuthenticated, user, loading } = useAuth()

  // Use local storage as a fallback to prevent race conditions during immediate redirect
  const activeToken = localStorage.getItem('token')
  const isAuth = isAuthenticated || !!activeToken

  let activeUser = user
  if (!activeUser) {
    try {
      activeUser = JSON.parse(localStorage.getItem('user'))
    } catch (e) {}
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin"></div>
      </div>
    )
  }

  if (!isAuth) {
    return <Navigate to="/login" replace />
  }

  if (requiredRole && activeUser?.role !== requiredRole) {
    return <Navigate to="/" replace />
  }

  return children
}

export default ProtectedRoute
