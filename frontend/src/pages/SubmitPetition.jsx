import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { petitionAPI } from '../services/api'
import '../styles/petition-form.css'

const SubmitPetition = () => {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(2)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    title: '',
    category: 'infrastructure',
    description: '',
    isUrgent: false,
    imageFile: null,
    voiceFile: null
  })

  const categories = [
    { id: 'infrastructure', label: 'Infrastructure', icon: 'home_repair_service' },
    { id: 'health', label: 'Health', icon: 'health_and_safety' },
    { id: 'utilities', label: 'Utilities', icon: 'bolt' },
    { id: 'education', label: 'Education', icon: 'school' }
  ]

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleCategoryChange = (categoryId) => {
    setFormData(prev => ({ ...prev, category: categoryId }))
  }

  const handleFileChange = (e) => {
    const { name, files } = e.target
    if (files && files.length > 0) {
      setFormData(prev => ({ ...prev, [name]: files[0] }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // basic validation
    if (!formData.title || formData.title.length < 5) {
      setError('Title must be at least 5 characters long')
      return
    }
    if (!formData.description || formData.description.length < 50) {
      setError('Description must be at least 50 characters long')
      return
    }

    try {
      setLoading(true)
      setError('')
      const payload = new FormData()
      payload.append('title', formData.title)
      payload.append('category', formData.category)
      payload.append('description', formData.description)
      payload.append('urgency_level', formData.isUrgent ? 'high' : 'low')
      if (formData.imageFile) payload.append('image', formData.imageFile)
      if (formData.voiceFile) payload.append('voice', formData.voiceFile)

      const response = await petitionAPI.submit(payload)
      if (response && response.data) {
         navigate('/citizen/petitions')
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit petition')
    } finally {
      setLoading(false)
    }
  }

  const getStepProgress = () => {
    return ((currentStep) / 3) * 100
  }

  return (
    <div className="min-h-screen bg-surface font-body text-on-surface pb-32">
      {/* Top Navigation */}
      <header className="glass-nav sticky top-0 z-50 border-b border-outline-variant/20">
        <div className="flex justify-between items-center px-4 h-16 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-4">
            <button className="p-2 text-primary hover:bg-surface-container rounded-full transition-colors">
              <span className="material-symbols-outlined">menu</span>
            </button>
            <h1 className="text-xl font-bold tracking-tighter text-primary">Civic Luminary</h1>
          </div>
          <button className="p-2 text-primary hover:bg-surface-container rounded-full transition-colors">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-6 px-4 max-w-2xl mx-auto">
        {/* Hero Section */}
        <div className="mb-6">
          <h2 className="text-3xl font-black tracking-tight text-on-surface mb-2">Create Petition</h2>
          <p className="text-on-surface-variant font-medium">
            Empower your community by raising your voice for change.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-xl font-medium flex items-center gap-2">
            <span className="material-symbols-outlined">error</span>
            {error}
          </div>
        )}

        {/* Stepper Component */}
        <div className="flex items-center justify-between mb-12 px-2">
          {/* Step 1 */}
          <div className="flex flex-col items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${
              currentStep >= 1 ? 'bg-primary text-on-primary shadow-primary/20' : 'bg-surface-container-highest text-on-surface-variant'
            }`}>
              <span className="material-symbols-outlined text-sm">person</span>
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-widest ${
              currentStep >= 1 ? 'text-primary' : 'text-on-surface-variant'
            }`}>Info</span>
          </div>

          {/* Connector 1 */}
          <div className={`step-connector mx-4 rounded-full flex-1 h-1 ${
            currentStep >= 2 ? 'bg-primary' : 'bg-surface-container-highest'
          }`}></div>

          {/* Step 2 */}
          <div className="flex flex-col items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${
              currentStep >= 2 ? 'bg-primary text-on-primary shadow-primary/20' : 'bg-surface-container-highest text-on-surface-variant'
            }`}>
              <span className="material-symbols-outlined text-sm">edit_note</span>
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-widest ${
              currentStep >= 2 ? 'text-primary' : 'text-on-surface-variant'
            }`}>Details</span>
          </div>

          {/* Connector 2 */}
          <div className={`step-connector mx-4 rounded-full flex-1 h-1 ${
            currentStep >= 3 ? 'bg-primary' : 'bg-surface-container-highest'
          }`}></div>

          {/* Step 3 */}
          <div className="flex flex-col items-center gap-2 opacity-50">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              currentStep >= 3 ? 'bg-primary text-on-primary shadow-lg shadow-primary/20' : 'bg-surface-container-highest text-on-surface-variant'
            }`}>
              <span className="material-symbols-outlined text-sm">cloud_upload</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Submit</span>
          </div>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* STEP 2: Complaint Details */}
          <section className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm">
            <div className="mb-8">
              <span className="text-[11px] font-bold text-secondary uppercase tracking-[0.2em] block mb-2">Step 2 of 3</span>
              <h3 className="text-xl font-bold text-on-surface">Complaint Details</h3>
            </div>

            <div className="space-y-10">
              {/* Title Input */}
              <div className="group">
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 group-focus-within:text-primary transition-colors" htmlFor="petition-title">
                  Petition Title
                </label>
                <input
                  id="petition-title"
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Broken Streetlights on Main Ave"
                  className="w-full bg-surface-container-high border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-0 py-3 text-lg font-medium transition-all placeholder:text-outline-variant/60"
                />
              </div>

              {/* Category Selection */}
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-3">
                  Category
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 text-sm font-semibold transition-all ${
                        formData.category === cat.id
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-transparent bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                      }`}
                    >
                      <span className="material-symbols-outlined text-lg">{cat.icon}</span>
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description Textarea */}
              <div className="group">
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 group-focus-within:text-primary transition-colors" htmlFor="description">
                  Detailed Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Please describe the issue in detail, including exact location and duration..."
                  rows="5"
                  className="w-full bg-surface-container-high border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-0 py-3 text-base leading-relaxed transition-all placeholder:text-outline-variant/60"
                ></textarea>
              </div>

              {/* Urgency Toggle */}
              <div className="flex items-center justify-between p-5 bg-surface-container-low rounded-2xl border border-outline-variant/10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 text-secondary flex items-center justify-center">
                    <span className="material-symbols-outlined">priority_high</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-on-surface">Mark as Urgent</p>
                    <p className="text-[11px] text-on-surface-variant">Prioritize this for immediate review</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="isUrgent"
                    checked={formData.isUrgent}
                    onChange={handleChange}
                    className="sr-only peer"
                  />
                  <div className="w-14 h-7 bg-outline-variant peer-checked:bg-secondary peer-focus:outline-none rounded-full peer after:content-[''] after:absolute after:top-[4px] after:start-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-6 after:transition-all peer-checked:after:translate-x-full"></div>
                </label>
              </div>
            </div>
          </section>

          {/* STEP 3 Preview: Uploads */}
          <section className="bg-surface-container-low p-8 rounded-3xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-[0.2em] block mb-1">Step 3 of 3</span>
                <h3 className="text-xl font-bold text-on-surface">Supporting Evidence</h3>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant/40">lock</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Image Upload */}
              <label className="relative group cursor-pointer">
                <div className={`flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-2xl transition-all ${
                  formData.imageFile 
                  ? 'border-primary bg-primary/10' 
                  : 'border-outline-variant bg-white hover:border-primary hover:bg-primary/5'
                }`}>
                  <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-primary">
                      {formData.imageFile ? 'check_circle' : 'add_a_photo'}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-on-surface">
                    {formData.imageFile ? formData.imageFile.name : 'Upload Image'}
                  </p>
                  {!formData.imageFile && (
                    <p className="text-[10px] text-on-surface-variant mt-1 text-center">JPG, PNG up to 5MB</p>
                  )}
                </div>
                <input 
                  type="file" 
                  name="imageFile" 
                  accept="image/*" 
                  className="hidden" 
                  onChange={handleFileChange}
                />
              </label>

              {/* Voice Recording */}
              <label className="relative group cursor-pointer">
                <div className={`flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-2xl transition-all ${
                  formData.voiceFile 
                  ? 'border-secondary bg-secondary/10' 
                  : 'border-outline-variant bg-white hover:border-secondary hover:bg-secondary/5'
                }`}>
                  <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-secondary">
                      {formData.voiceFile ? 'check_circle' : 'mic'}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-on-surface">
                    {formData.voiceFile ? formData.voiceFile.name : 'Voice Note'}
                  </p>
                  {!formData.voiceFile && (
                    <p className="text-[10px] text-on-surface-variant mt-1 text-center">Record your testimony</p>
                  )}
                </div>
                <input 
                  type="file" 
                  name="voiceFile" 
                  accept="audio/*" 
                  className="hidden" 
                  onChange={handleFileChange}
                />
              </label>
            </div>
          </section>

          {/* CTA Section */}
          <div className="pt-8 flex flex-col items-center gap-6">
            <button
              type="submit"
              className="w-full bg-secondary text-on-secondary py-5 rounded-full text-sm font-bold uppercase tracking-widest shadow-xl shadow-secondary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-3 hover:shadow-secondary/40"
            >
              Submit Petition
              <span className="material-symbols-outlined text-lg" style={{fontVariationSettings: "'FILL' 1"}}>rocket_launch</span>
            </button>
            <button
              type="button"
              className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest hover:text-primary transition-colors"
            >
              Save as Draft
            </button>
          </div>
        </form>
      </main>

      {/* Background Decorations */}
      <div className="fixed top-20 right-[-10%] w-[50%] h-[30%] bg-primary/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>
      <div className="fixed bottom-20 left-[-10%] w-[50%] h-[30%] bg-secondary/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full h-20 flex justify-around items-center px-4 pb-2 bg-white/80 backdrop-blur-xl z-50 rounded-t-2xl shadow-[0_-8px_24px_-6px_rgba(0,101,101,0.12)] border-t border-outline-variant/20">
        <Link to="/citizen/dashboard" className="nav-item flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[11px] font-medium tracking-wide uppercase mt-1">Dashboard</span>
        </Link>
        <Link to="/citizen/petitions" className="nav-item flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all">
          <span className="material-symbols-outlined">description</span>
          <span className="text-[11px] font-medium tracking-wide uppercase mt-1">My Petitions</span>
        </Link>
        <button className="nav-item active flex flex-col items-center justify-center text-primary bg-primary/10 rounded-lg px-3 py-1 transition-all">
          <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>add_circle</span>
          <span className="text-[11px] font-medium tracking-wide uppercase mt-1">Submit</span>
        </button>
        <Link to="/citizen/track" className="nav-item flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all">
          <span className="material-symbols-outlined">analytics</span>
          <span className="text-[11px] font-medium tracking-wide uppercase mt-1">Track</span>
        </Link>
      </nav>
    </div>
  )
}

export default SubmitPetition
