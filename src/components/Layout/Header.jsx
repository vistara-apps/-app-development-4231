import React from 'react'
import { Menu, Bell, User, LogOut, MessageCircle } from 'lucide-react'

const Header = ({ onMenuClick, onLogout, user, onChatbotToggle }) => {
  return (
    <header className="bg-dark-surface border-b border-dark-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden text-dark-text-secondary hover:text-dark-text-primary"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div>
            <h1 className="text-xl font-semibold text-dark-text-primary">
              Property Management
            </h1>
            <p className="text-sm text-dark-text-secondary">
              Welcome back, {user?.email}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={onChatbotToggle}
            className="p-2 text-dark-text-secondary hover:text-dark-text-primary hover:bg-dark-border hover:bg-opacity-50 rounded-lg transition-colors"
            title="AI Assistant"
          >
            <MessageCircle className="w-5 h-5" />
          </button>
          
          <button className="p-2 text-dark-text-secondary hover:text-dark-text-primary hover:bg-dark-border hover:bg-opacity-50 rounded-lg transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm text-dark-text-primary hidden sm:block">
              Pro Plan
            </span>
          </div>
          
          <button
            onClick={onLogout}
            className="p-2 text-dark-text-secondary hover:text-red-400 hover:bg-red-400 hover:bg-opacity-10 rounded-lg transition-colors"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header