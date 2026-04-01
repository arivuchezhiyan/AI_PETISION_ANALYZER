import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { departmentAPI } from '../services/api'
import StatusBadge from '../components/StatusBadge'

const DepartmentView = () => {
  const { user, logout } = useAuth()
  const [petitions, setPetitions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedPetition, setSelectedPetition] = useState(null)
  const [status, setStatus] = useState('')
  const [comment, setComment] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  useEffect(() => {
    fetchPetitions()
  }, [])

  const fetchPetitions = async () => {
    try {
      setLoading(true)
      const response = await departmentAPI.getPetitions({})
      setPetitions(response.data.petitions || [])
    } catch (err) {
      console.error(err)
      setError('Failed to load petitions')
    } finally {
      setLoading(false)
    }
  }

  const handleUpdatePetition = async () => {
    if (!status || !comment) {
      setError('Please fill in all fields')
      return
    }
    if (comment.length < 10) {
      setError('Comment must be at least 10 characters')
      return
    }

    try {
      setUpdatingId(selectedPetition.id)
      await departmentAPI.updatePetition(selectedPetition.id, status, comment)
      setSelectedPetition(null)
      setStatus('')
      setComment('')
      setError('')
      fetchPetitions()
    } catch (err) {
      console.error(err)
      setError('Failed to update petition. ' + (err.response?.data?.error || ''))
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white dark:bg-surface-container-lowest border-b border-outline-variant shadow-sm px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-white">
            <span className="material-symbols-outlined">assignment</span>
          </div>
          <div>
            <h1 className="font-headline font-bold text-xl text-primary">Officer Portal</h1>
            <p className="text-xs text-on-surface-variant">Department: {user?.department?.name || 'Assigned Division'}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right hidden md:block">
            <p className="text-sm font-bold text-on-surface">{user?.name || 'Officer'}</p>
            <p className="text-xs text-on-surface-variant">Official Duty</p>
          </div>
          <button 
            onClick={logout}
            className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-error/10 hover:text-error transition-colors"
            title="Logout"
          >
            <span className="material-symbols-outlined text-xl">logout</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-black font-headline text-on-surface tracking-tight mb-2">
            My Department Petitions
          </h2>
          <p className="text-on-surface-variant w-3/4">
            Manage and update the status of grievances assigned to your division. Ensure timely resolution for citizens.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-error/10 border border-error/20 flex items-start gap-3">
            <span className="material-symbols-outlined text-error">error</span>
            <div className="text-error font-medium">{error}</div>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin"></div>
          </div>
        ) : (
          <div className="bg-white dark:bg-surface-container-lowest rounded-2xl border border-outline-variant shadow-sm overflow-hidden">
            {petitions.length === 0 ? (
              <div className="p-12 text-center flex flex-col items-center">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                  <span className="material-symbols-outlined text-4xl">inbox</span>
                </div>
                <h3 className="text-xl font-bold font-headline mb-2">No Petitions Found</h3>
                <p className="text-on-surface-variant max-w-md">There are currently no active petitions assigned to your department.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-surface-container-lowest border-b border-outline-variant">
                    <tr>
                      <th className="p-4 font-semibold text-sm text-on-surface-variant uppercase tracking-wider">ID</th>
                      <th className="p-4 font-semibold text-sm text-on-surface-variant uppercase tracking-wider">Title</th>
                      <th className="p-4 font-semibold text-sm text-on-surface-variant uppercase tracking-wider">Citizen</th>
                      <th className="p-4 font-semibold text-sm text-on-surface-variant uppercase tracking-wider">Status</th>
                      <th className="p-4 font-semibold text-sm text-on-surface-variant uppercase tracking-wider">Urgency</th>
                      <th className="p-4 font-semibold text-sm text-on-surface-variant uppercase tracking-wider">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {petitions.map((petition) => (
                      <tr 
                        key={petition.id}
                        className={`hover:bg-surface-container-lowest/50 transition-colors ${
                          petition.urgency_level === 'high' ? 'bg-error/5' : ''
                        }`}
                      >
                        <td className="p-4">
                          <span className="font-mono text-xs font-bold text-on-surface-variant bg-surface-container px-2 py-1 rounded">
                            {petition.petition_id}
                          </span>
                        </td>
                        <td className="p-4 font-medium text-sm text-on-surface">
                          {petition.title ? (petition.title.length > 40 ? petition.title.substring(0, 40) + '...' : petition.title) : 'Untitled'}
                        </td>
                        <td className="p-4">
                          <div className="text-sm font-bold text-on-surface">{petition.citizen?.name || 'Anonymous'}</div>
                          <div className="text-xs text-on-surface-variant">{petition.citizen?.email || 'N/A'}</div>
                        </td>
                        <td className="p-4">
                          <StatusBadge status={petition.status || 'unknown'} />
                        </td>
                        <td className="p-4">
                          <span className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                            petition.urgency_level === 'high' ? 'bg-error/10 text-error' :
                            petition.urgency_level === 'medium' ? 'bg-orange-500/10 text-orange-600' :
                            'bg-green-500/10 text-green-600'
                          }`}>
                            <span className="material-symbols-outlined text-[14px]">
                              {petition.urgency_level === 'high' ? 'warning' : 'fiber_manual_record'}
                            </span>
                            {petition.urgency_level?.toUpperCase() || 'NORMAL'}
                          </span>
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => {
                              setSelectedPetition(petition)
                              setStatus(petition.status || 'received')
                              setComment('')
                              setError('')
                            }}
                            className="bg-primary text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors shadow-sm"
                          >
                            Manage
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Update Modal */}
      {selectedPetition && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-surface-container-lowest rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-lowest">
              <h2 className="text-xl font-bold font-headline">Update Petition Status</h2>
              <button 
                onClick={() => setSelectedPetition(null)}
                className="w-8 h-8 rounded-full hover:bg-surface-container flex flex-col items-center justify-center text-on-surface-variant transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant">
                <div className="mb-3">
                  <span className="text-xs font-bold text-primary tracking-wider uppercase">Reference ID</span>
                  <p className="font-mono text-sm mt-1">{selectedPetition.petition_id}</p>
                </div>
                <div className="mb-3">
                  <span className="text-xs font-bold text-primary tracking-wider uppercase">Title</span>
                  <p className="font-medium text-sm mt-1">{selectedPetition.title}</p>
                </div>
                <div>
                  <span className="text-xs font-bold text-primary tracking-wider uppercase">Citizen Contact</span>
                  <p className="font-medium text-sm mt-1">{selectedPetition.citizen?.name} &middot; {selectedPetition.citizen?.email}</p>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-on-surface">New Status</label>
                <div className="relative">
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline p-3 rounded-xl text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none"
                  >
                    <option value="received">Received</option>
                    <option value="in_process">In Process</option>
                    <option value="resolved">Resolved</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant">
                    expand_more
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-end">
                  <label className="block text-sm font-bold text-on-surface">Official Notes</label>
                  <span className={`text-xs ${comment.length < 10 ? 'text-error' : 'text-green-600'} font-medium`}>
                    {comment.length} / 10 min chars
                  </span>
                </div>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Detail the actions taken, findings, or reasons for status change. Minimum 10 characters."
                  rows="4"
                  className="w-full bg-surface-container-lowest border border-outline p-4 rounded-xl text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none font-body text-sm"
                ></textarea>
              </div>
            </div>

            <div className="p-6 border-t border-outline-variant flex gap-3 bg-surface-container-lowest">
              <button
                onClick={() => setSelectedPetition(null)}
                className="flex-1 py-3 px-4 rounded-xl font-bold text-on-surface bg-surface-container hover:bg-surface-container-high transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdatePetition}
                disabled={updatingId === selectedPetition.id || comment.length < 10}
                className="flex-1 py-3 px-4 rounded-xl font-bold text-white bg-primary hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {updatingId === selectedPetition.id ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    Updating...
                  </>
                ) : 'Save Update'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DepartmentView
