import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { jsPDF } from 'jspdf'
import '../styles/admin-dashboard.css'

const AdminDashboard = () => {
  const { user, logout } = useAuth()
  const [selectedDepartment, setSelectedDepartment] = useState('all')
  const [metricFilter, setMetricFilter] = useState('all')
  const [showMenu, setShowMenu] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [selectedPetition, setSelectedPetition] = useState(null)
  const [notificationModalOpen, setNotificationModalOpen] = useState(false)
  const [reportModalOpen, setReportModalOpen] = useState(false)
  const [notificationMessage, setNotificationMessage] = useState('')
  const [selectedPetitionForNotif, setSelectedPetitionForNotif] = useState(null)
  const [reportDateRange, setReportDateRange] = useState('all')

  const metrics = [
    { id: 'all', label: 'Total Petitions', value: '12.4k', icon: 'description', color: 'primary' },
    { id: 'pending', label: 'Pending', value: '1.2k', icon: 'pending_actions', color: 'secondary' },
    { id: 'resolved', label: 'Resolved', value: '10.1k', icon: 'task_alt', color: 'tertiary' },
    { id: 'urgent', label: 'Urgent', value: '45', icon: 'priority_high', color: 'error' }
  ]

  const departments = [
    { id: 'infrastructure', name: 'Infrastructure', count: 3200, efficiency: 78 },
    { id: 'health', name: 'Health', count: 2800, efficiency: 85 },
    { id: 'utilities', name: 'Utilities', count: 2900, efficiency: 72 },
    { id: 'education', name: 'Education', count: 2500, efficiency: 88 }
  ]

  const recentPetitions = [
    {
      id: 'PT-2024-0512',
      title: 'Urgent: Blocked Water Pipeline in Downtown',
      category: 'Utilities',
      submittedBy: 'John Doe',
      submittedAt: '2024-01-20 14:32',
      priority: 'urgent',
      status: 'pending',
      description: 'A major water pipeline blockage in the downtown area is causing severe water shortage. Immediate action required.',
      assignedOfficers: ['Officer Mike Chen', 'Officer Sarah Adams'],
      progress: 25,
      updates: [
        { date: '2024-01-20', message: 'Petition submitted and escalated.' },
        { date: '2024-01-21', message: 'Site inspection scheduled.' }
      ]
    },
    {
      id: 'PT-2024-0511',
      title: 'School Lab Equipment Upgrade Request',
      category: 'Education',
      submittedBy: 'Sarah Smith',
      submittedAt: '2024-01-20 12:15',
      priority: 'normal',
      status: 'in-review',
      description: 'Request for upgrading outdated laboratory equipment in Central High School to improve STEM education.',
      assignedOfficers: ['Officer James Wilson'],
      progress: 60,
      updates: [
        { date: '2024-01-20', message: 'Under review by Education Department.' },
        { date: '2024-01-19', message: 'Budget estimation in progress.' }
      ]
    },
    {
      id: 'PT-2024-0510',
      title: 'Street Lighting Maintenance in Ward B',
      category: 'Infrastructure',
      submittedBy: 'Mike Johnson',
      submittedAt: '2024-01-20 10:45',
      priority: 'normal',
      status: 'in-review',
      description: 'Multiple street lights in Ward B have been non-functional for weeks, causing safety concerns.',
      assignedOfficers: ['Officer David Lee', 'Officer Emma Taylor'],
      progress: 45,
      updates: [
        { date: '2024-01-20', message: 'Maintenance crew assigned.' },
        { date: '2024-01-18', message: 'Petition verified and logged.' }
      ]
    },
    {
      id: 'PT-2024-0509',
      title: 'Medical Clinic Expansion Project',
      category: 'Health',
      submittedBy: 'Emma Wilson',
      submittedAt: '2024-01-19 16:20',
      priority: 'high',
      status: 'assigned',
      description: 'Expansion of the community medical clinic to accommodate increased patient volume and improve healthcare access.',
      assignedOfficers: ['Officer Robert Kumar', 'Officer Lisa Wong'],
      progress: 80,
      updates: [
        { date: '2024-01-19', message: 'Assigned to Medical Services division.' },
        { date: '2024-01-18', message: 'Approved for further processing.' }
      ]
    },
    {
      id: 'PT-2024-0508',
      title: 'Pothole Repairs on Main St',
      category: 'Infrastructure',
      submittedBy: 'Alice Wong',
      submittedAt: '2024-01-15 09:30',
      priority: 'normal',
      status: 'resolved',
      description: 'The potholes on Main St have finally been filled and the road is smooth again.',
      assignedOfficers: ['Officer David Lee'],
      progress: 100,
      updates: [
        { date: '2024-01-17', message: 'Repairs completed and verified.' }
      ]
    }
  ]

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'urgent': return { bg: 'bg-error/10', text: 'text-error' }
      case 'high': return { bg: 'bg-secondary/10', text: 'text-secondary' }
      case 'normal': return { bg: 'bg-primary/10', text: 'text-primary' }
      default: return { bg: 'bg-surface-container', text: 'text-on-surface-variant' }
    }
  }

  const filteredPetitions = recentPetitions.filter(petition => {
    let deptMatch = true;
    if (selectedDepartment !== 'all') {
      deptMatch = petition.category.toLowerCase() === selectedDepartment.toLowerCase();
    }
    
    let metricMatch = true;
    if (metricFilter === 'pending') {
      metricMatch = petition.status !== 'resolved';
    } else if (metricFilter === 'resolved') {
      metricMatch = petition.status === 'resolved';
    } else if (metricFilter === 'urgent') {
      metricMatch = petition.priority === 'urgent';
    }
    
    return deptMatch && metricMatch;
  });

  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending': return { icon: 'schedule', color: 'text-on-surface-variant' }
      case 'in-review': return { icon: 'visibility', color: 'text-primary' }
      case 'assigned': return { icon: 'person_check', color: 'text-secondary' }
      case 'resolved': return { icon: 'task_alt', color: 'text-tertiary' }
      default: return { icon: 'help', color: 'text-on-surface-variant' }
    }
  }

  const handleSendNotification = () => {
    if (notificationMessage.trim()) {
      const target = selectedPetitionForNotif ? `${selectedPetitionForNotif.category} Department` : 'All Users and Departments'
      alert(`Notification successfully sent to ${target}:\n\n"${notificationMessage}"`)
      setNotificationMessage('')
      setNotificationModalOpen(false)
      setSelectedPetitionForNotif(null)
    }
  }

  const handleGenerateReport = () => {
    try {
      const doc = new jsPDF()
      
      doc.setFontSize(22)
      doc.setTextColor(40, 60, 100)
      doc.text('Civic Luminary - Administrative Report', 20, 30)
      
      doc.setFontSize(12)
      doc.setTextColor(100)
      doc.text(`Report Period: ${reportDateRange.replace(/_/g, ' ').toUpperCase()}`, 20, 45)
      doc.text(`Generated On: ${new Date().toLocaleDateString()}`, 20, 52)
      
      doc.setFontSize(16)
      doc.setTextColor(0)
      doc.text('1. System Overview Overview', 20, 70)
      doc.setFontSize(12)
      let currentY = 80
      metrics.forEach((m) => {
        doc.text(`- ${m.label}: ${m.value}`, 25, currentY)
        currentY += 8
      })
      
      doc.setFontSize(16)
      doc.text('2. Department Efficiency', 20, currentY + 15)
      doc.setFontSize(12)
      let deptY = currentY + 25
      departments.forEach((d) => {
        doc.text(`- ${d.name}: ${d.efficiency}% Resolution Efficiency (${d.count} total)`, 25, deptY)
        deptY += 8
      })

      doc.setFontSize(16)
      doc.text('3. Recent High Priority Actions', 20, deptY + 15)
      doc.setFontSize(10)
      let repY = deptY + 25
      recentPetitions.slice(0, 3).forEach((p) => {
        doc.text(`[${p.id}] ${p.title} - ${p.status.toUpperCase()}`, 25, repY)
        repY += 6
      })

      doc.setFontSize(10)
      doc.setTextColor(150)
      doc.text('** AI-Powered Petition & Grievance Analysis Model **', 20, 280)
      
      const fileName = `Petition_Analytics_${reportDateRange}.pdf`
      doc.save(fileName)
      
      alert(`Report "${fileName}" generated and downloaded successfully!`)
      setReportModalOpen(false)
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Could not download complete report. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-surface font-body text-on-surface pb-20">
      {/* Top Navigation */}
      <header className="glass-nav sticky top-0 z-50 border-b border-outline-variant/20">
        <div className="flex justify-between items-center px-4 h-16 max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-4">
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
                    onClick={() => {
                      logout()
                      setShowMenu(false)
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-surface-container text-error font-medium"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
            <h1 className="text-xl font-bold tracking-tighter text-primary">Civic Luminary</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <button 
                onClick={() => {setShowNotifications(!showNotifications); setShowProfile(false)}}
                className="p-2 text-primary hover:bg-surface-container rounded-full transition-colors"
              >
                <span className="material-symbols-outlined">notifications</span>
              </button>
              {showNotifications && (
                <div className="absolute top-12 right-0 w-80 bg-white border border-outline rounded-xl shadow-xl py-2 z-50 max-h-96 overflow-y-auto">
                  <div className="px-4 py-2 border-b border-outline-variant/20">
                    <h3 className="font-bold text-on-surface">Notifications</h3>
                  </div>
                  <div className="p-4 text-center text-on-surface-variant text-sm">
                    No new notifications
                  </div>
                </div>
              )}
            </div>
            
            <div className="relative">
              <button 
                onClick={() => {setShowProfile(!showProfile); setShowNotifications(false)}}
                className="p-2 text-primary hover:bg-surface-container rounded-full transition-colors"
              >
                <span className="material-symbols-outlined">account_circle</span>
              </button>
              {showProfile && (
                <div className="absolute top-12 right-0 w-64 bg-white border border-outline rounded-xl shadow-xl py-2 z-50">
                  <div className="px-4 py-3 border-b border-outline-variant/20 mb-2">
                    <p className="font-bold text-on-surface">{user?.name || 'Administrator'}</p>
                    <p className="text-xs text-on-surface-variant break-all">{user?.email || 'admin@grievance.com'}</p>
                    <p className="text-[10px] uppercase tracking-widest mt-2 inline-block bg-primary/10 text-primary px-2 py-0.5 rounded font-bold">{user?.role || 'Admin'}</p>
                  </div>
                  <button 
                    onClick={() => {
                      logout()
                      setShowProfile(false)
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-surface-container text-error font-medium flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-sm">logout</span>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-6 px-4 max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-black tracking-tight text-on-surface mb-2">Dashboard</h2>
          <p className="text-on-surface-variant font-medium">
            Overview of all petitions and departmental performance
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {metrics.map((metric, idx) => {
            let bgColor = ''
            let textColor = ''
            if (metric.color === 'primary') {
              bgColor = 'bg-primary/10'
              textColor = 'text-primary'
            } else if (metric.color === 'secondary') {
              bgColor = 'bg-secondary/10'
              textColor = 'text-secondary'
            } else if (metric.color === 'tertiary') {
              bgColor = 'bg-tertiary/10'
              textColor = 'text-tertiary'
            } else {
              bgColor = 'bg-error/10'
              textColor = 'text-error'
            }

            return (
              <div
                key={idx}
                onClick={() => setMetricFilter(metric.id)}
                className={`bg-surface-container-lowest p-6 rounded-2xl shadow-sm hover:shadow-md transition-all border cursor-pointer select-none ${
                  metricFilter === metric.id 
                    ? `border-${metric.color} ring-2 ring-${metric.color}/50` 
                    : 'border-outline-variant/10'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bgColor} ${textColor}`}>
                    <span className="material-symbols-outlined">{metric.icon}</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">This Month</span>
                </div>
                <p className={`text-2xl font-black ${textColor} mb-2`}>
                  {metric.value}
                </p>
                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">{metric.label}</p>
              </div>
            )
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Petition Distribution */}
          <div className="lg:col-span-2 bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-outline-variant/10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-on-surface">Petition Distribution by Department</h3>
                <p className="text-sm text-on-surface-variant mt-1">Weekly distribution across departments</p>
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">This Week</span>
            </div>

            <div className="space-y-4">
              {departments.map(dept => (
                <div key={dept.id}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold text-on-surface">{dept.name}</span>
                    <span className="text-xs font-bold text-primary">{dept.count} petitions</span>
                  </div>
                  <div className="h-2 bg-surface-container-high rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full"
                      style={{ width: `${(dept.count / 3200) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Efficiency Index */}
          <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-outline-variant/10">
            <h3 className="text-lg font-bold text-on-surface mb-6">Efficiency Index</h3>
            <div className="space-y-6">
              {departments.map(dept => (
                <div key={dept.id} className="text-center">
                  <div className="relative w-16 h-16 mx-auto mb-3">
                    <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 64 64">
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        className="text-surface-container-high"
                      />
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeDasharray={`${(dept.efficiency / 100) * 176} 176`}
                        className="text-primary transition-all"
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-primary">
                      {dept.efficiency}%
                    </span>
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">{dept.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Petitions */}
        <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-outline-variant/10 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-on-surface">Recent Petitions Requiring Action</h3>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="bg-surface-container-high border border-outline-variant/20 rounded-lg text-xs font-bold px-3 py-2 text-on-surface cursor-pointer"
            >
              <option value="all">All Departments</option>
              {departments.map(dept => (
                <option key={dept.id} value={dept.id}>{dept.name}</option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-outline-variant/20">
                  <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-widest text-on-surface-variant">ID</th>
                  <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-widest text-on-surface-variant">Title</th>
                  <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-widest text-on-surface-variant">Category</th>
                  <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-widest text-on-surface-variant">Submitted By</th>
                  <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-widest text-on-surface-variant">Priority</th>
                  <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-widest text-on-surface-variant">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-widest text-on-surface-variant">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredPetitions.map(petition => (
                  <tr 
                    key={petition.id}
                    onClick={() => setSelectedPetition(petition)}
                    className="border-b border-outline-variant/10 hover:bg-surface-container-low transition-colors cursor-pointer"
                  >
                    <td className="py-4 px-4 text-xs font-bold text-primary">{petition.id}</td>
                    <td className="py-4 px-4 text-sm font-semibold text-on-surface max-w-xs truncate">{petition.title}</td>
                    <td className="py-4 px-4 text-xs text-on-surface-variant font-medium">{petition.category}</td>
                    <td className="py-4 px-4 text-xs text-on-surface-variant">{petition.submittedBy}</td>
                    <td className="py-4 px-4">
                      <span className={`inline-block text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${getPriorityColor(petition.priority).bg} ${getPriorityColor(petition.priority).text}`}>
                        {petition.priority}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <span className={`material-symbols-outlined text-lg ${getStatusIcon(petition.status).color}`}>
                          {getStatusIcon(petition.status).icon}
                        </span>
                        <span className="text-xs text-on-surface-variant capitalize font-medium">{petition.status.replace('-', ' ')}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <button className="text-primary hover:bg-primary/10 p-2 rounded-full transition-colors">
                        <span className="material-symbols-outlined text-lg">assignment</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            onClick={() => setReportModalOpen(true)}
            className="bg-gradient-to-br from-primary to-primary-container text-on-primary p-8 rounded-3xl shadow-lg shadow-primary/20 hover:shadow-xl transition-shadow text-left"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold mb-2">Generate Report</h3>
                <p className="text-sm opacity-90">Create comprehensive analytics report</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">trending_up</span>
              </div>
            </div>
          </button>

          <button
            onClick={() => setNotificationModalOpen(true)}
            className="bg-gradient-to-br from-secondary to-secondary-container text-on-secondary p-8 rounded-3xl shadow-lg shadow-secondary/20 hover:shadow-xl transition-shadow text-left"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold mb-2">Send Notification</h3>
                <p className="text-sm opacity-90">Notify departments about updates</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">notifications_active</span>
              </div>
            </div>
          </button>
        </div>
      </main>

      {/* Petition Details Modal */}
      {selectedPetition && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-outline-variant/20">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white dark:bg-surface-container-lowest border-b border-outline-variant/20 p-6 flex items-start justify-between z-10">
              <div>
                <h2 className="text-2xl font-bold text-on-surface mb-2">{selectedPetition.title}</h2>
                <p className="text-sm text-on-surface-variant">{selectedPetition.id}</p>
              </div>
              <button
                onClick={() => setSelectedPetition(null)}
                className="text-on-surface-variant hover:text-on-surface p-2 hover:bg-surface-container rounded-full transition-colors"
              >
                <span className="material-symbols-outlined text-2xl">close</span>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Key Details */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-container p-4 rounded-2xl">
                  <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Category</p>
                  <p className="text-lg font-semibold text-on-surface">{selectedPetition.category}</p>
                </div>
                <div className="bg-surface-container p-4 rounded-2xl">
                  <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Status</p>
                  <div className="flex items-center gap-2">
                    <span className={`material-symbols-outlined ${getStatusIcon(selectedPetition.status).color}`}>
                      {getStatusIcon(selectedPetition.status).icon}
                    </span>
                    <p className="text-lg font-semibold text-on-surface capitalize">{selectedPetition.status.replace('-', ' ')}</p>
                  </div>
                </div>
                <div className="bg-surface-container p-4 rounded-2xl">
                  <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Priority</p>
                  <p className={`text-lg font-semibold ${getPriorityColor(selectedPetition.priority).text}`}>
                    {selectedPetition.priority.charAt(0).toUpperCase() + selectedPetition.priority.slice(1)}
                  </p>
                </div>
                <div className="bg-surface-container p-4 rounded-2xl">
                  <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Submitted At</p>
                  <p className="text-lg font-semibold text-on-surface">{selectedPetition.submittedAt}</p>
                </div>
              </div>

              {/* Submitter Info */}
              <div className="bg-surface-container p-4 rounded-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-3">Submitted By</p>
                <p className="text-lg font-semibold text-on-surface">{selectedPetition.submittedBy}</p>
              </div>

              {/* Description */}
              <div className="bg-surface-container p-4 rounded-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-3">Description</p>
                <p className="text-on-surface-variant leading-relaxed">{selectedPetition.description}</p>
              </div>

              {/* Progress Bar */}
              <div className="bg-surface-container p-4 rounded-2xl">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Progress</p>
                  <span className="text-sm font-bold text-primary">{selectedPetition.progress}%</span>
                </div>
                <div className="h-3 bg-surface-container-high rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full transition-all"
                    style={{ width: `${selectedPetition.progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Assigned Officers */}
              <div className="bg-surface-container p-4 rounded-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-3">Assigned Officers</p>
                <div className="space-y-2">
                  {selectedPetition.assignedOfficers.map((officer, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-on-surface">
                      <span className="material-symbols-outlined text-sm text-primary">person</span>
                      <span>{officer}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Updates/Timeline */}
              <div className="bg-surface-container p-4 rounded-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4">Updates</p>
                <div className="space-y-3">
                  {selectedPetition.updates.map((update, idx) => (
                    <div key={idx} className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-xs text-primary">check_circle</span>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-on-surface-variant mb-1">{update.date}</p>
                        <p className="text-sm text-on-surface">{update.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="border-t border-outline-variant/20 p-6 flex gap-3">
              <button
                onClick={() => {
                  setSelectedPetitionForNotif(selectedPetition)
                  setSelectedPetition(null)
                  setNotificationModalOpen(true)
                }}
                className="flex-1 bg-secondary text-on-secondary py-3 rounded-2xl font-bold hover:shadow-lg transition-shadow"
              >
                Send Notification
              </button>
              <button
                onClick={() => setSelectedPetition(null)}
                className="flex-1 bg-surface-container text-on-surface py-3 rounded-2xl font-bold hover:shadow-lg transition-shadow"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Send Notification Modal */}
      {notificationModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest rounded-3xl shadow-2xl max-w-md w-full border border-outline-variant/20">
            {/* Modal Header */}
            <div className="bg-secondary/10 border-b border-outline-variant/20 p-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-on-surface">Send Notification</h2>
              <button
                onClick={() => {
                  setNotificationModalOpen(false)
                  setNotificationMessage('')
                  setSelectedPetitionForNotif(null)
                }}
                className="text-on-surface-variant hover:text-on-surface p-2 hover:bg-surface-container rounded-full transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4">
              {selectedPetitionForNotif && (
                <div className="bg-surface-container p-4 rounded-2xl">
                  <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Petition</p>
                  <p className="text-sm font-semibold text-on-surface">{selectedPetitionForNotif.title}</p>
                  <p className="text-xs text-on-surface-variant mt-1">To: {selectedPetitionForNotif.category} Department</p>
                </div>
              )}

              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant block mb-2">
                  Message
                </label>
                <textarea
                  value={notificationMessage}
                  onChange={(e) => setNotificationMessage(e.target.value)}
                  placeholder="Enter notification message..."
                  className="w-full p-3 rounded-2xl border border-outline-variant/20 bg-surface-container text-on-surface placeholder-on-surface-variant focus:outline-none focus:ring-2 focus:ring-secondary resize-none"
                  rows="5"
                />
              </div>
            </div>

            {/* Modal Actions */}
            <div className="border-t border-outline-variant/20 p-6 flex gap-3">
              <button
                onClick={handleSendNotification}
                className="flex-1 bg-secondary text-on-secondary py-3 rounded-2xl font-bold hover:shadow-lg transition-shadow"
                disabled={!notificationMessage.trim()}
              >
                Send
              </button>
              <button
                onClick={() => {
                  setNotificationModalOpen(false)
                  setNotificationMessage('')
                  setSelectedPetitionForNotif(null)
                }}
                className="flex-1 bg-surface-container text-on-surface py-3 rounded-2xl font-bold hover:shadow-lg transition-shadow"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Generate Report Modal */}
      {reportModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest rounded-3xl shadow-2xl max-w-md w-full border border-outline-variant/20">
            {/* Modal Header */}
            <div className="bg-primary/10 border-b border-outline-variant/20 p-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-on-surface">Generate Report</h2>
              <button
                onClick={() => setReportModalOpen(false)}
                className="text-on-surface-variant hover:text-on-surface p-2 hover:bg-surface-container rounded-full transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant block mb-2">
                  Report Type
                </label>
                <select className="w-full p-3 rounded-2xl border border-outline-variant/20 bg-surface-container text-on-surface focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Petition Analytics</option>
                  <option>Department Performance</option>
                  <option>Citizen Feedback</option>
                  <option>Complete Summary</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant block mb-2">
                  Date Range
                </label>
                <select 
                  value={reportDateRange}
                  onChange={(e) => setReportDateRange(e.target.value)}
                  className="w-full p-3 rounded-2xl border border-outline-variant/20 bg-surface-container text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="all">All Time</option>
                  <option value="this_month">This Month</option>
                  <option value="last_3_months">Last 3 Months</option>
                  <option value="last_6_months">Last 6 Months</option>
                  <option value="this_year">This Year</option>
                </select>
              </div>

              <div className="bg-surface-container p-4 rounded-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Format</p>
                <div className="flex gap-2">
                  <button className="flex-1 px-3 py-2 rounded-lg bg-primary text-on-primary text-sm font-bold">PDF</button>
                  <button className="flex-1 px-3 py-2 rounded-lg bg-surface-container-high text-on-surface text-sm font-bold hover:bg-surface-container transition-colors">CSV</button>
                  <button className="flex-1 px-3 py-2 rounded-lg bg-surface-container-high text-on-surface text-sm font-bold hover:bg-surface-container transition-colors">Excel</button>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="border-t border-outline-variant/20 p-6 flex gap-3">
              <button
                onClick={handleGenerateReport}
                className="flex-1 bg-primary text-on-primary py-3 rounded-2xl font-bold hover:shadow-lg transition-shadow"
              >
                Generate
              </button>
              <button
                onClick={() => setReportModalOpen(false)}
                className="flex-1 bg-surface-container text-on-surface py-3 rounded-2xl font-bold hover:shadow-lg transition-shadow"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Background Decorations */}
      <div className="fixed top-20 right-[-10%] w-[50%] h-[30%] bg-primary/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>
      <div className="fixed bottom-20 left-[-10%] w-[50%] h-[30%] bg-secondary/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>
    </div>
  )
}

export default AdminDashboard