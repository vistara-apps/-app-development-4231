import React, { useState } from 'react'
import { X, Sparkles, Loader2, Copy, Check } from 'lucide-react'
import { useApp } from '../../context/AppContext'

const ListingGenerator = ({ onClose }) => {
  const { properties, addListing } = useApp()
  const [selectedProperty, setSelectedProperty] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState(null)
  const [copied, setCopied] = useState(false)

  const handleGenerate = async () => {
    if (!selectedProperty) return

    setIsGenerating(true)
    
    const property = properties.find(p => p.propertyId === selectedProperty)
    
    // Simulate AI generation with realistic delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const generatedTitle = `Beautiful ${property.bedrooms}BR/${property.bathrooms}BA ${property.squareFootage ? property.squareFootage + ' sq ft' : ''} in ${property.city}`
    
    const generatedDescription = `Discover this stunning ${property.bedrooms}-bedroom, ${property.bathrooms}-bathroom property located in the heart of ${property.city}. This exceptional rental offers ${property.squareFootage} square feet of modern living space with premium finishes throughout.

Property Highlights:
• ${property.bedrooms} spacious bedrooms with ample natural light
• ${property.bathrooms} beautifully appointed bathrooms
• ${property.squareFootage} square feet of thoughtfully designed living space
• Prime location in ${property.city}, ${property.state}

${property.amenities && property.amenities.length > 0 ? `Amenities Include:
${property.amenities.map(amenity => `• ${amenity}`).join('\n')}` : ''}

This property combines comfort, convenience, and style in one of ${property.city}'s most desirable neighborhoods. The open floor plan creates a seamless flow between living spaces, perfect for both everyday living and entertaining.

Located at ${property.address}, you'll enjoy easy access to local attractions, dining, shopping, and transportation. This is an exceptional opportunity to call this beautiful property home.

Contact us today to schedule your viewing!`

    setGeneratedContent({
      title: generatedTitle,
      description: generatedDescription,
      property
    })
    setIsGenerating(false)
  }

  const handleSave = () => {
    if (generatedContent) {
      addListing({
        propertyId: selectedProperty,
        title: generatedContent.title,
        generatedDescription: generatedContent.description,
        status: 'draft'
      })
      onClose()
    }
  }

  const handleCopy = async () => {
    if (generatedContent) {
      await navigator.clipboard.writeText(`${generatedContent.title}\n\n${generatedContent.description}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-dark-surface rounded-lg shadow-modal w-full max-w-4xl max-h-screen overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-dark-border">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-semibold text-dark-text-primary">
              AI Listing Generator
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
          {!generatedContent ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-2">
                  Select Property *
                </label>
                <select
                  value={selectedProperty}
                  onChange={(e) => setSelectedProperty(e.target.value)}
                  className="input bg-dark-bg text-dark-text-primary"
                  required
                >
                  <option value="">Choose a property...</option>
                  {properties.map(property => (
                    <option key={property.propertyId} value={property.propertyId}>
                      {property.address}, {property.city}, {property.state}
                    </option>
                  ))}
                </select>
              </div>

              {selectedProperty && (
                <div className="card bg-dark-bg bg-opacity-50">
                  <h3 className="text-lg font-semibold text-dark-text-primary mb-3">Property Preview</h3>
                  {(() => {
                    const property = properties.find(p => p.propertyId === selectedProperty)
                    return (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div>
                          <p className="text-2xl font-bold text-primary">{property.bedrooms}</p>
                          <p className="text-sm text-dark-text-secondary">Bedrooms</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-primary">{property.bathrooms}</p>
                          <p className="text-sm text-dark-text-secondary">Bathrooms</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-primary">{property.squareFootage || 'N/A'}</p>
                          <p className="text-sm text-dark-text-secondary">Sq Ft</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-primary">{property.amenities?.length || 0}</p>
                          <p className="text-sm text-dark-text-secondary">Amenities</p>
                        </div>
                      </div>
                    )
                  })()}
                </div>
              )}

              <div className="flex justify-end gap-4">
                <button
                  onClick={onClose}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleGenerate}
                  disabled={!selectedProperty || isGenerating}
                  className="btn-primary flex items-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Generate Listing
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-dark-text-primary">Generated Listing</h3>
                <button
                  onClick={handleCopy}
                  className="btn-secondary flex items-center gap-2"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-green-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy All
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-dark-text-primary mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    value={generatedContent.title}
                    onChange={(e) => setGeneratedContent(prev => ({...prev, title: e.target.value}))}
                    className="input bg-dark-bg text-dark-text-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark-text-primary mb-2">
                    Description
                  </label>
                  <textarea
                    value={generatedContent.description}
                    onChange={(e) => setGeneratedContent(prev => ({...prev, description: e.target.value}))}
                    className="input bg-dark-bg text-dark-text-primary min-h-[300px] resize-y"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setGeneratedContent(null)}
                  className="btn-secondary"
                >
                  Back
                </button>
                <button
                  onClick={handleSave}
                  className="btn-primary"
                >
                  Save Listing
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ListingGenerator