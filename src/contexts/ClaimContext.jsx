import React, { createContext, useContext, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

const ClaimContext = createContext()

export const useClaims = () => {
  const context = useContext(ClaimContext)
  if (!context) {
    throw new Error('useClaims must be used within a ClaimProvider')
  }
  return context
}

export const ClaimProvider = ({ children }) => {
  const [claims, setClaims] = useState([])

  const createClaim = (claimData) => {
    const claim = {
      claimId: uuidv4(),
      claimNumber: `CLM-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'Draft',
      photos: [],
      ...claimData,
    }
    setClaims(prev => [...prev, claim])
    return claim
  }

  const updateClaim = (claimId, updates) => {
    setClaims(prev => prev.map(claim => 
      claim.claimId === claimId 
        ? { ...claim, ...updates }
        : claim
    ))
  }

  const addPhotosToIntel = (claimId, photoIds) => {
    setClaims(prev => prev.map(claim => 
      claim.claimId === claimId 
        ? { 
            ...claim, 
            photos: [...new Set([...claim.photos, ...photoIds])]
          }
        : claim
    ))
  }

  const removePhotoFromClaim = (claimId, photoId) => {
    setClaims(prev => prev.map(claim => 
      claim.claimId === claimId 
        ? { 
            ...claim, 
            photos: claim.photos.filter(id => id !== photoId)
          }
        : claim
    ))
  }

  const deleteClaim = (claimId) => {
    setClaims(prev => prev.filter(claim => claim.claimId !== claimId))
  }

  const generateClaimPackage = (claimId, photos) => {
    const claim = claims.find(c => c.claimId === claimId)
    if (!claim) return null

    const claimPhotos = photos.filter(photo => 
      claim.photos.includes(photo.photoId)
    )

    // Simulate package generation
    const packageData = {
      claimNumber: claim.claimNumber,
      incidentDate: claim.incidentDate,
      description: claim.description,
      photos: claimPhotos.map(photo => ({
        filename: photo.filename,
        tags: photo.tags,
        damageType: photo.metadata?.damageType,
        description: photo.metadata?.description,
        imageUrl: photo.imageUrl,
      })),
      summary: {
        totalPhotos: claimPhotos.length,
        damageTypes: [...new Set(claimPhotos.map(p => p.metadata?.damageType).filter(Boolean))],
        estimatedValue: claimPhotos.reduce((sum, p) => 
          sum + (parseFloat(p.metadata?.estimatedValue?.replace(/[^0-9.]/g, '')) || 0), 0
        ),
      }
    }

    return packageData
  }

  return (
    <ClaimContext.Provider value={{
      claims,
      createClaim,
      updateClaim,
      addPhotosToIntel,
      removePhotoFromClaim,
      deleteClaim,
      generateClaimPackage,
    }}>
      {children}
    </ClaimContext.Provider>
  )
}