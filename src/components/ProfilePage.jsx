import React from 'react'
import './ProfilePage.css'

function ProfilePage({ user, onBack }) {
  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <h2>User Profile</h2>
        </div>
        
        <div className="profile-avatar">
          <span>{user.name.charAt(0).toUpperCase()}</span>
        </div>
        
        <div className="profile-info">
          <div className="info-group">
            <label>Full Name</label>
            <p>{user.name}</p>
          </div>
          
          <div className="info-group">
            <label>Email Address</label>
            <p>{user.email}</p>
          </div>
          
          <div className="info-group">
            <label>User ID</label>
            <p>#{user.id}</p>
          </div>
          
          <div className="info-group">
            <label>Member Since</label>
            <p>Today</p>
          </div>
        </div>
        
        <div className="profile-actions">
          <button className="action-btn edit-btn">Edit Profile</button>
          <button className="action-btn message-btn">Send Message</button>
        </div>
        
        <div className="profile-footer">
          <button className="back-button" onClick={onBack}>
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage
