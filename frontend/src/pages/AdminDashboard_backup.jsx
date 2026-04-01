import React, { useState } from 'react'
import '../styles/admin-dashboard.css'

const AdminDashboard = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('all')

  const metrics = [
    { label: 'Total Petitions', value: '12.4k', icon: 'description', color: 'primary' },
    { label: 'Pending', value: '1.2k', icon: 'pending_actions', color: 'secondary' },
    { label: 'Resolved', value: '10.1k', icon: 'task_alt', color: 'tertiary' },
    { label: 'Urgent', value: '45', icon: 'priority_high', color: 'error' }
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
      status: 'pending'
    },
    {
      id: 'PT-2024-0511',
      title: 'School Lab Equipment Upgrade Request',
      category: 'Education',
      submittedBy: 'Sarah Smith',
      submittedAt: '2024-01-20 12:15',
      priority: 'normal',
      status: 'in-review'
    },
    {
      id: 'PT-2024-0510',
      title: 'Street Lighting Maintenance in Ward B',
      category: 'Infrastructure',
      submittedBy: 'Mike Johnson',
      submittedAt: '2024-01-20 10:45',
      priority: 'normal',
      status: 'in-review'
    },
    {
      id: 'PT-2024-0509',
      title: 'Medical Clinic Expansion Project',
      category: 'Health',
      submittedBy: 'Emma Wilson',
      submittedAt: '2024-01-19 16:20',
      priority: 'high',
      status: 'assigned'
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

  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending': return { icon: 'schedule', color: 'text-on-surface-variant' }
      case 'in-review': return { icon: 'visibility', color: 'text-primary' }
      case 'assigned': return { icon: 'person_check', color: 'text-secondary' }
      case 'resolved': return { icon: 'task_alt', color: 'text-tertiary' }
      default: return { icon: 'help', color: 'text-on-surface-variant' }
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
          <div className="flex items-center gap-2">
            <button className="p-2 text-primary hover:bg-surface-container rounded-full transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="p-2 text-primary hover:bg-surface-container rounded-full transition-colors">
              <span className="material-symbols-outlined">account_circle</span>
            </button>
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
                className={`bg-surface-container-lowest p-6 rounded-2xl shadow-sm hover:shadow-md transition-all border border-outline-variant/10`}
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
                {recentPetitions.map(petition => (
                  <tr key={petition.id} className="border-b border-outline-variant/10 hover:bg-surface-container-low transition-colors">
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
          <div className="bg-gradient-to-br from-primary to-primary-container text-on-primary p-8 rounded-3xl shadow-lg shadow-primary/20">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold mb-2">Generate Report</h3>
                <p className="text-sm opacity-90">Create comprehensive analytics report</p>
              </div>
              <button className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
                <span className="material-symbols-outlined text-2xl">trending_up</span>
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-secondary to-secondary-container text-on-secondary p-8 rounded-3xl shadow-lg shadow-secondary/20">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold mb-2">Send Notification</h3>
                <p className="text-sm opacity-90">Notify departments about updates</p>
              </div>
              <button className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
                <span className="material-symbols-outlined text-2xl">notifications_active</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Background Decorations */}
      <div className="fixed top-20 right-[-10%] w-[50%] h-[30%] bg-primary/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>
      <div className="fixed bottom-20 left-[-10%] w-[50%] h-[30%] bg-secondary/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>
    </div>
  )
}

export default AdminDashboard
