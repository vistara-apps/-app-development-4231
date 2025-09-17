import React, { useState } from 'react'
import { Plus, Edit, Trash2, MapPin, Bed, Bath, Square } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import PropertyForm from './PropertyForm'

const Properties = () => {
  const { properties, addProperty, setProperties } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [editingProperty, setEditingProperty] = useState(null)

  const handleAddProperty = (propertyData) => {
    addProperty(propertyData)
    setShowForm(false)
  }

  const handleEditProperty = (property) => {
    setEditingProperty(property)
    setShowForm(true)
  }

  const handleDeleteProperty = (propertyId) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      setProperties(prev => prev.filter(p => p.propertyId !== propertyId))
    }
  }

  const closeForm = () => {
    setShowForm(false)
    setEditingProperty(null)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-text-primary">Properties</h1>
          <p className="text-dark-text-secondary">Manage your property portfolio</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Property
        </button>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map(property => (
          <div key={property.propertyId} className="card hover:shadow-modal transition-shadow duration-300">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-dark-text-primary mb-2">
                  {property.address}
                </h3>
                <div className="flex items-center gap-1 text-dark-text-secondary text-sm mb-3">
                  <MapPin className="w-4 h-4" />
                  <span>{property.city}, {property.state} {property.zip}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEditProperty(property)}
                  className="p-2 text-dark-text-secondary hover:text-primary hover:bg-primary hover:bg-opacity-10 rounded-lg transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteProperty(property.propertyId)}
                  className="p-2 text-dark-text-secondary hover:text-red-400 hover:bg-red-400 hover:bg-opacity-10 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-dark-text-secondary text-sm">
                  <Bed className="w-4 h-4" />
                  <span>{property.bedrooms}</span>
                </div>
                <p className="text-xs text-dark-text-secondary mt-1">Bedrooms</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-dark-text-secondary text-sm">
                  <Bath className="w-4 h-4" />
                  <span>{property.bathrooms}</span>
                </div>
                <p className="text-xs text-dark-text-secondary mt-1">Bathrooms</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-dark-text-secondary text-sm">
                  <Square className="w-4 h-4" />
                  <span>{property.squareFootage}</span>
                </div>
                <p className="text-xs text-dark-text-secondary mt-1">Sq Ft</p>
              </div>
            </div>

            {property.amenities && property.amenities.length > 0 && (
              <div>
                <p className="text-sm font-medium text-dark-text-primary mb-2">Amenities:</p>
                <div className="flex flex-wrap gap-1">
                  {property.amenities.slice(0, 3).map((amenity, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-primary bg-opacity-10 text-primary text-xs rounded-md"
                    >
                      {amenity}
                    </span>
                  ))}
                  {property.amenities.length > 3 && (
                    <span className="px-2 py-1 bg-dark-border bg-opacity-50 text-dark-text-secondary text-xs rounded-md">
                      +{property.amenities.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}

        {properties.length === 0 && (
          <div className="col-span-full">
            <div className="card text-center py-12">
              <Plus className="w-12 h-12 text-dark-text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-dark-text-primary mb-2">No properties yet</h3>
              <p className="text-dark-text-secondary mb-6">
                Add your first property to get started with AI-powered listings
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="btn-primary"
              >
                Add Your First Property
              </button>
            </div>
          </div>
        )}
      </div>

      {showForm && (
        <PropertyForm
          property={editingProperty}
          onSubmit={handleAddProperty}
          onClose={closeForm}
        />
      )}
    </div>
  )
}

export default Properties