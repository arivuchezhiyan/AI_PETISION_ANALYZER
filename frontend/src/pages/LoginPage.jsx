import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import '../styles/auth.css'

const LoginPage = () => {
  const navigate = useNavigate()
  const { login, register, error, loading } = useAuth()
  const [isRegister, setIsRegister] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [formErrors, setFormErrors] = useState({})
  
  // Login state
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  })

  // Register state
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'citizen',
    departmentId: '',
  })

  const validateLoginForm = () => {
    const errors = {}
    if (!loginData.email) errors.email = 'Email is required'
    if (!loginData.password) errors.password = 'Password is required'
    return errors
  }

  const validateRegisterForm = () => {
    const errors = {}
    if (!registerData.name || registerData.name.length < 2) errors.name = 'Name must be at least 2 characters'
    if (!registerData.email) errors.email = 'Email is required'
    if (!registerData.phone || !/^\d{10}$/.test(registerData.phone.replace(/\D/g, ''))) {
      errors.phone = 'Phone must be 10 digits'
    }
    if (!registerData.password || registerData.password.length < 8) {
      errors.password = 'Password must be at least 8 characters'
    }
    if (registerData.password !== registerData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match'
    }
    if (registerData.role === 'officer' && !registerData.departmentId) {
      errors.departmentId = 'Department selection is required for officers'
    }
    return errors
  }

  const handleLoginChange = (e) => {
    const { name, value } = e.target
    setLoginData(prev => ({ ...prev, [name]: value }))
  }

  const handleRegisterChange = (e) => {
    const { name, value } = e.target
    setRegisterData(prev => ({ ...prev, [name]: value }))
  }

  const handleLoginSubmit = async (e) => {
    e.preventDefault()
    const errors = validateLoginForm()
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }
    setFormErrors({})
    await login(loginData.email, loginData.password)
  }

  const handleRegisterSubmit = async (e) => {
    e.preventDefault()
    const errors = validateRegisterForm()
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }
    setFormErrors({})
    // Call register from auth context
    await register(registerData.name, registerData.email, registerData.phone, registerData.password, registerData.role, registerData.departmentId)
  }

  return (
    <div className="min-h-screen bg-surface font-body text-on-surface flex flex-col">
      {/* Background Decoration */}
      <div className="fixed inset-0 overflow-hidden -z-10">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]"></div>
        <div className="absolute top-[40%] -right-[5%] w-[30%] h-[50%] rounded-full bg-secondary/5 blur-[100px]"></div>
      </div>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          {/* Brand Identity */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-container flex items-center justify-center shadow-lg shadow-primary/20">
                <span className="material-symbols-outlined text-white text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>
                  account_balance
                </span>
              </div>
            </div>
            <h1 className="text-3xl font-black tracking-tighter text-primary font-headline">Civic Luminary</h1>
            <p className="text-on-surface-variant text-sm mt-2 font-medium tracking-wide">
              Empowering Citizen Voice through Governance
            </p>
          </div>

          {/* Auth Card */}
          <div className="authentication-card">
            {/* Toggle Tabs */}
            <div className="auth-toggle">
              <button
                onClick={() => {
                  setIsRegister(false)
                  setFormErrors({})
                }}
                className={`toggle-tab ${!isRegister ? 'active' : ''}`}
              >
                LOGIN
              </button>
              <button
                onClick={() => {
                  setIsRegister(true)
                  setFormErrors({})
                }}
                className={`toggle-tab ${isRegister ? 'active' : ''}`}
              >
                REGISTER
              </button>
              <div className={`toggle-indicator ${isRegister ? 'moved' : ''}`}></div>
            </div>

            {/* Forms Container */}
            <div className="form-container">
              {/* Login Form */}
              {!isRegister && (
                <form onSubmit={handleLoginSubmit} className="auth-form">
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-on-surface mb-1">Welcome back</h2>
                    <p className="text-on-surface-variant text-sm">Enter your credentials to access your dashboard.</p>
                  </div>

                  {error && (
                    <div className="alert alert-danger mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {error}
                    </div>
                  )}

                  <div className="space-y-6">
                    {/* Email */}
                    <div className="space-y-1">
                      <label className="form-label">Email Address</label>
                      <div className="relative">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">mail</span>
                        <input
                          type="email"
                          name="email"
                          value={loginData.email}
                          onChange={handleLoginChange}
                          placeholder="name@example.gov"
                          className="form-control"
                          style={{ paddingLeft: '3rem' }}
                        />
                      </div>
                      {formErrors.email && (
                        <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">info</span>
                          {formErrors.email}
                        </p>
                      )}
                    </div>

                    {/* Password */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="form-label">Password</label>
                        <Link to="/forgot-password" className="text-xs font-bold text-primary hover:text-primary-container transition-colors">
                          Forgot Password?
                        </Link>
                      </div>
                      <div className="relative">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">lock</span>
                        <input
                          type={showPassword ? 'text' : 'password'}
                          name="password"
                          value={loginData.password}
                          onChange={handleLoginChange}
                          placeholder="••••••••"
                          className="form-control"
                          style={{ paddingLeft: '3rem', paddingRight: '3rem' }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors"
                        >
                          <span className="material-symbols-outlined">
                            {showPassword ? 'visibility_off' : 'visibility'}
                          </span>
                        </button>
                      </div>
                      {formErrors.password && (
                        <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">info</span>
                          {formErrors.password}
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn btn-secondary w-full py-4 flex items-center justify-center space-x-2 disabled:opacity-50"
                    >
                      <span>{loading ? 'Signing in...' : 'SIGN IN TO PORTAL'}</span>
                      <span className="material-symbols-outlined text-xl">arrow_forward</span>
                    </button>
                  </div>
                </form>
              )}

              {/* Register Form */}
              {isRegister && (
                <form onSubmit={handleRegisterSubmit} className="auth-form">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-on-surface mb-1">Create Account</h2>
                    <p className="text-on-surface-variant text-sm">Join our platform to start making a civic impact.</p>
                  </div>

                  {error && (
                    <div className="alert alert-danger mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {error}
                    </div>
                  )}

                  <div className="space-y-4">
                    {/* Role Selection */}
                    <div className="bg-surface-container-lowest p-1 rounded-xl border border-outline-variant flex mb-2">
                      <button
                        type="button"
                        onClick={() => setRegisterData(prev => ({ ...prev, role: 'citizen', departmentId: '' }))}
                        className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors ${registerData.role === 'citizen' ? 'bg-primary text-white shadow-sm' : 'text-on-surface-variant hover:bg-surface-container'}`}
                      >
                        Citizen
                      </button>
                      <button
                        type="button"
                        onClick={() => setRegisterData(prev => ({ ...prev, role: 'officer' }))}
                        className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors ${registerData.role === 'officer' ? 'bg-primary text-white shadow-sm' : 'text-on-surface-variant hover:bg-surface-container'}`}
                      >
                        Department Officer
                      </button>
                    </div>

                    {/* Department Selection (Only if Officer) */}
                    {registerData.role === 'officer' && (
                      <div className="space-y-1 bg-primary/5 p-4 rounded-xl border border-primary/20 mb-4 transform transition-all duration-300">
                        <label className="form-label text-primary font-bold">Select Your Department</label>
                        <select
                          name="departmentId"
                          value={registerData.departmentId}
                          onChange={handleRegisterChange}
                          className="form-control w-full bg-white transition-all cursor-pointer"
                        >
                          <option value="">-- Choose Department --</option>
                          <option value="1">Water Supply</option>
                          <option value="2">Road & Transport</option>
                          <option value="3">Electricity</option>
                          <option value="4">Sanitation</option>
                          <option value="5">Public Safety</option>
                          <option value="6">Others</option>
                        </select>
                        {formErrors.departmentId && (
                          <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                            <span className="material-symbols-outlined text-xs">error</span>
                            {formErrors.departmentId}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Name */}
                    <div className="space-y-1">
                      <label className="form-label">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={registerData.name}
                        onChange={handleRegisterChange}
                        placeholder="John Doe"
                        className="form-control"
                      />
                      {formErrors.name && (
                        <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">info</span>
                          {formErrors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label className="form-label">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={registerData.email}
                        onChange={handleRegisterChange}
                        placeholder="john@example.com"
                        className="form-control"
                      />
                      {formErrors.email && (
                        <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">info</span>
                          {formErrors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="space-y-1">
                      <label className="form-label">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={registerData.phone}
                        onChange={handleRegisterChange}
                        placeholder="+91 00000 00000"
                        className="form-control"
                      />
                      {formErrors.phone && (
                        <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">info</span>
                          {formErrors.phone}
                        </p>
                      )}
                    </div>

                    {/* Password Fields */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="form-label">Password</label>
                        <input
                          type="password"
                          name="password"
                          value={registerData.password}
                          onChange={handleRegisterChange}
                          placeholder="••••••••"
                          className="form-control text-sm py-2"
                        />
                        {formErrors.password && (
                          <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                            <span className="material-symbols-outlined text-xs">info</span>
                            {formErrors.password}
                          </p>
                        )}
                      </div>
                      <div className="space-y-1">
                        <label className="form-label">Confirm</label>
                        <input
                          type="password"
                          name="confirmPassword"
                          value={registerData.confirmPassword}
                          onChange={handleRegisterChange}
                          placeholder="••••••••"
                          className="form-control text-sm py-2"
                        />
                        {formErrors.confirmPassword && (
                          <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                            <span className="material-symbols-outlined text-xs">info</span>
                            {formErrors.confirmPassword}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-secondary w-full py-4 flex items-center justify-center space-x-2 disabled:opacity-50"
                      >
                        <span>{loading ? 'Creating Account...' : 'REGISTER CITIZEN ACCOUNT'}</span>
                        <span className="material-symbols-outlined text-xl">person_add</span>
                      </button>
                      <p className="text-[10px] text-center mt-4 text-on-surface-variant px-4">
                        By registering, you agree to the Civic Luminary{' '}
                        <a href="#" className="underline">Terms of Service</a> and{' '}
                        <a href="#" className="underline">Privacy Policy</a>.
                      </p>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Social/Alternative Login */}
          <div className="mt-8">
            <div className="flex items-center space-x-4 mb-6">
              <div className="h-[1px] flex-grow bg-outline-variant/30"></div>
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-tighter">or continue with</span>
              <div className="h-[1px] flex-grow bg-outline-variant/30"></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button className="btn btn-outlined py-3 flex items-center justify-center space-x-2">
                <span className="material-symbols-outlined">account_circle</span>
                <span className="text-sm font-bold">Google</span>
              </button>
              <button className="btn btn-outlined py-3 flex items-center justify-center space-x-2">
                <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>fingerprint</span>
                <span className="text-sm font-bold">Aadhar</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 px-6 text-center">
        <p className="text-xs font-medium text-on-surface-variant opacity-60">
          © 2024 Civic Luminary. Official Citizen Engagement Portal.
        </p>
      </footer>
    </div>
  )
}

export default LoginPage
