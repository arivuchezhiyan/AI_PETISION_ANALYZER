import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import '../styles/dashboard.css'

const CitizenDashboard = () => {
  const { user, logout } = useAuth()
  const [showNotifications, setShowNotifications] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [activePetition, setActivePetition] = useState({
    id: '#GGV-9234',
    title: 'Waste Management Reform in Sector 14',
    category: 'Public Health',
    date: '24 Oct, 2023',
    phase: 'In Process',
    progress: 50,
    status: 'in-process'
  })

  const petitionRecords = [
    {
      id: '#GGV-8102',
      title: 'Street Light Restoration - Main Road',
      category: 'Infrastructure',
      date: 'Oct 12, 2023',
      icon: 'streetview',
      status: 'resolved'
    },
    {
      id: '#GGV-7856',
      title: 'Water Supply Leakage Monitoring',
      category: 'Utilities',
      date: 'Sept 28, 2023',
      icon: 'water_drop',
      status: 'resolved'
    }
  ]

  const stats = [
    { label: 'Total Filed', value: '03' },
    { label: 'Resolved', value: '02' }
  ]

  const getUserName = () => {
    return user?.name || 'Citizen'
  }

  return (
    <div className="min-h-screen bg-surface font-body text-on-surface pb-32">
      {/* Top Navigation */}
      <nav className="glass-nav sticky top-0 z-50">
        <div className="flex justify-between items-center px-4 h-16 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-3">
            <div className="relative">
              <button 
                onClick={() => setShowMenu(!showMenu)}
                className="p-2 text-primary hover:bg-surface-container rounded-full transition-colors"
              >
                <span className="material-symbols-outlined">menu</span>
              </button>
              
              {showMenu && (
                <div className="absolute top-12 left-0 w-48 bg-white border border-outline rounded-lg shadow-lg py-2 z-50">
                  <button 
                    onClick={logout}
                    className="w-full text-left px-4 py-2 hover:bg-surface-container text-error font-medium"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
            <span className="text-lg font-bold tracking-tighter text-primary">Civic Luminary</span>
          </div>
            
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-primary hover:bg-surface-container rounded-full transition-colors"
              >
                <span className="material-symbols-outlined">notifications</span>
                <span className="absolute top-2 right-2 w-2 h-2 bg-secondary rounded-full"></span>
              </button>

              {/* Notification Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-outline-variant/20 overflow-hidden z-50 animate-fadeIn">
                  <div className="p-4 border-b border-outline-variant/20 bg-surface-container-lowest">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-on-surface">Notifications</h3>
                      <span className="text-xs font-bold text-secondary bg-secondary/10 px-2 py-1 rounded-md">2 New</span>
                    </div>
                  </div>
                  
                  <div className="max-h-[60vh] overflow-y-auto">
                    <div className="p-4 border-b border-outline-variant/10 hover:bg-surface-container-lowest transition-colors cursor-pointer opacity-100 bg-primary/5">
                      <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-primary text-sm">mark_email_read</span>
                        </div>
                        <div>
                          <p className="text-sm font-bold text-on-surface mb-1">Petition Approved</p>
                          <p className="text-xs text-on-surface-variant leading-relaxed">Your petition 'Broken Streetlights' has been approved by the Department of Utilities.</p>
                          <p className="text-[10px] text-outline mt-2 font-medium">Just now</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 border-b border-outline-variant/10 hover:bg-surface-container-lowest transition-colors cursor-pointer opacity-100 bg-primary/5">
                      <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-secondary text-sm">rocket_launch</span>
                        </div>
                        <div>
                          <p className="text-sm font-bold text-on-surface mb-1">Welcome to Civic Luminary</p>
                          <p className="text-xs text-on-surface-variant leading-relaxed">Thank you for joining. Start by submitting your first petition!</p>
                          <p className="text-[10px] text-outline mt-2 font-medium">2 hours ago</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-surface-container-lowest text-center border-t border-outline-variant/20">
                    <button className="text-xs font-bold text-primary hover:text-primary-container transition-colors" onClick={() => setShowNotifications(false)}>Mark all as read</button>
                  </div>
                </div>
              )}
            </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-6 pb-8 px-4 max-w-5xl mx-auto space-y-10">
        {/* Welcome Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-container p-8 md:p-12 text-white shadow-2xl shadow-primary/20">
          <div className="relative z-10">
            <p className="text-primary-fixed font-medium tracking-wide uppercase text-sm mb-2">Citizen Portal</p>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-4">
              Namaste, {getUserName()}
            </h1>
            <p className="text-on-primary-container/80 max-w-xl text-lg leading-relaxed">
              Your active engagement shapes the future of our community. Track your grievances and contribute to civic progress.
            </p>
          </div>
          {/* Decorative shapes */}
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -right-10 bottom-0 w-64 h-64 bg-secondary/20 rounded-full blur-2xl"></div>
        </section>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left Column: Active Petition */}
          <div className="md:col-span-8 space-y-8">
            <div className="flex justify-between items-end px-2">
              <h2 className="text-2xl font-bold tracking-tight text-on-surface">Active Petition</h2>
              <Link to="/citizen/petitions" className="text-sm font-semibold text-primary cursor-pointer hover:underline">
                View All
              </Link>
            </div>

            {/* Featured Petition Card */}
            <div className="card-elevated rounded-3xl p-6 md:p-8">
              <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-mono font-bold text-on-surface-variant">{activePetition.id}</span>
                    <span className="px-3 py-1 bg-secondary-container/20 text-on-secondary-container text-xs font-bold rounded-full uppercase tracking-wider">
                      {activePetition.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-on-surface leading-tight">{activePetition.title}</h3>
                  <p className="text-on-surface-variant mt-2">Submitted on {activePetition.date}</p>
                </div>
                <div className="bg-primary/5 px-4 py-2 rounded-xl">
                  <span className="text-xs font-bold text-primary uppercase block">Current Phase</span>
                  <span className="text-lg font-bold text-primary">{activePetition.phase}</span>
                </div>
              </div>

              {/* Progress Stepper */}
              <div className="relative py-8 px-4">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-surface-container-highest -translate-y-1/2 rounded-full"></div>
                <div
                  className="absolute top-1/2 left-0 h-1 bg-primary -translate-y-1/2 rounded-full transition-all duration-500"
                  style={{width: `${activePetition.progress}%`}}
                ></div>

                <div className="relative flex justify-between">
                  {/* Step 1 - Received */}
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-lg shadow-primary/30 ring-4 ring-surface-container-lowest z-10">
                      <span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>check</span>
                    </div>
                    <span className="text-xs font-bold text-on-surface">Received</span>
                  </div>

                  {/* Step 2 - In Process */}
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-lg shadow-primary/30 ring-4 ring-surface-container-lowest z-10">
                      <span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>schedule</span>
                    </div>
                    <span className="text-xs font-bold text-primary">In Process</span>
                  </div>

                  {/* Step 3 - Resolved */}
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-surface-container-highest text-outline flex items-center justify-center ring-4 ring-surface-container-lowest z-10">
                      <span className="material-symbols-outlined text-sm">task_alt</span>
                    </div>
                    <span className="text-xs font-bold text-outline">Resolved</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Previous Records */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-on-surface-variant px-2">Previous Records</h3>
              {petitionRecords.map((record) => (
                <div key={record.id} className="group bg-surface-container-low hover:bg-surface-container-lowest p-5 rounded-2xl flex items-center justify-between transition-all duration-300 cursor-pointer">
                  <div className="flex gap-5 items-center">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined">{record.icon}</span>
                    </div>
                    <div>
                      <span className="text-xs font-mono font-medium text-outline">{record.id}</span>
                      <h4 className="font-bold text-on-surface">{record.title}</h4>
                      <p className="text-xs text-on-surface-variant">{record.category} • {record.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-700 text-[10px] font-black uppercase">
                      Resolved
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Stats & CTA */}
          <div className="md:col-span-4 space-y-6">
            {/* Submit CTA Card */}
            <div className="bg-secondary rounded-3xl p-8 text-white shadow-xl shadow-secondary/20 relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4">Have a Concern?</h3>
                <p className="text-white/80 mb-6 text-sm">
                  Official complaints are registered directly with the Department of Grievances for immediate review.
                </p>
                <Link
                  to="/citizen/submit"
                  className="w-full bg-white text-secondary font-bold py-4 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
                >
                  <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>add_circle</span>
                  Submit New Petition
                </Link>
              </div>
              <div className="absolute -bottom-6 -right-6 text-white/10 rotate-12 group-hover:rotate-0 transition-transform duration-500">
                <span className="material-symbols-outlined text-9xl" style={{fontVariationSettings: "'FILL' 1"}}>edit_document</span>
              </div>
            </div>

            {/* Stats Card */}
            <div className="bg-surface-container-low rounded-3xl p-6 space-y-6">
              <h3 className="font-bold text-on-surface">My Impact</h3>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, idx) => (
                  <div key={idx} className="bg-surface-container-lowest p-4 rounded-2xl">
                    <span className="text-3xl font-black text-primary">{stat.value}</span>
                    <span className="block text-xs font-bold text-outline-variant uppercase mt-1">{stat.label}</span>
                  </div>
                ))}
              </div>
              <div className="bg-primary/5 rounded-2xl p-4 flex items-center gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-lg" style={{fontVariationSettings: "'FILL' 1"}}>verified_user</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface">Verified Profile</p>
                  <p className="text-[10px] text-outline">Aadhar Linked System</p>
                </div>
              </div>
            </div>

            {/* Info Card with Image */}
            <div className="rounded-3xl overflow-hidden aspect-video relative bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
              <div className="text-center">
                <span className="material-symbols-outlined text-6xl text-primary/20" style={{fontVariationSettings: "'FILL' 1"}}>event</span>
                <p className="text-on-surface-variant mt-2 text-sm">Community Event Updates</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full h-20 bg-white/80 backdrop-blur-xl flex justify-around items-center px-4 pb-2 z-50 rounded-t-2xl shadow-[0_-8px_24px_-6px_rgba(0,101,101,0.12)] border-t border-outline-variant/20">
        <Link
          to="/citizen/dashboard"
          className="nav-item active flex flex-col items-center justify-center text-primary bg-primary/10 rounded-xl px-3 py-1 transition-all"
        >
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[11px] font-medium tracking-wide uppercase">Dashboard</span>
        </Link>
        <Link
          to="/citizen/petitions"
          className="nav-item flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all"
        >
          <span className="material-symbols-outlined">description</span>
          <span className="text-[11px] font-medium tracking-wide uppercase">My Petitions</span>
        </Link>
        <Link
          to="/citizen/submit"
          className="nav-item flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all"
        >
          <span className="material-symbols-outlined">add_circle</span>
          <span className="text-[11px] font-medium tracking-wide uppercase">Submit</span>
        </Link>
        <Link
          to="/citizen/track"
          className="nav-item flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all"
        >
          <span className="material-symbols-outlined">analytics</span>
          <span className="text-[11px] font-medium tracking-wide uppercase">Track</span>
        </Link>
      </nav>
    </div>
  )
}

export default CitizenDashboard
