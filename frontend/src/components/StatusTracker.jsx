import React from 'react'

const StatusTracker = ({ status }) => {
  const steps = [
    { key: 'received', label: 'Received', completed: ['received', 'in_process', 'resolved'].includes(status) },
    { key: 'in_process', label: 'In Process', completed: ['in_process', 'resolved'].includes(status) },
    { key: 'resolved', label: 'Resolved', completed: status === 'resolved' },
  ]

  return (
    <div className="flex items-center justify-between mb-8">
      {steps.map((step, index) => (
        <div key={step.key} className="flex items-center flex-1">
          <div className="flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
              step.completed ? 'bg-teal-600' : 'bg-gray-300'
            }`}>
              {step.completed ? '✓' : index + 1}
            </div>
            <p className="text-xs mt-2 font-semibold">{step.label}</p>
          </div>
          {index < steps.length - 1 && (
            <div className={`flex-1 h-1 mx-2 ${step.completed ? 'bg-teal-600' : 'bg-gray-300'}`}></div>
          )}
        </div>
      ))}
    </div>
  )
}

export default StatusTracker
