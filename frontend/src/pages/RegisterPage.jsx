import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'

const RegisterPage = () => {
  const { register, error, loading } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  })

  const validateForm = () => {
    const errors = {}
    if (!formData.name || formData.name.length < 2) errors.name = 'Name must be at least 2 characters'
    if (!formData.email) errors.email = 'Email is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errors.email = 'Invalid email format'
    if (!formData.phone || !/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      errors.phone = 'Phone must be 10 digits'
    }
    if (!formData.password || formData.password.length < 8) {
      errors.password = 'Password must be at least 8 characters'
    }
    return errors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const errors = validateForm()
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }

    setFieldErrors({})
    await register(formData.name, formData.email, formData.phone, formData.password)
  }

  return (
    <div className="bg-surface-bright min-h-screen">
      <Navbar />

      <section className="py-20 mt-8">
        <div className="max-w-md mx-auto px-4">
          <div className="card-elevated">
            <div className="flex justify-center mb-4">
              <div className="bg-secondary-100 p-4 rounded-full">
                <span className="material-symbols-outlined text-secondary-800" style={{fontSize: '32px'}}>
                  person_add
                </span>
              </div>
            </div>
            <h1 className="text-3xl font-bold text-center mb-2 text-on-surface">Create Account</h1>
            <p className="text-center text-on-surface-variant mb-6">Join Civic Luminary today</p>

            {error && (
              <div className="alert alert-danger mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">error</span>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2 text-on-surface">Full Name</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-3 text-on-surface-variant">
                    person
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className={`pl-10 w-full ${fieldErrors.name ? 'border-red-500 focus:ring-red-500' : ''}`}
                  />
                </div>
                {fieldErrors.name && (
                  <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">info</span>
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-2 text-on-surface">Email Address</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-3 text-on-surface-variant">
                    mail
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={`pl-10 w-full ${fieldErrors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
                  />
                </div>
                {fieldErrors.email && (
                  <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">info</span>
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-2 text-on-surface">Phone Number</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-3 text-on-surface-variant">
                    phone
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="9876543210"
                    maxLength="10"
                    className={`pl-10 w-full ${fieldErrors.phone ? 'border-red-500 focus:ring-red-500' : ''}`}
                  />
                </div>
                {fieldErrors.phone && (
                  <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">info</span>
                    {fieldErrors.phone}
                  </p>
                )}
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2 text-on-surface">Password</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-3 text-on-surface-variant">
                    lock
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className={`pl-10 w-full ${fieldErrors.password ? 'border-red-500 focus:ring-red-500' : ''}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-on-surface-variant hover:text-on-surface transition-colors"
                  >
                    <span className="material-symbols-outlined">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">info</span>
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn btn-primary disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">
                  {loading ? 'hourglass_empty' : 'check_circle'}
                </span>
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>

            <p className="text-center mt-6 text-on-surface-variant">
              Already have an account?{' '}
              <Link to="/login" className="text-primary-800 font-semibold hover:text-primary-900 transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default RegisterPage
