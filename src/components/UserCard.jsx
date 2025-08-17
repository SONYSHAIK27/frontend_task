import React from 'react'
import './UserCard.css'

function UserCard({ name, email, id, onViewProfile }) {
  const handleViewProfile = () => {
    if (onViewProfile) {
      onViewProfile({ id, name, email })
    }
  }

  return (
    <div className="user-card">
      <div className="user-avatar">
        <span>{name.charAt(0).toUpperCase()}</span>
      </div>
      <div className="user-info">
        <h3 className="user-name">{name}</h3>
        <p className="user-email">{email}</p>
      </div>
      <div className="user-actions">
        <button className="action-btn view-btn" onClick={handleViewProfile}>
          View Profile
        </button>
        <button className="action-btn message-btn">Message</button>
      </div>
    </div>
  )
}

export default UserCard
