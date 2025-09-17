import React, { useState } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import Chatbot from '../Chatbot/Chatbot'

const AppShell = ({ children, currentView, onNavigate, onLogout, user }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isChatbotOpen, setIsChatbotOpen] = useState(false)

  return (
    <div className="flex h-screen bg-dark-bg">
      <Sidebar 
        currentView={currentView}
        onNavigate={onNavigate}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          onMenuClick={() => setIsSidebarOpen(true)}
          onLogout={onLogout}
          user={user}
          onChatbotToggle={() => setIsChatbotOpen(!isChatbotOpen)}
        />
        
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      <Chatbot 
        isOpen={isChatbotOpen}
        onClose={() => setIsChatbotOpen(false)}
      />
    </div>
  )
}

export default AppShell