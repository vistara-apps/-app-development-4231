import React from 'react'
import { Building2, FileText, Users, TrendingUp, DollarSign, Calendar } from 'lucide-react'
import { useApp } from '../../context/AppContext'

const Dashboard = () => {
  const { properties, listings, applications } = useApp()

  const stats = [
    {
      label: 'Total Properties',
      value: properties.length,
      icon: Building2,
      color: 'text-blue-400',
      bgColor: 'bg-blue-400 bg-opacity-10'
    },
    {
      label: 'Active Listings',
      value: listings.filter(l => l.status === 'active').length,
      icon: FileText,
      color: 'text-green-400',
      bgColor: 'bg-green-400 bg-opacity-10'
    },
    {
      label: 'Pending Applications',
      value: applications.length,
      icon: Users,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-400 bg-opacity-10'
    },
    {
      label: 'Monthly Revenue',
      value: '$12,450',
      icon: DollarSign,
      color: 'text-purple-400',
      bgColor: 'bg-purple-400 bg-opacity-10'
    }
  ]

  const recentActivity = [
    {
      type: 'listing',
      message: 'New listing generated for 123 Main St',
      time: '2 hours ago',
      icon: FileText
    },
    {
      type: 'application',
      message: 'Tenant application received from John Doe',
      time: '4 hours ago',
      icon: Users
    },
    {
      type: 'screening',
      message: 'AI screening completed - Risk Score: 85/100',
      time: '6 hours ago',
      icon: TrendingUp
    }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-dark-text-primary mb-2">Dashboard</h1>
        <p className="text-dark-text-secondary">Overview of your property portfolio</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card hover:shadow-modal transition-shadow duration-300">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-dark-text-primary">{stat.value}</p>
                  <p className="text-sm text-dark-text-secondary">{stat.label}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="card">
          <h3 className="text-xl font-semibold text-dark-text-primary mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => {
              const Icon = activity.icon
              return (
                <div key={index} className="flex items-start gap-3 p-3 hover:bg-dark-bg hover:bg-opacity-50 rounded-lg transition-colors">
                  <div className="p-2 bg-primary bg-opacity-10 rounded-lg">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-dark-text-primary text-sm">{activity.message}</p>
                    <p className="text-dark-text-secondary text-xs mt-1">{activity.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h3 className="text-xl font-semibold text-dark-text-primary mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="p-4 border border-dark-border rounded-lg hover:bg-dark-bg hover:bg-opacity-50 transition-colors text-left">
              <Building2 className="w-6 h-6 text-primary mb-2" />
              <p className="text-sm font-medium text-dark-text-primary">Add Property</p>
              <p className="text-xs text-dark-text-secondary">Register new property</p>
            </button>
            
            <button className="p-4 border border-dark-border rounded-lg hover:bg-dark-bg hover:bg-opacity-50 transition-colors text-left">
              <FileText className="w-6 h-6 text-green-400 mb-2" />
              <p className="text-sm font-medium text-dark-text-primary">Create Listing</p>
              <p className="text-xs text-dark-text-secondary">AI-generated listing</p>
            </button>
            
            <button className="p-4 border border-dark-border rounded-lg hover:bg-dark-bg hover:bg-opacity-50 transition-colors text-left">
              <Users className="w-6 h-6 text-yellow-400 mb-2" />
              <p className="text-sm font-medium text-dark-text-primary">Screen Tenant</p>
              <p className="text-xs text-dark-text-secondary">AI risk assessment</p>
            </button>
            
            <button className="p-4 border border-dark-border rounded-lg hover:bg-dark-bg hover:bg-opacity-50 transition-colors text-left">
              <TrendingUp className="w-6 h-6 text-purple-400 mb-2" />
              <p className="text-sm font-medium text-dark-text-primary">View Reports</p>
              <p className="text-xs text-dark-text-secondary">Analytics & insights</p>
            </button>
          </div>
        </div>
      </div>

      {/* Performance Chart Placeholder */}
      <div className="card">
        <h3 className="text-xl font-semibold text-dark-text-primary mb-4">Portfolio Performance</h3>
        <div className="h-64 bg-dark-bg bg-opacity-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <TrendingUp className="w-12 h-12 text-primary mx-auto mb-2" />
            <p className="text-dark-text-secondary">Chart visualization coming soon</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard