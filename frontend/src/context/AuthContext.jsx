import React, { createContext, useState, useCallback, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { authAPI } from '../services/api'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Initialize auth state from localStorage
  useEffect(() => {
    const storedToken = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')

    if (storedToken && storedUser) {
      setToken(storedToken)
      try {
        setUser(JSON.parse(storedUser))
      } catch (e) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      }
    }

    setLoading(false)
  }, [])

  const register = useCallback(async (name, email, phone, password, role = 'citizen', departmentId = null) => {
    try {
      setError(null)
      setLoading(true)

      const payload = {
        name,
        email,
        phone,
        password,
        role: role
      }

      if (role === 'officer') {
        payload.department_id = departmentId
      }

      const response = await authAPI.register(payload)

      const { user: userData, token: newToken } = response.data

      localStorage.setItem('token', newToken)
      localStorage.setItem('user', JSON.stringify(userData))

      setToken(newToken)
      setUser(userData)

      // Redirect based on role
      if (userData.role === 'citizen') {
        navigate('/citizen/dashboard')
      } else if (userData.role === 'admin') {
        navigate('/admin/dashboard')
      } else if (userData.role === 'officer') {
        navigate('/officer/dashboard')
      }

      return { success: true }
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Registration failed'
      setError(errorMessage)
      return { success: false, error: errorMessage }
    } finally {
      setLoading(false)
    }
  }, [navigate])

  const login = useCallback(async (email, password) => {
    try {
      setError(null)
      setLoading(true)

      const response = await authAPI.login(email, password)

      const { user: userData, token: newToken } = response.data

      localStorage.setItem('token', newToken)
      localStorage.setItem('user', JSON.stringify(userData))

      setToken(newToken)
      setUser(userData)

      // Redirect based on role
      if (userData.role === 'citizen') {
        navigate('/citizen/dashboard')
      } else if (userData.role === 'admin') {
        navigate('/admin/dashboard')
      } else if (userData.role === 'officer') {
        navigate('/officer/dashboard')
      }

      return { success: true }
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Login failed'
      setError(errorMessage)
      return { success: false, error: errorMessage }
    } finally {
      setLoading(false)
    }
  }, [navigate])

  const logout = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    setToken(null)
    setUser(null)
    setError(null)

    navigate('/')
  }, [navigate])

  const value = {
    user,
    token,
    loading,
    error,
    register,
    login,
    logout,
    isAuthenticated: !!token,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = React.useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
