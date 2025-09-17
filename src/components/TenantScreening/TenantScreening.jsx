import React, { useState } from 'react'
import { Plus, User, Shield, AlertTriangle, CheckCircle } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import ApplicationForm from './ApplicationForm'
import TenantScore from './TenantScore'

const TenantScreening = () => {
  const { applications, listings } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [selectedApplication, setSelectedApplication] = useState(null)

  const getListingForApplication = (applicationListingId) => {
    return listings.find(l => l.listingId === applicationListingId)
  }

  const getRiskLevel = (score) => {
    if (score >= 80) return { level: 'Low', color: 'text-green-400', bgColor: 'bg-green-400 bg-opacity-10' }
    if (score >= 60) return { level: 'Medium', color: 'text-yellow-400', bgColor: 'bg-yellow-400 bg-opacity-10' }
    return { level: 'High', color: 'text-red-400', bgColor: 'bg-red-400 bg-opacity-10' }
  }

  const handleViewDetails = (application) => {
    setSelectedApplication(application)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-text-primary">Tenant Screening</h1>
          <p className="text-dark-text-secondary">AI-powered tenant risk assessment</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Application
        </button>
      </div>

      {/* Applications Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {applications.map(application => {
          const listing = getListingForApplication(application.listingId)
          const riskInfo = getRiskLevel(application.AI_RiskScore)
          
          return (
            <div key={application.applicationId} className="card hover:shadow-modal transition-shadow duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-dark-text-primary">
                      {application.applicantName}
                    </h3>
                    <p className="text-sm text-dark-text-secondary">
                      {application.applicantEmail}
                    </p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-lg text-sm font-medium ${riskInfo.bgColor} ${riskInfo.color}`}>
                  {riskInfo.level} Risk
                </span>
              </div>

              {listing && (
                <div className="mb-4 p-3 bg-dark-bg bg-opacity-50 rounded-lg">
                  <p className="text-sm font-medium text-dark-text-primary mb-1">Applied for:</p>
                  <p className="text-sm text-dark-text-secondary">{listing.title}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Shield className="w-4 h-4 text-primary" />
                    <span className="text-lg font-bold text-dark-text-primary">
                      {application.AI_RiskScore}
                    </span>
                  </div>
                  <p className="text-xs text-dark-text-secondary">AI Risk Score</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-lg font-bold text-dark-text-primary">
                      {application.creditScore}
                    </span>
                  </div>
                  <p className="text-xs text-dark-text-secondary">Credit Score</p>
                </div>
              </div>

              {application.notes && (
                <div className="mb-4">
                  <p className="text-sm text-dark-text-primary">
                    {application.notes}
                  </p>
                </div>
              )}

              <div className="flex gap-2">
                <button
                  onClick={() => handleViewDetails(application)}
                  className="btn-secondary flex-1"
                >
                  View Details
                </button>
                <button className="btn-primary flex-1">
                  Approve
                </button>
              </div>

              <div className="mt-3 pt-3 border-t border-dark-border">
                <p className="text-xs text-dark-text-secondary">
                  Applied {new Date(application.submittedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          )
        })}

        {applications.length === 0 && (
          <div className="col-span-full">
            <div className="card text-center py-12">
              <Shield className="w-12 h-12 text-dark-text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-dark-text-primary mb-2">No applications yet</h3>
              <p className="text-dark-text-secondary mb-6">
                Tenant applications will appear here for AI-powered screening
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="btn-primary"
              >
                Add Sample Application
              </button>
            </div>
          </div>
        )}
      </div>

      {showForm && (
        <ApplicationForm
          onClose={() => setShowForm(false)}
        />
      )}

      {selectedApplication && (
        <TenantScore
          application={selectedApplication}
          onClose={() => setSelectedApplication(null)}
        />
      )}
    </div>
  )
}

export default TenantScreening