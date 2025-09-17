import React, { useState } from 'react'
import AppShell from './components/Layout/AppShell'
import LoginForm from './components/Auth/LoginForm'
import Dashboard from './components/Dashboard/Dashboard'
import Properties from './components/Properties/Properties'
import Listings from './components/Listings/Listings'
import TenantScreening from './components/TenantScreening/TenantScreening'
import { AppProvider } from './context/AppContext'

function App() {
  const [currentView, setCurrentView] = useState('login')
  const [user, setUser] = useState(null)

  const handleLogin = (userData) => {
    setUser(userData)
    setCurrentView('dashboard')
  }

  const handleLogout = () => {
    setUser(null)
    setCurrentView('login')
  }

  const renderContent = () => {
    switch (currentView) {
      case 'login':
        return <LoginForm onLogin={handleLogin} />
      case 'dashboard':
        return <Dashboard />
      case 'properties':
        return <Properties />
      case 'listings':
        return <Listings />
      case 'screening':
        return <TenantScreening />
      default:
        return <Dashboard />
    }
  }

  if (currentView === 'login') {
    return (
      <div className="min-h-screen bg-dark-bg">
        <LoginForm onLogin={handleLogin} />
      </div>
    )
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-dark-bg">
        <AppShell 
          currentView={currentView} 
          onNavigate={setCurrentView}
          onLogout={handleLogout}
          user={user}
        >
          {renderContent()}
        </AppShell>
      </div>
    </AppProvider>
  )
}

export default App