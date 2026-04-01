import React, { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { petitionAPI } from '../services/api'
import '../styles/track-petition.css'

const TrackPetition = () => {
  const { id } = useParams()
  const [searchId, setSearchId] = useState(id || '')
  const [selectedPetition, setSelectedPetition] = useState(null)

  useEffect(() => {
    if (id) {
      handleSearch(id)
    }
  }, [id])

  const handleSearch = async (queryId = searchId) => {
    // If called with an event from button click, it may pass an event object.
    const actualQueryId = typeof queryId === 'string' ? queryId : searchId;
    if (!actualQueryId) return;

    try {
      const response = await petitionAPI.track(actualQueryId)
      let found = response.data.petition || response.data
      
      // mapping backend details to UI fields
      found.progress = found.status === 'resolved' ? 100 : found.status === 'in_progress' ? 50 : 25
      found.submittedDate = found.created_at || new Date().toISOString()
      found.timeline = [
        { step: 'Submitted', date: found.submittedDate, completed: true, description: 'Your petition was successfully registered' },
        { step: 'Assigned', date: '', completed: !!found.department_id, description: 'Department started reviewing your petition' },
        { step: 'In Progress', date: '', completed: found.status === 'in_progress' || found.status === 'resolved', description: 'Action has been initiated' },
        { step: 'Resolved', date: '', completed: found.status === 'resolved', description: 'Action completed' }
      ]
      found.departmentComment = found.comment || 'No comments from department yet.'
      found.attachments = [] // can augment later if backend provides it
      
      setSelectedPetition(found)
    } catch(err) {
      console.error(err)
      setSelectedPetition({ error: 'Petition not found' })
    }
  }

  const getStatusColor = (status) => {
    if(!status) return { bg: 'bg-surface-container', text: 'text-on-surface-variant', icon: 'help' }
    switch(status.toLowerCase()) {
      case 'in_progress': 
      case 'in progress': return { bg: 'bg-primary/10', text: 'text-primary', icon: 'hourglass_bottom' }
      case 'under review':
      case 'under_review':
      case 'pending': return { bg: 'bg-secondary/10', text: 'text-secondary', icon: 'visibility' }
      case 'resolved': return { bg: 'bg-tertiary/10', text: 'text-tertiary', icon: 'task_alt' }
      default: return { bg: 'bg-surface-container', text: 'text-on-surface-variant', icon: 'help' }
    }
  }

  return (
    <div className="min-h-screen bg-surface font-body text-on-surface pb-20">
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
          <h2 className="text-3xl font-black tracking-tight text-on-surface mb-2">Track Petition</h2>
          <p className="text-on-surface-variant font-medium">
            Monitor the progress of your petition in real-time
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm mb-10">
          <div className="relative">
            <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-3">
              Enter Petition ID
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <span className="material-symbols-outlined absolute left-4 top-1/2 transform -translate-y-1/2 text-on-surface-variant">
                  search
                </span>
                <input
                  type="text"
                  placeholder="e.g., PT-2024-001"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="w-full bg-surface-container-high border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 pl-12 pr-4 py-3 text-base transition-all placeholder:text-outline-variant/60"
                />
              </div>
              <button
                onClick={handleSearch}
                className="px-8 py-3 bg-primary text-on-primary rounded-full text-sm font-bold uppercase tracking-widest shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-[0.98] transition-all"
              >
                Search
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        {selectedPetition ? (
          selectedPetition.error ? (
            <div className="text-center py-16 bg-surface-container-lowest rounded-3xl border border-outline-variant/20 shadow-sm">
              <span className="material-symbols-outlined text-6xl text-error/20 mx-auto block mb-4">error</span>
              <p className="text-on-surface-variant text-lg">{selectedPetition.error}</p>
            </div>
          ) : (
          <div className="space-y-8">
            {/* Petition Header */}
            <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-outline-variant/10">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-on-surface mb-2">{selectedPetition.title}</h3>
                  <div className="flex gap-3 flex-wrap">
                    <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant bg-surface-container-high px-3 py-1 rounded-full">
                      {selectedPetition.category}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                        {selectedPetition.petition_id || selectedPetition.id}
                    </span>
                    <span className="text-xs text-on-surface-variant">
                      Submitted: {new Date(selectedPetition.submittedDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold uppercase text-xs tracking-widest ${getStatusColor(selectedPetition.status).bg} ${getStatusColor(selectedPetition.status).text}`}>
                  <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>
                    {getStatusColor(selectedPetition.status).icon}
                  </span>
                  {selectedPetition.status}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Overall Progress</p>
                  <p className="text-sm font-bold text-primary">{selectedPetition.progress}%</p>
                </div>
                <div className="w-full h-3 bg-surface-container-high rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full transition-all duration-500"
                    style={{ width: `${selectedPetition.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-outline-variant/10">
              <h3 className="text-lg font-bold text-on-surface mb-8">Timeline</h3>
              <div className="space-y-6">
                {selectedPetition.timeline.map((item, idx) => (
                  <div key={idx} className="relative">
                    <div className="flex gap-6">
                      {/* Timeline Dot and Line */}
                      <div className="flex flex-col items-center gap-2">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all ${
                          item.completed ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface-variant'
                        }`}>
                          <span className="material-symbols-outlined text-lg">
                            {item.completed ? 'check_circle' : 'schedule'}
                          </span>
                        </div>
                        {idx < selectedPetition.timeline.length - 1 && (
                          <div className={`w-1 h-12 rounded-full transition-all ${
                            item.completed ? 'bg-primary' : 'bg-surface-container-high'
                          }`}></div>
                        )}
                      </div>

                      {/* Timeline Content */}
                      <div className="flex-1 pt-2">
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="text-sm font-bold text-on-surface">{item.step}</h4>
                          <span className="text-xs text-on-surface-variant font-medium">{new Date(item.date).toLocaleDateString()}</span>
                        </div>
                        <p className="text-sm text-on-surface-variant">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Department Comment */}
            <div className="bg-primary/5 border border-primary/20 p-8 rounded-3xl">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined">comment</span>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Department Update</p>
                  <p className="text-base text-on-surface leading-relaxed">{selectedPetition.departmentComment}</p>
                </div>
              </div>
            </div>

            {/* Attachments */}
            {selectedPetition.attachments.length > 0 && (
              <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-outline-variant/10">
                <h3 className="text-lg font-bold text-on-surface mb-6">Attachments</h3>
                <div className="space-y-3">
                  {selectedPetition.attachments.map((file, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-surface-container-high hover:bg-surface-container-lowest rounded-xl transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                          <span className="material-symbols-outlined">{file.icon}</span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-on-surface">{file.name}</p>
                          <p className="text-xs text-on-surface-variant">{file.size}</p>
                        </div>
                      </div>
                      <button className="p-2 text-primary hover:bg-primary/10 rounded-full transition-colors">
                        <span className="material-symbols-outlined">download</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button 
                onClick={() => {
                  const id = selectedPetition.petition_id || selectedPetition.id;
                  const url = encodeURIComponent(window.location.origin + '/citizen/track/' + id);
                  const subject = encodeURIComponent('Track Petition ' + id);
                  window.location.href = 'mailto:?subject=' + subject + '&body=Track my civic petition here: ' + url;
                }}
                className="py-4 px-6 bg-surface-container-lowest hover:bg-surface-container-low border border-outline-variant/20 rounded-full text-sm font-bold uppercase tracking-widest text-on-surface transition-all"
              >
                Share via Email
              </button>
              <button 
                onClick={async () => {
                  const pId = selectedPetition.petition_id || selectedPetition.id;
                  const comment = window.prompt('Enter your comment/feedback:');
                  if (comment) {
                    try {
                      await petitionAPI.addFeedback(pId, comment);
                      window.alert('Comment submitted successfully!');
                      // Optionally reload or visually add the comment. A simple reload works:
                      window.location.reload();
                    } catch (err) {
                      console.error(err);
                      const msg = err.response?.data?.error || 'Failed to submit comment. Please try again.';
                      window.alert(msg);
                    }
                  }
                }}
                className="py-4 px-6 bg-primary text-on-primary rounded-full text-sm font-bold uppercase tracking-widest shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-[0.98] transition-all"
              >
                Add Comment
              </button>
            </div>
          </div>
          )
        ) : (
          // Empty State
          <div className="text-center py-16">
            <span className="material-symbols-outlined text-6xl text-primary/20 mx-auto block mb-4">search</span>
            <p className="text-on-surface-variant text-lg">
              {searchId ? 'No petition found with that ID' : 'Enter a petition ID to track its progress'}
            </p>
            <div className="mt-8 text-sm text-on-surface-variant max-w-md mx-auto">
              {/* Ready to track petitions */}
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
        <Link to="/citizen/petitions" className="nav-item flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all">
          <span className="material-symbols-outlined">description</span>
          <span className="text-[11px] font-medium tracking-wide uppercase mt-1">My Petitions</span>
        </Link>
        <Link to="/citizen/submit" className="nav-item flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-all">
          <span className="material-symbols-outlined">add_circle</span>
          <span className="text-[11px] font-medium tracking-wide uppercase mt-1">Submit</span>
        </Link>
        <button className="nav-item active flex flex-col items-center justify-center text-primary bg-primary/10 rounded-lg px-3 py-1 transition-all">
          <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>analytics</span>
          <span className="text-[11px] font-medium tracking-wide uppercase mt-1">Track</span>
        </button>
      </nav>
    </div>
  )
}

export default TrackPetition
