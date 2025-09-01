import React, { useState } from 'react'
import { Check, Trash2, Eye, Tag, AlertCircle } from 'lucide-react'

const PhotoGrid = ({ photos, variant = 'preview', onSelect, selectedPhotos = [] }) => {
  const [previewPhoto, setPreviewPhoto] = useState(null)

  const isSelected = (photoId) => selectedPhotos.includes(photoId)

  const handlePhotoClick = (photo) => {
    if (variant === 'selectable' && onSelect) {
      onSelect(photo.photoId)
    } else {
      setPreviewPhoto(photo)
    }
  }

  if (photos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <Eye className="w-8 h-8 text-gray-400" />
        </div>
        <p className="text-gray-500">No photos uploaded yet</p>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {photos.map((photo) => (
          <div
            key={photo.photoId}
            className={`
              relative group cursor-pointer bg-surface rounded-lg overflow-hidden shadow-card
              transition-all duration-200 hover:shadow-lg
              ${variant === 'selectable' && isSelected(photo.photoId) ? 'ring-2 ring-primary-500' : ''}
            `}
            onClick={() => handlePhotoClick(photo)}
          >
            {/* Selection indicator */}
            {variant === 'selectable' && (
              <div className={`
                absolute top-2 right-2 z-10 w-6 h-6 rounded-full border-2 transition-all
                ${isSelected(photo.photoId) 
                  ? 'bg-primary-500 border-primary-500' 
                  : 'bg-white border-gray-300 group-hover:border-primary-500'
                }
              `}>
                {isSelected(photo.photoId) && (
                  <Check className="w-4 h-4 text-white m-0.5" />
                )}
              </div>
            )}

            {/* Photo */}
            <div className="aspect-square overflow-hidden">
              <img
                src={photo.imageUrl}
                alt={photo.filename}
                className="w-full h-full object-cover transition-transform group-hover:scale-105"
              />
            </div>

            {/* Processing overlay */}
            {photo.processing && (
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="animate-spin w-6 h-6 border-2 border-white border-t-transparent rounded-full mx-auto mb-2"></div>
                  <p className="text-sm">Analyzing...</p>
                </div>
              </div>
            )}

            {/* Error overlay */}
            {photo.analysisError && (
              <div className="absolute top-2 left-2">
                <AlertCircle className="w-5 h-5 text-red-500" />
              </div>
            )}

            {/* Photo info */}
            <div className="p-4">
              <h3 className="font-medium text-sm text-gray-900 truncate mb-2">
                {photo.filename}
              </h3>
              
              {/* Tags */}
              {photo.tags && photo.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-2">
                  {photo.tags.slice(0, 2).map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2 py-1 text-xs bg-primary-100 text-primary-600 rounded"
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                  {photo.tags.length > 2 && (
                    <span className="text-xs text-gray-500">
                      +{photo.tags.length - 2} more
                    </span>
                  )}
                </div>
              )}

              {/* Damage type */}
              {photo.metadata?.damageType && (
                <div className="text-xs text-gray-600">
                  <span className="font-medium">Type:</span> {photo.metadata.damageType}
                </div>
              )}

              {/* Estimated value */}
              {photo.metadata?.estimatedValue && (
                <div className="text-xs text-gray-600">
                  <span className="font-medium">Est.:</span> {photo.metadata.estimatedValue}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Photo Preview Modal */}
      {previewPhoto && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-75 flex items-center justify-center p-4">
          <div className="bg-surface rounded-lg max-w-4xl max-h-full overflow-auto">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-medium">{previewPhoto.filename}</h3>
              <button
                onClick={() => setPreviewPhoto(null)}
                className="p-2 hover:bg-gray-100 rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-4">
              <img
                src={previewPhoto.imageUrl}
                alt={previewPhoto.filename}
                className="max-w-full max-h-96 mx-auto mb-4"
              />
              
              {/* Photo details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-medium mb-2">Details</h4>
                  <p><span className="font-medium">Upload:</span> {new Date(previewPhoto.uploadTimestamp).toLocaleDateString()}</p>
                  <p><span className="font-medium">Size:</span> {(previewPhoto.metadata.size / 1024 / 1024).toFixed(2)} MB</p>
                  {previewPhoto.metadata?.damageType && (
                    <p><span className="font-medium">Damage Type:</span> {previewPhoto.metadata.damageType}</p>
                  )}
                  {previewPhoto.metadata?.severity && (
                    <p><span className="font-medium">Severity:</span> {previewPhoto.metadata.severity}</p>
                  )}
                  {previewPhoto.metadata?.estimatedValue && (
                    <p><span className="font-medium">Estimated Value:</span> {previewPhoto.metadata.estimatedValue}</p>
                  )}
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">AI Analysis</h4>
                  {previewPhoto.metadata?.description && (
                    <p className="mb-2">{previewPhoto.metadata.description}</p>
                  )}
                  {previewPhoto.tags && previewPhoto.tags.length > 0 && (
                    <div>
                      <span className="font-medium">Tags:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {previewPhoto.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center px-2 py-1 text-xs bg-primary-100 text-primary-600 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default PhotoGrid