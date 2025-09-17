import React, { useState } from 'react'
import { X, Share2, Check, Loader2, ExternalLink } from 'lucide-react'

const SyndicationManager = ({ listing, onClose }) => {
  const [selectedPlatforms, setSelectedPlatforms] = useState([])
  const [isSyndicating, setIsSyndicating] = useState(false)
  const [syndicationResults, setSyndicationResults] = useState(null)

  const platforms = [
    {
      id: 'zillow',
      name: 'Zillow Rental Manager',
      description: 'Reach millions of renters on Zillow',
      icon: '🏠',
      active: true
    },
    {
      id: 'apartments',
      name: 'Apartments.com',
      description: 'Premier apartment listing site',
      icon: '🏢',
      active: true
    },
    {
      id: 'rentals',
      name: 'Rentals.com',
      description: 'Comprehensive rental marketplace',
      icon: '🔑',
      active: true
    },
    {
      id: 'craigslist',
      name: 'Craigslist',
      description: 'Local classified advertisements',
      icon: '📋',
      active: true
    },
    {
      id: 'facebook',
      name: 'Facebook Marketplace',
      description: 'Social media marketplace',
      icon: '📘',
      active: true
    },
    {
      id: 'padmapper',
      name: 'PadMapper',
      description: 'Map-based apartment search',
      icon: '🗺️',
      active: false
    }
  ]

  const togglePlatform = (platformId) => {
    setSelectedPlatforms(prev => 
      prev.includes(platformId)
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    )
  }

  const handleSyndicate = async () => {
    if (selectedPlatforms.length === 0) return

    setIsSyndicating(true)
    
    // Simulate syndication process
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const results = selectedPlatforms.map(platformId => {
      const platform = platforms.find(p => p.id === platformId)
      const success = Math.random() > 0.1 // 90% success rate
      
      return {
        platform: platform.name,
        success,
        listingUrl: success ? `https://${platformId}.com/listing/${Math.random().toString(36).substr(2, 9)}` : null,
        error: success ? null : 'Rate limit exceeded. Try again in 1 hour.'
      }
    })
    
    setSyndicationResults(results)
    setIsSyndicating(false)
  }

  const successCount = syndicationResults?.filter(r => r.success).length || 0
  const totalCount = syndicationResults?.length || 0

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-dark-surface rounded-lg shadow-modal w-full max-w-2xl max-h-screen overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-dark-border">
          <div className="flex items-center gap-3">
            <Share2 className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-semibold text-dark-text-primary">
              Smart Syndication Manager
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-dark-text-secondary hover:text-dark-text-primary"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {!syndicationResults ? (
            <div className="space-y-6">
              <div className="card bg-dark-bg bg-opacity-50">
                <h3 className="text-lg font-semibold text-dark-text-primary mb-3">Listing Preview</h3>
                <h4 className="font-medium text-dark-text-primary mb-2">{listing.title}</h4>
                <p className="text-sm text-dark-text-secondary">
                  {listing.generatedDescription.substring(0, 150)}...
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-dark-text-primary mb-4">
                  Select Platforms ({selectedPlatforms.length} selected)
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {platforms.map(platform => (
                    <div
                      key={platform.id}
                      className={`
                        p-4 rounded-lg border transition-all duration-200 cursor-pointer
                        ${platform.active 
                          ? 'border-dark-border hover:border-primary hover:bg-primary hover:bg-opacity-5' 
                          : 'border-dark-border opacity-50 cursor-not-allowed'
                        }
                        ${selectedPlatforms.includes(platform.id) && platform.active
                          ? 'border-primary bg-primary bg-opacity-10' 
                          : ''
                        }
                      `}
                      onClick={() => platform.active && togglePlatform(platform.id)}
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{platform.icon}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium text-dark-text-primary">{platform.name}</h4>
                            {!platform.active && (
                              <span className="px-2 py-1 bg-yellow-400 bg-opacity-10 text-yellow-400 text-xs rounded-md">
                                Coming Soon
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-dark-text-secondary">{platform.description}</p>
                        </div>
                        {platform.active && (
                          <div className={`
                            w-5 h-5 rounded border-2 flex items-center justify-center
                            ${selectedPlatforms.includes(platform.id)
                              ? 'border-primary bg-primary'
                              : 'border-dark-border'
                            }
                          `}>
                            {selectedPlatforms.includes(platform.id) && (
                              <Check className="w-3 h-3 text-white" />
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-4">
                <button
                  onClick={onClose}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSyndicate}
                  disabled={selectedPlatforms.length === 0 || isSyndicating}
                  className="btn-primary flex items-center gap-2"
                >
                  {isSyndicating ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Syndicating...
                    </>
                  ) : (
                    <>
                      <Share2 className="w-5 h-5" />
                      Syndicate to {selectedPlatforms.length} Platform{selectedPlatforms.length !== 1 ? 's' : ''}
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center">
                <div className={`
                  w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center
                  ${successCount === totalCount 
                    ? 'bg-green-400 bg-opacity-10' 
                    : successCount > 0 
                      ? 'bg-yellow-400 bg-opacity-10' 
                      : 'bg-red-400 bg-opacity-10'
                  }
                `}>
                  <Check className={`
                    w-8 h-8
                    ${successCount === totalCount 
                      ? 'text-green-400' 
                      : successCount > 0 
                        ? 'text-yellow-400' 
                        : 'text-red-400'
                    }
                  `} />
                </div>
                <h3 className="text-xl font-semibold text-dark-text-primary mb-2">
                  Syndication Complete
                </h3>
                <p className="text-dark-text-secondary">
                  Successfully posted to {successCount} of {totalCount} platforms
                </p>
              </div>

              <div className="space-y-3">
                {syndicationResults.map((result, index) => (
                  <div 
                    key={index}
                    className={`
                      p-4 rounded-lg border
                      ${result.success 
                        ? 'border-green-400 border-opacity-20 bg-green-400 bg-opacity-5' 
                        : 'border-red-400 border-opacity-20 bg-red-400 bg-opacity-5'
                      }
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`
                          w-2 h-2 rounded-full
                          ${result.success ? 'bg-green-400' : 'bg-red-400'}
                        `} />
                        <span className="font-medium text-dark-text-primary">{result.platform}</span>
                      </div>
                      {result.success && result.listingUrl && (
                        <a
                          href={result.listingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-primary hover:underline text-sm"
                        >
                          View Listing
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                    {result.error && (
                      <p className="text-sm text-red-400 mt-2">{result.error}</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  onClick={onClose}
                  className="btn-primary"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SyndicationManager