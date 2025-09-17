import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [properties, setProperties] = useState([
    {
      propertyId: '1',
      address: '123 Main St',
      city: 'San Francisco',
      state: 'CA',
      zip: '94102',
      bedrooms: 2,
      bathrooms: 2,
      squareFootage: 1200,
      amenities: ['Parking', 'Laundry', 'Gym'],
      createdAt: new Date().toISOString()
    }
  ])

  const [listings, setListings] = useState([
    {
      listingId: '1',
      propertyId: '1',
      title: 'Beautiful 2BR/2BA Apartment in San Francisco',
      generatedDescription: 'Stunning modern apartment in the heart of San Francisco...',
      status: 'active',
      createdAt: new Date().toISOString()
    }
  ])

  const [applications, setApplications] = useState([
    {
      applicationId: '1',
      listingId: '1',
      applicantName: 'John Doe',
      applicantEmail: 'john@example.com',
      applicantPhone: '555-0123',
      creditScore: 750,
      AI_RiskScore: 85,
      notes: 'Strong candidate with excellent credit',
      submittedAt: new Date().toISOString()
    }
  ])

  const addProperty = (property) => {
    const newProperty = {
      ...property,
      propertyId: Date.now().toString(),
      createdAt: new Date().toISOString()
    }
    setProperties(prev => [...prev, newProperty])
    return newProperty
  }

  const addListing = (listing) => {
    const newListing = {
      ...listing,
      listingId: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    setListings(prev => [...prev, newListing])
    return newListing
  }

  const addApplication = (application) => {
    const newApplication = {
      ...application,
      applicationId: Date.now().toString(),
      submittedAt: new Date().toISOString()
    }
    setApplications(prev => [...prev, newApplication])
    return newApplication
  }

  const value = {
    properties,
    listings,
    applications,
    addProperty,
    addListing,
    addApplication,
    setProperties,
    setListings,
    setApplications
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}