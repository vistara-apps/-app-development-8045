import React, { useState } from 'react'
import { useClaims } from '../contexts/ClaimContext'
import { usePhotos } from '../contexts/PhotoContext'
import PhotoGrid from '../components/PhotoGrid'
import { 
  Plus, 
  FileText, 
  Calendar, 
  DollarSign,
  Download,
  Edit,
  Trash2,
  Package,
  X
} from 'lucide-react'

const Claims = () => {
  const { claims, createClaim, updateClaim, addPhotosToIntel, deleteClaim, generateClaimPackage } = useClaims()
  const { photos } = usePhotos()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [selectedClaim, setSelectedClaim] = useState(null)
  const [showPhotoSelector, setShowPhotoSelector] = useState(false)
  const [selectedPhotos, setSelectedPhotos] = useState([])

  const handleCreateClaim = (event) => {
    event.preventDefault()
    const formData = new FormData(event.target)
    const claimData = {
      incidentDate: formData.get('incidentDate'),
      description: formData.get('description'),
      location: formData.get('location'),
    }
    createClaim(claimData)
    setShowCreateForm(false)
    event.target.reset()
  }

  const handleAddPhotos = (claimId) => {
    setSelectedClaim(claimId)
    setSelectedPhotos([])
    setShowPhotoSelector(true)
  }

  const handlePhotoSelect = (photoId) => {
    setSelectedPhotos(prev => 
      prev.includes(photoId) 
        ? prev.filter(id => id !== photoId)
        : [...prev, photoId]
    )
  }

  const handleConfirmPhotos = () => {
    if (selectedClaim && selectedPhotos.length > 0) {
      addPhotosToIntel(selectedClaim, selectedPhotos)
      setShowPhotoSelector(false)
      setSelectedClaim(null)
      setSelectedPhotos([])
    }
  }

  const handleGeneratePackage = (claim) => {
    const packageData = generateClaimPackage(claim.claimId, photos)
    if (packageData) {
      // In a real app, this would generate and download a file
      console.log('Claim Package Generated:', packageData)
      alert(`Claim package generated for ${claim.claimNumber} with ${packageData.photos.length} photos`)
    }
  }

  const getClaimPhotos = (claim) => {
    return photos.filter(photo => claim.photos.includes(photo.photoId))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-bold text-text mb-2">Claims Management</h1>
          <p className="text-base leading-7 text-gray-600">
            Organize photos into insurance claims and generate professional packages.
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>New Claim</span>
        </button>
      </div>

      {/* Claims List */}
      {claims.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">No claims yet</h3>
          <p className="text-gray-500 mb-4">Create your first claim to organize your photos</p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn-primary"
          >
            Create First Claim
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {claims.map((claim) => {
            const claimPhotos = getClaimPhotos(claim)
            const totalValue = claimPhotos.reduce((sum, p) => 
              sum + (parseFloat(p.metadata?.estimatedValue?.replace(/[^0-9.]/g, '')) || 0), 0
            )

            return (
              <div key={claim.claimId} className="card">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-text">{claim.claimNumber}</h3>
                    <p className="text-sm text-gray-600">{claim.description}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      claim.status === 'Draft' ? 'bg-yellow-100 text-yellow-800' :
                      claim.status === 'Submitted' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {claim.status}
                    </span>
                    <button
                      onClick={() => deleteClaim(claim.claimId)}
                      className="p-1 text-gray-400 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Claim Details */}
                <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span>{new Date(claim.incidentDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FileText className="w-4 h-4 text-gray-400" />
                    <span>{claimPhotos.length} photos</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <DollarSign className="w-4 h-4 text-gray-400" />
                    <span>${totalValue.toFixed(0)}</span>
                  </div>
                </div>

                {/* Photo Preview */}
                {claimPhotos.length > 0 ? (
                  <div className="mb-4">
                    <div className="grid grid-cols-4 gap-2">
                      {claimPhotos.slice(0, 4).map((photo) => (
                        <div key={photo.photoId} className="aspect-square overflow-hidden rounded">
                          <img
                            src={photo.imageUrl}
                            alt={photo.filename}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                    {claimPhotos.length > 4 && (
                      <p className="text-xs text-gray-500 mt-2">
                        +{claimPhotos.length - 4} more photos
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="mb-4 p-4 bg-gray-50 rounded-lg text-center">
                    <p className="text-sm text-gray-500">No photos added yet</p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleAddPhotos(claim.claimId)}
                    className="flex-1 btn-secondary text-sm py-2"
                  >
                    Add Photos
                  </button>
                  <button
                    onClick={() => handleGeneratePackage(claim)}
                    disabled={claimPhotos.length === 0}
                    className="flex-1 btn-primary text-sm py-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-1"
                  >
                    <Package className="w-4 h-4" />
                    <span>Generate Package</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Create Claim Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-surface rounded-lg max-w-md w-full">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold">Create New Claim</h3>
              <button
                onClick={() => setShowCreateForm(false)}
                className="p-2 hover:bg-gray-100 rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleCreateClaim} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Incident Date
                </label>
                <input
                  type="date"
                  name="incidentDate"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  required
                  rows={3}
                  placeholder="Describe the incident..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  placeholder="Property address or location"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="flex-1 btn-primary">
                  Create Claim
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Photo Selection Modal */}
      {showPhotoSelector && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-surface rounded-lg max-w-4xl w-full max-h-[80vh] overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold">Select Photos for Claim</h3>
              <button
                onClick={() => setShowPhotoSelector(false)}
                className="p-2 hover:bg-gray-100 rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto max-h-96">
              <PhotoGrid
                photos={photos}
                variant="selectable"
                onSelect={handlePhotoSelect}
                selectedPhotos={selectedPhotos}
              />
            </div>
            
            <div className="p-6 border-t border-gray-200 flex items-center justify-between">
              <p className="text-sm text-gray-600">
                {selectedPhotos.length} photos selected
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowPhotoSelector(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmPhotos}
                  disabled={selectedPhotos.length === 0}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Add Selected Photos
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Claims