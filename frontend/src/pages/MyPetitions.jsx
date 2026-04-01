import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { petitionAPI } from '../services/api'
import '../styles/my-petitions.css'

const MyPetitions = () => {
  const [filterStatus, setFilterStatus] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [petitions, setPetitions] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const fetchPetitions = async () => {
        try {
            const response = await petitionAPI.getMyPetitions()
            setPetitions(response.data.petitions || [])
        } catch (error) {
            console.error(error)
        }
    }
    fetchPetitions()
  }, [])

  const getStatusColor = (status) => {
    switch(status) {
      case 'In Progress': return { bg: 'bg-primary/10', text: 'text-primary' }
      case 'Under Review': return { bg: 'bg-secondary/10', text: 'text-secondary' }
      case 'Resolved': return { bg: 'bg-tertiary/10', text: 'text-tertiary' }
      case 'Pending': return { bg: 'bg-on-surface-variant/5', text: 'text-on-surface-variant' }
      default: return { bg: 'bg-surface-container', text: 'text-on-surface' }
    }
  }

  const filteredPetitions = petitions.filter(p => {
    const matchesStatus = filterStatus === 'all' || p.status.toLowerCase() === filterStatus.toLowerCase()
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesStatus && matchesSearch
  })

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
      <main className="pt-6 px-4 max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="mb-10">
          <h2 className="text-3xl font-black tracking-tight text-on-surface mb-2">My Petitions</h2>
          <p className="text-on-surface-variant font-medium">
            Track and manage all your submitted petitions
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {/* Search Input */}
            <div className="group">
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-4 text-on-surface-variant">search</span>
                <input
                  type="text"
                  placeholder="Search petitions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-surface-container-high border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 pl-12 pr-4 py-3 text-base transition-all placeholder:text-outline-variant/60"
                />
              </div>
            </div>

            {/* Filter Status */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-surface-container-high border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-4 py-3 text-base transition-all appearance-none cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="under review">Under Review</option>
              <option value="in progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        </div>

        {/* Petitions List */}
        <div className="space-y-4">
          {filteredPetitions.length > 0 ? (
            filteredPetitions.map(petition => (
              <div
                key={petition.id}
                onClick={() => navigate(`/citizen/track/${petition.petition_id || petition.id}`)}
                className="group bg-surface-container-lowest hover:bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10 shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex gap-6">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-primary text-2xl">
                      {petition.category === 'Infrastructure' ? 'home_repair_service' : 'description'}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2 gap-4">
                      <div>
                        <h3 className="text-base font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-2">
                          {petition.title}
                        </h3>
                        <div className="flex gap-3 mt-2 flex-wrap">
                          <span className="text-[11px] font-bold uppercase tracking-widest text-on-surface-variant bg-surface-container-high px-3 py-1 rounded-full">
                            {petition.category}
                          </span>
                          <span className="text-[11px] font-bold uppercase tracking-widest text-on-surface-variant">
                            {petition.petition_id || petition.id}
                          </span>
                          <span className="text-[11px] text-on-surface-variant">
                            {new Date(petition.created_at || new Date()).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      {/* Status Badge */}
                      <div className={`flex-shrink-0 px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest whitespace-nowrap ${getStatusColor(petition.status).bg} ${getStatusColor(petition.status).text}`}>
                        {petition.status}
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-4">
                      <div className="flex justify-between items-center mb-2">
                        <p className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest">Progress</p>
                        <p className="text-[11px] font-bold text-primary">
                          {petition.status === 'resolved' ? 100 : petition.status === 'in_progress' ? 50 : 20}%
                        </p>
                      </div>
                      <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-500"
                          style={{ width: `${petition.status === 'resolved' ? 100 : petition.status === 'in_progress' ? 50 : 20}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Action Arrow */}
                  <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-surface-container group-hover:bg-primary group-hover:text-on-primary transition-all">
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16">
              <span className="material-symbols-outlined text-6xl text-primary/20 mx-auto block mb-4">description</span>
              <p className="text-on-surface-variant text-lg">No petitions found</p>
              <Link
                to="/citizen/submit"
                className="inline-block mt-6 px-8 py-3 bg-primary text-on-primary rounded-full text-sm font-bold uppercase tracking-widest shadow-lg shadow-primary/20 hover:shadow-lg hover:shadow-primary/40 active:scale-[0.98] transition-all"
              >
                Create New Petition
              </Link>
            </div>
          )}
        </div>

        {/* Stats Section */}
        {filteredPetitions.length > 0 && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-primary/5 p-6 rounded-2xl border border-primary/20">
              <p className="text-[11px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">Total Petitions</p>
              <p className="text-3xl font-black text-primary">{petitions.length}</p>
            </div>
            <div className="bg-secondary/5 p-6 rounded-2xl border border-secondary/20">
              <p className="text-[11px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">Under Review</p>
              <p className="text-3xl font-black text-secondary">{petitions.filter(p => p.status === 'under_review' || p.status === 'Under Review').length}</p>
            </div>
            <div className="bg-tertiary/5 p-6 rounded-2xl border border-tertiary/20">
              <p className="text-[11px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">Resolved</p>
              <p className="text-3xl font-black text-tertiary">{petitions.filter(p => p.status === 'resolved' || p.status === 'Resolved').length}</p>
            </div>
            <div className="bg-surface-container p-6 rounded-2xl border border-outline-variant/20">
              <p className="text-[11px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">Avg. Time to Resolve</p>
              <p className="text-3xl font-black text-on-surface">12 days</p>
            </div>
          </div>
        )}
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
        <button className="nav-item active flex flex-col items-center justify-center text-primary bg-primary/10 rounded-lg px-3 py-1 transition-all">
          <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>description</span>
          <span className="text-[11px] font-medium tracking-wide uppercase mt-1">My Petitions</span>
        </button>
        <Link to="/citizen/submit" className="nav-item flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all">
          <span className="material-symbols-outlined">add_circle</span>
          <span className="text-[11px] font-medium tracking-wide uppercase mt-1">Submit</span>
        </Link>
        <Link to="/citizen/track" className="nav-item flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all">
          <span className="material-symbols-outlined">analytics</span>
          <span className="text-[11px] font-medium tracking-wide uppercase mt-1">Track</span>
        </Link>
      </nav>
    </div>
  )
}

export default MyPetitions
