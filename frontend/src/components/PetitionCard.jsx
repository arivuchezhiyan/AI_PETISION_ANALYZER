import React from 'react'

const PetitionCard = ({ petition, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="card cursor-pointer hover:shadow-lg transition-shadow p-4"
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-lg">{petition.title}</h3>
        <span className={`text-xs font-semibold px-2 py-1 rounded ${
          petition.urgency_level === 'high' ? 'bg-red-100 text-red-800' :
          petition.urgency_level === 'medium' ? 'bg-yellow-100 text-yellow-800' :
          'bg-green-100 text-green-800'
        }`}>
          {petition.urgency_level}
        </span>
      </div>
      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{petition.description}</p>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">{petition.petition_id}</span>
        <span className="text-teal-600 font-semibold">{petition.status}</span>
      </div>
    </div>
  )
}

export default PetitionCard
