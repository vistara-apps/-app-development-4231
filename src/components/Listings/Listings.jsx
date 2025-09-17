import React, { useState } from 'react'
import { Plus, Sparkles, Share2, Eye, Edit } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import ListingGenerator from './ListingGenerator'
import SyndicationManager from './SyndicationManager'

const Listings = () => {
  const { listings, properties } = useApp()
  const [showGenerator, setShowGenerator] = useState(false)
  const [showSyndication, setShowSyndication] = useState(false)
  const [selectedListing, setSelectedListing] = useState(null)

  const getPropertyForListing = (listingPropertyId) => {
    return properties.find(p => p.propertyId === listingPropertyId)
  }

  const handleSyndicate = (listing) => {
    setSelectedListing(listing)
    setShowSyndication(true)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-text-primary">Listings</h1>
          <p className="text-dark-text-secondary">AI-generated property listings</p>
        </div>
        <button
          onClick={() => setShowGenerator(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Sparkles className="w-5 h-5" />
          Generate Listing
        </button>
      </div>

      {/* Listings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {listings.map(listing => {
          const property = getPropertyForListing(listing.propertyId)
          
          return (
            <div key={listing.listingId} className="card hover:shadow-modal transition-shadow duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-dark-text-primary">
                      {listing.title}
                    </h3>
                    <span className={`px-2 py-1 text-xs rounded-md ${
                      listing.status === 'active' 
                        ? 'bg-green-400 bg-opacity-10 text-green-400'
                        : 'bg-yellow-400 bg-opacity-10 text-yellow-400'
                    }`}>
                      {listing.status}
                    </span>
                  </div>
                  {property && (
                    <p className="text-sm text-dark-text-secondary mb-3">
                      {property.address}, {property.city}, {property.state}
                    </p>
                  )}
                </div>
              </div>

              <div className="mb-4">
                <p className="text-dark-text-primary text-sm leading-relaxed">
                  {listing.generatedDescription.substring(0, 200)}...
                </p>
              </div>

              {property && (
                <div className="grid grid-cols-3 gap-4 mb-4 p-3 bg-dark-bg bg-opacity-50 rounded-lg">
                  <div className="text-center">
                    <p className="text-lg font-semibold text-dark-text-primary">{property.bedrooms}</p>
                    <p className="text-xs text-dark-text-secondary">Bedrooms</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-dark-text-primary">{property.bathrooms}</p>
                    <p className="text-xs text-dark-text-secondary">Bathrooms</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-dark-text-primary">{property.squareFootage}</p>
                    <p className="text-xs text-dark-text-secondary">Sq Ft</p>
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                <button className="btn-secondary flex items-center gap-2 flex-1">
                  <Eye className="w-4 h-4" />
                  Preview
                </button>
                <button className="btn-secondary flex items-center gap-2 flex-1">
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => handleSyndicate(listing)}
                  className="btn-primary flex items-center gap-2 flex-1"
                >
                  <Share2 className="w-4 h-4" />
                  Syndicate
                </button>
              </div>
            </div>
          )
        })}

        {listings.length === 0 && (
          <div className="col-span-full">
            <div className="card text-center py-12">
              <Sparkles className="w-12 h-12 text-dark-text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-dark-text-primary mb-2">No listings yet</h3>
              <p className="text-dark-text-secondary mb-6">
                Generate your first AI-powered listing to get started
              </p>
              <button
                onClick={() => setShowGenerator(true)}
                className="btn-primary"
              >
                Generate Your First Listing
              </button>
            </div>
          </div>
        )}
      </div>

      {showGenerator && (
        <ListingGenerator
          onClose={() => setShowGenerator(false)}
        />
      )}

      {showSyndication && selectedListing && (
        <SyndicationManager
          listing={selectedListing}
          onClose={() => setShowSyndication(false)}
        />
      )}
    </div>
  )
}

export default Listings