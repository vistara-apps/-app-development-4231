import React, { useState } from 'react'
import { X, Loader2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'

const ApplicationForm = ({ onClose }) => {
  const { listings, addApplication } = useApp()
  const [isProcessing, setIsProcessing] = useState(false)
  const [formData, setFormData] = useState({
    listingId: '',
    applicantName: '',
    applicantEmail: '',
    applicantPhone: '',
    creditScore: '',
    monthlyIncome: '',
    employmentStatus: '',
    previousRental: '',
    pets: false,
    smoking: false
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const calculateAIScore = (data) => {
    let score = 50 // Base score
    
    // Credit score impact (30% weight)
    const creditScore = parseInt(data.creditScore)
    if (creditScore >= 750) score += 25
    else if (creditScore >= 700) score += 20
    else if (creditScore >= 650) score += 15
    else if (creditScore >= 600) score += 10
    else if (creditScore >= 550) score += 5
    else score -= 10
    
    // Income impact (25% weight)
    const income = parseInt(data.monthlyIncome)
    if (income >= 8000) score += 20
    else if (income >= 6000) score += 15
    else if (income >= 4000) score += 10
    else if (income >= 3000) score += 5
    else score -= 5
    
    // Employment status (20% weight)
    if (data.employmentStatus === 'full-time') score += 15
    else if (data.employmentStatus === 'part-time') score += 10
    else if (data.employmentStatus === 'self-employed') score += 8
    else if (data.employmentStatus === 'contract') score += 5
    else score -= 10
    
    // Previous rental history (15% weight)
    if (data.previousRental === 'excellent') score += 12
    else if (data.previousRental === 'good') score += 8
    else if (data.previousRental === 'fair') score += 4
    else if (data.previousRental === 'poor') score -= 8
    
    // Pet/smoking penalties (10% weight)
    if (data.pets) score -= 3
    if (data.smoking) score -= 5
    
    return Math.max(0, Math.min(100, score))
  }

  const generateNotes = (data, score) => {
    const notes = []
    
    if (score >= 80) {
      notes.push("Excellent candidate with strong financial profile")
    } else if (score >= 60) {
      notes.push("Good candidate with acceptable risk level")
    } else {
      notes.push("Higher risk candidate requiring additional verification")
    }
    
    const creditScore = parseInt(data.creditScore)
    if (creditScore >= 750) {
      notes.push("Exceptional credit score indicates financial responsibility")
    } else if (creditScore < 600) {
      notes.push("Credit score below recommended threshold")
    }
    
    const income = parseInt(data.monthlyIncome)
    if (income >= 6000) {
      notes.push("Strong income capacity for rent payments")
    } else if (income < 3000) {
      notes.push("Income may be insufficient for property rent")
    }
    
    return notes.join(". ")
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsProcessing(true)
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const aiScore = calculateAIScore(formData)
    const notes = generateNotes(formData, aiScore)
    
    addApplication({
      ...formData,
      creditScore: parseInt(formData.creditScore),
      AI_RiskScore: aiScore,
      backgroundCheck: 'pending',
      notes
    })
    
    setIsProcessing(false)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-dark-surface rounded-lg shadow-modal w-full max-w-2xl max-h-screen overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-dark-border">
          <h2 className="text-xl font-semibold text-dark-text-primary">
            New Tenant Application
          </h2>
          <button
            onClick={onClose}
            className="text-dark-text-secondary hover:text-dark-text-primary"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-dark-text-primary mb-2">
              Property Listing *
            </label>
            <select
              name="listingId"
              value={formData.listingId}
              onChange={handleChange}
              className="input bg-dark-bg text-dark-text-primary"
              required
            >
              <option value="">Select a listing...</option>
              {listings.map(listing => (
                <option key={listing.listingId} value={listing.listingId}>
                  {listing.title}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="applicantName"
                value={formData.applicantName}
                onChange={handleChange}
                className="input bg-dark-bg text-dark-text-primary"
                placeholder="John Doe"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="applicantEmail"
                value={formData.applicantEmail}
                onChange={handleChange}
                className="input bg-dark-bg text-dark-text-primary"
                placeholder="john@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="applicantPhone"
                value={formData.applicantPhone}
                onChange={handleChange}
                className="input bg-dark-bg text-dark-text-primary"
                placeholder="555-0123"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Credit Score *
              </label>
              <input
                type="number"
                name="creditScore"
                value={formData.creditScore}
                onChange={handleChange}
                className="input bg-dark-bg text-dark-text-primary"
                placeholder="750"
                min="300"
                max="850"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Monthly Income *
              </label>
              <input
                type="number"
                name="monthlyIncome"
                value={formData.monthlyIncome}
                onChange={handleChange}
                className="input bg-dark-bg text-dark-text-primary"
                placeholder="5000"
                min="0"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Employment Status *
              </label>
              <select
                name="employmentStatus"
                value={formData.employmentStatus}
                onChange={handleChange}
                className="input bg-dark-bg text-dark-text-primary"
                required
              >
                <option value="">Select status...</option>
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="self-employed">Self-employed</option>
                <option value="contract">Contract</option>
                <option value="unemployed">Unemployed</option>
                <option value="retired">Retired</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Previous Rental History
              </label>
              <select
                name="previousRental"
                value={formData.previousRental}
                onChange={handleChange}
                className="input bg-dark-bg text-dark-text-primary"
              >
                <option value="">Select history...</option>
                <option value="excellent">Excellent (No issues, always on time)</option>
                <option value="good">Good (Minor issues, generally reliable)</option>
                <option value="fair">Fair (Some payment delays or issues)</option>
                <option value="poor">Poor (Multiple issues or evictions)</option>
                <option value="none">No rental history</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <div className="flex gap-6">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    name="pets"
                    checked={formData.pets}
                    onChange={handleChange}
                    className="w-4 h-4 text-primary bg-dark-bg border-dark-border rounded focus:ring-primary"
                  />
                  <span className="text-sm text-dark-text-primary">Has pets</span>
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    name="smoking"
                    checked={formData.smoking}
                    onChange={handleChange}
                    className="w-4 h-4 text-primary bg-dark-bg border-dark-border rounded focus:ring-primary"
                  />
                  <span className="text-sm text-dark-text-primary">Smoker</span>
                </label>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-6 border-t border-dark-border">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
              disabled={isProcessing}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary flex items-center gap-2"
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing AI Score...
                </>
              ) : (
                'Submit Application'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ApplicationForm