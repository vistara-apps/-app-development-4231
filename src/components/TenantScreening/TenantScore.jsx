import React from 'react'
import { X, Shield, User, DollarSign, Briefcase, Home, AlertTriangle, CheckCircle } from 'lucide-react'

const TenantScore = ({ application, onClose }) => {
  const getRiskLevel = (score) => {
    if (score >= 80) return { level: 'Low Risk', color: 'text-green-400', bgColor: 'bg-green-400' }
    if (score >= 60) return { level: 'Medium Risk', color: 'text-yellow-400', bgColor: 'bg-yellow-400' }
    return { level: 'High Risk', color: 'text-red-400', bgColor: 'bg-red-400' }
  }

  const riskInfo = getRiskLevel(application.AI_RiskScore)

  const scoreBreakdown = [
    {
      category: 'Credit Score',
      icon: Shield,
      score: application.creditScore,
      weight: '30%',
      status: application.creditScore >= 700 ? 'excellent' : application.creditScore >= 650 ? 'good' : 'poor'
    },
    {
      category: 'Income Verification',
      icon: DollarSign,
      score: 'Verified',
      weight: '25%',
      status: 'excellent'
    },
    {
      category: 'Employment History',
      icon: Briefcase,
      score: 'Stable',
      weight: '20%',
      status: 'good'
    },
    {
      category: 'Rental History',
      icon: Home,
      score: 'Clean Record',
      weight: '15%',
      status: 'excellent'
    },
    {
      category: 'Background Check',
      icon: User,
      score: 'Clear',
      weight: '10%',
      status: 'excellent'
    }
  ]

  const recommendations = [
    {
      type: application.AI_RiskScore >= 80 ? 'approve' : application.AI_RiskScore >= 60 ? 'conditional' : 'reject',
      title: application.AI_RiskScore >= 80 
        ? 'Recommended for Approval' 
        : application.AI_RiskScore >= 60 
          ? 'Conditional Approval' 
          : 'Not Recommended',
      description: application.AI_RiskScore >= 80
        ? 'Excellent candidate with minimal risk factors'
        : application.AI_RiskScore >= 60
          ? 'Good candidate with manageable risk - consider additional verification'
          : 'High risk candidate - consider alternative applicants'
    }
  ]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-dark-surface rounded-lg shadow-modal w-full max-w-4xl max-h-screen overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-dark-border">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-semibold text-dark-text-primary">
              AI Tenant Score Report
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-dark-text-secondary hover:text-dark-text-primary"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Applicant Header */}
          <div className="flex items-center gap-4 p-4 bg-dark-bg bg-opacity-50 rounded-lg">
            <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-dark-text-primary">{application.applicantName}</h3>
              <p className="text-dark-text-secondary">{application.applicantEmail}</p>
              <p className="text-dark-text-secondary">{application.applicantPhone}</p>
            </div>
          </div>

          {/* AI Risk Score */}
          <div className="text-center">
            <div className="inline-flex items-center gap-4 p-6 bg-dark-bg bg-opacity-50 rounded-lg">
              <div className="relative">
                <div className="w-24 h-24 rounded-full flex items-center justify-center border-4 border-dark-border">
                  <div className={`absolute inset-0 rounded-full border-4 ${riskInfo.bgColor} opacity-20`}></div>
                  <span className="text-2xl font-bold text-dark-text-primary z-10">
                    {application.AI_RiskScore}
                  </span>
                </div>
              </div>
              <div className="text-left">
                <h3 className="text-2xl font-bold text-dark-text-primary mb-1">AI Risk Score</h3>
                <p className={`text-lg font-semibold ${riskInfo.color}`}>{riskInfo.level}</p>
                <p className="text-sm text-dark-text-secondary">Based on comprehensive analysis</p>
              </div>
            </div>
          </div>

          {/* Score Breakdown */}
          <div>
            <h4 className="text-lg font-semibold text-dark-text-primary mb-4">Score Breakdown</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {scoreBreakdown.map((item, index) => {
                const Icon = item.icon
                const statusColor = item.status === 'excellent' 
                  ? 'text-green-400' 
                  : item.status === 'good' 
                    ? 'text-yellow-400' 
                    : 'text-red-400'
                
                return (
                  <div key={index} className="card bg-dark-bg bg-opacity-50">
                    <div className="flex items-center gap-3 mb-3">
                      <Icon className="w-5 h-5 text-primary" />
                      <span className="text-sm font-medium text-dark-text-primary">{item.category}</span>
                      <span className="text-xs text-dark-text-secondary ml-auto">({item.weight})</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={`font-semibold ${statusColor}`}>{item.score}</span>
                      {item.status === 'excellent' ? (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      ) : item.status === 'good' ? (
                        <CheckCircle className="w-4 h-4 text-yellow-400" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-red-400" />
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Recommendations */}
          <div>
            <h4 className="text-lg font-semibold text-dark-text-primary mb-4">AI Recommendations</h4>
            {recommendations.map((rec, index) => (
              <div key={index} className={`
                p-4 rounded-lg border
                ${rec.type === 'approve' 
                  ? 'border-green-400 border-opacity-20 bg-green-400 bg-opacity-5' 
                  : rec.type === 'conditional'
                    ? 'border-yellow-400 border-opacity-20 bg-yellow-400 bg-opacity-5'
                    : 'border-red-400 border-opacity-20 bg-red-400 bg-opacity-5'
                }
              `}>
                <div className="flex items-start gap-3">
                  {rec.type === 'approve' ? (
                    <CheckCircle className="w-6 h-6 text-green-400 mt-1" />
                  ) : rec.type === 'conditional' ? (
                    <AlertTriangle className="w-6 h-6 text-yellow-400 mt-1" />
                  ) : (
                    <AlertTriangle className="w-6 h-6 text-red-400 mt-1" />
                  )}
                  <div>
                    <h5 className="font-semibold text-dark-text-primary mb-1">{rec.title}</h5>
                    <p className="text-dark-text-secondary text-sm">{rec.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Notes */}
          {application.notes && (
            <div>
              <h4 className="text-lg font-semibold text-dark-text-primary mb-4">Additional Notes</h4>
              <div className="card bg-dark-bg bg-opacity-50">
                <p className="text-dark-text-primary">{application.notes}</p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-4 pt-6 border-t border-dark-border">
            <button
              onClick={onClose}
              className="btn-secondary"
            >
              Close
            </button>
            <button className="bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors">
              Reject
            </button>
            <button className="btn-primary">
              Approve Application
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TenantScore