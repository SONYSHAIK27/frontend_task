import React, { useState } from 'react'
import Navigation from './components/Navigation'
import SignUpPage from './components/SignUpPage'
import UserCard from './components/UserCard'
import ProfilePage from './components/ProfilePage'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [users, setUsers] = useState([])
  const [hasRealUsers, setHasRealUsers] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)

  const handleSignUp = (userData) => {
    const newUser = {
      id: users.length + 1,
      name: userData.fullName,
      email: userData.email
    }
    setUsers([...users, newUser])
    setHasRealUsers(true)
    setCurrentPage('home')
  }

  const handleViewProfile = (user) => {
    setSelectedUser(user)
    setCurrentPage('profile')
  }

  const handleBackToHome = () => {
    setSelectedUser(null)
    setCurrentPage('home')
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'signup':
        return <SignUpPage onSignUp={handleSignUp} />
      case 'profile':
        return <ProfilePage user={selectedUser} onBack={handleBackToHome} />
      case 'about':
        return (
          <div className="page">
            <h1>About Us</h1>
            <p>This is a demo frontend project showcasing React components.</p>
          </div>
        )
      case 'contact':
        return (
          <div className="page">
            <h1>Contact Us</h1>
            <p>Get in touch with us at contact@example.com</p>
          </div>
        )
      default:
        return (
          <div className="page">
            <h1>Welcome to Our App</h1>
            <div className="user-cards">
              {hasRealUsers ? (
                // Show only real user cards
                users.map(user => (
                  <UserCard 
                    key={user.id} 
                    id={user.id}
                    name={user.name} 
                    email={user.email}
                    onViewProfile={handleViewProfile}
                  />
                ))
              ) : (
                // Show example card when no real users
                <UserCard 
                  name="John Doe" 
                  email="john@example.com"
                  id={0}
                  onViewProfile={handleViewProfile}
                />
              )}
            </div>
          </div>
        )
    }
  }

  return (
    <div className="App">
      <Navigation 
        currentPage={currentPage} 
        onPageChange={setCurrentPage}
        onSignUpClick={() => setCurrentPage('signup')}
      />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  )
}

export default App
