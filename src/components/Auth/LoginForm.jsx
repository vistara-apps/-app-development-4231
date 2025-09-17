import React, { useState } from 'react'
import { Building2, Sparkles, Users, Bot } from 'lucide-react'

const LoginForm = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    email: 'demo@proppal.ai',
    password: 'demo123'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Mock authentication
    onLogin({
      userId: '1',
      email: formData.email,
      subscriptionPlan: 'pro'
    })
  }

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Hero */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-900 via-purple-900 to-orange-800 p-12 flex-col justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <Building2 className="w-10 h-10 text-white" />
            <span className="text-2xl font-bold text-white">PropPal AI</span>
          </div>
          
          <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
            Welcome to the future of
            <span className="text-yellow-400"> property management</span>
          </h1>
          
          <p className="text-xl text-gray-200 mb-12 leading-relaxed">
            Automate your rental listings and tenant screening with AI. 
            Save time, reduce risk, and maximize your property income.
          </p>

          {/* Feature Cards */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
              <Sparkles className="w-8 h-8 text-yellow-400 mb-2" />
              <h3 className="text-white font-semibold mb-1">AI Listing Generator</h3>
              <p className="text-gray-300 text-sm">Create compelling property descriptions instantly</p>
            </div>
            
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
              <Users className="w-8 h-8 text-green-400 mb-2" />
              <h3 className="text-white font-semibold mb-1">Smart Screening</h3>
              <p className="text-gray-300 text-sm">AI-powered tenant risk assessment</p>
            </div>
            
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
              <Building2 className="w-8 h-8 text-blue-400 mb-2" />
              <h3 className="text-white font-semibold mb-1">Multi-Platform Sync</h3>
              <p className="text-gray-300 text-sm">Post to all major rental sites at once</p>
            </div>
            
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-4">
              <Bot className="w-8 h-8 text-purple-400 mb-2" />
              <h3 className="text-white font-semibold mb-1">24/7 AI Assistant</h3>
              <p className="text-gray-300 text-sm">Handle inquiries automatically</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-white">
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">$3.29</div>
              <div className="text-sm text-gray-300">per listing</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">94%</div>
              <div className="text-sm text-gray-300">faster screening</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">5x</div>
              <div className="text-sm text-gray-300">more platforms</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4 lg:hidden">
              <Building2 className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold text-dark-text-primary">PropPal AI</span>
            </div>
            <h2 className="text-3xl font-bold text-dark-text-primary mb-2">
              {isLogin ? 'Welcome back' : 'Get started'}
            </h2>
            <p className="text-dark-text-secondary">
              {isLogin ? 'Sign in to your account' : 'Create your account'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Email address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input bg-dark-surface text-dark-text-primary"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="input bg-dark-surface text-dark-text-primary"
                placeholder="Enter your password"
                required
              />
            </div>

            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-2">
                  Subscription Plan
                </label>
                <select className="input bg-dark-surface text-dark-text-primary">
                  <option value="basic">Basic - $29/mo</option>
                  <option value="pro">Pro - $59/mo</option>
                  <option value="premium">Premium - $99/mo</option>
                </select>
              </div>
            )}

            <button type="submit" className="btn-primary w-full">
              {isLogin ? 'Sign in' : 'Create account'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-dark-text-secondary">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="ml-2 text-primary hover:underline font-medium"
              >
                {isLogin ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>

          {isLogin && (
            <div className="mt-6 p-4 bg-primary bg-opacity-10 rounded-lg">
              <p className="text-sm text-dark-text-secondary text-center">
                <strong>Demo credentials:</strong> Use the pre-filled email and password to explore the platform
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default LoginForm