import React from 'react'

const StatusBadge = ({ status }) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'received':
        return {
          label: 'Received',
          icon: 'mail',
          className: 'bg-primary-100 text-primary-800'
        }
      case 'in_process':
      case 'in process':
        return {
          label: 'In Process',
          icon: 'schedule',
          className: 'bg-secondary-100 text-secondary-800'
        }
      case 'resolved':
        return {
          label: 'Resolved',
          icon: 'check_circle',
          className: 'bg-green-100 text-green-800'
        }
      default:
        return {
          label: status.charAt(0).toUpperCase() + status.slice(1),
          icon: 'info',
          className: 'bg-on-surface-variant/10 text-on-surface-variant'
        }
    }
  }

  const config = getStatusConfig(status)

  return (
    <span className={`badge inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${config.className}`}>
      <span className="material-symbols-outlined text-xs">{config.icon}</span>
      {config.label}
    </span>
  )
}

export default StatusBadge
