import React, { useState } from 'react'
import { Check, Trash2, Eye, Tag, AlertCircle, X, Edit, Download, RefreshCw } from 'lucide-react'
import { usePhotos } from '../contexts/PhotoContext'
import LoadingIndicator from './LoadingIndicator'
import AnnotationTool from './AnnotationTool'
import ErrorMessage from './ErrorMessage'

const PhotoGrid = ({ photos, variant = 'preview', onSelect, selectedPhotos = [] }) => {
  const { addAnnotation, deletePhoto, retryAnalysis } = usePhotos()
  const [previewPhoto, setPreviewPhoto] = useState(null)
  const [showAnnotationTool, setShowAnnotationTool] = useState(false)
  const [error, setError] = useState(null)

  const isSelected = (photoId) => selectedPhotos?.includes(photoId)

  const handlePhotoClick = (photo) => {
    if (variant === 'selectable' && onSelect) {
      onSelect(photo.photoId)
    } else {
      setPreviewPhoto(photo)
    }
  }

  const handleAnnotate = () => {
    if (!previewPhoto) return
    setShowAnnotationTool(true)
  }

  const handleSaveAnnotations = (annotations) => {
    if (!previewPhoto) return
    
    try {
      // Save annotations to photo
      addAnnotation(previewPhoto.photoId, annotations)
      setShowAnnotationTool(false)
    } catch (err) {
      setError('Failed to save annotations. Please try again.')
      console.error('Save annotations error:', err)
    }
  }

  const handleDeletePhoto = (photoId, e) => {
    e.stopPropagation()
    if (window.confirm('Are you sure you want to delete this photo?')) {
      deletePhoto(photoId)
      if (previewPhoto?.photoId === photoId) {
        setPreviewPhoto(null)
      }
    }
  }

  const handleRetryAnalysis = (photoId, e) => {
    e.stopPropagation()
    retryAnalysis(photoId)
  }

  const handleDownloadPhoto = () => {
    if (!previewPhoto) return
    
    // Create a temporary link element
    const link = document.createElement('a')
    link.href = previewPhoto.imageUrl
    link.download = previewPhoto.filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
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
                  <LoadingIndicator type="spinner" size="md" text="Analyzing..." className="text-white" />
                </div>
              </div>
            )}

            {/* Error overlay */}
            {photo.analysisError && (
              <div className="absolute top-2 left-2 flex space-x-1">
                <button 
                  className="p-1 bg-red-100 rounded-full"
                  onClick={(e) => handleRetryAnalysis(photo.photoId, e)}
                  title="Retry Analysis"
                >
                  <RefreshCw className="w-4 h-4 text-red-600" />
                </button>
                <div className="p-1 bg-red-100 rounded-full">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                </div>
              </div>
            )}

            {/* Annotation indicator */}
            {photo.annotations && photo.annotations.length > 0 && (
              <div className="absolute top-2 left-2">
                <div className="p-1 bg-blue-100 rounded-full">
                  <Edit className="w-4 h-4 text-blue-600" />
                </div>
              </div>
            )}

            {/* Delete button - only visible on hover */}
            <button
              className="absolute top-2 right-2 p-1 bg-red-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-20"
              onClick={(e) => handleDeletePhoto(photo.photoId, e)}
              title="Delete Photo"
              style={{ display: variant === 'selectable' ? 'none' : 'block' }}
            >
              <Trash2 className="w-4 h-4 text-red-600" />
            </button>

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

      {/* Error Message */}
      {error && (
        <ErrorMessage 
          message={error} 
          className="mt-4" 
          onDismiss={() => setError(null)} 
        />
      )}

      {/* Photo Preview Modal */}
      {previewPhoto && !showAnnotationTool && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-75 flex items-center justify-center p-4">
          <div className="bg-surface rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-medium">{previewPhoto.filename}</h3>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleAnnotate}
                  className="p-2 hover:bg-gray-100 rounded-md text-blue-600"
                  title="Annotate"
                >
                  <Edit className="w-5 h-5" />
                </button>
                <button
                  onClick={handleDownloadPhoto}
                  className="p-2 hover:bg-gray-100 rounded-md text-green-600"
                  title="Download"
                >
                  <Download className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setPreviewPhoto(null)}
                  className="p-2 hover:bg-gray-100 rounded-md"
                  title="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="p-4">
              <div className="relative">
                <img
                  src={previewPhoto.imageUrl}
                  alt={previewPhoto.filename}
                  className="max-w-full max-h-[50vh] mx-auto mb-4 rounded-md"
                />
                
                {/* Retry analysis button for failed analysis */}
                {previewPhoto.analysisError && (
                  <button
                    className="absolute top-2 right-2 p-2 bg-red-100 rounded-md flex items-center space-x-2"
                    onClick={() => retryAnalysis(previewPhoto.photoId)}
                  >
                    <RefreshCw className="w-4 h-4 text-red-600" />
                    <span className="text-sm text-red-600">Retry Analysis</span>
                  </button>
                )}
              </div>
              
              {/* Photo details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="space-y-3">
                  <h4 className="text-lg font-medium text-gray-900">Details</h4>
                  <div className="bg-gray-50 p-4 rounded-md space-y-2">
                    <p><span className="font-medium">Upload Date:</span> {new Date(previewPhoto.uploadTimestamp).toLocaleDateString()}</p>
                    <p><span className="font-medium">File Size:</span> {(previewPhoto.metadata.size / 1024 / 1024).toFixed(2)} MB</p>
                    <p><span className="font-medium">File Type:</span> {previewPhoto.metadata.type}</p>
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
                </div>
                
                <div className="space-y-3">
                  <h4 className="text-lg font-medium text-gray-900">AI Analysis</h4>
                  <div className="bg-gray-50 p-4 rounded-md space-y-3">
                    {previewPhoto.processing ? (
                      <div className="flex items-center justify-center py-4">
                        <LoadingIndicator type="spinner" text="AI analysis in progress..." />
                      </div>
                    ) : previewPhoto.analysisError ? (
                      <div className="text-center py-4">
                        <AlertCircle className="w-8 h-8 text-red-500 mx-auto mb-2" />
                        <p className="text-red-600">Analysis failed</p>
                        <p className="text-sm text-gray-500 mt-1">Please try again</p>
                      </div>
                    ) : (
                      <>
                        {previewPhoto.metadata?.description && (
                          <div>
                            <h5 className="font-medium text-gray-700 mb-1">Description</h5>
                            <p className="text-gray-600">{previewPhoto.metadata.description}</p>
                          </div>
                        )}
                        
                        {previewPhoto.tags && previewPhoto.tags.length > 0 && (
                          <div>
                            <h5 className="font-medium text-gray-700 mb-1">Tags</h5>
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
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Annotation Tool Modal */}
      {showAnnotationTool && previewPhoto && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center">
          <div className="bg-surface rounded-lg max-w-5xl w-full max-h-[90vh] overflow-hidden">
            <AnnotationTool
              imageUrl={previewPhoto.imageUrl}
              initialAnnotations={previewPhoto.annotations || []}
              onSave={handleSaveAnnotations}
              onCancel={() => setShowAnnotationTool(false)}
            />
          </div>
        </div>
      )}
    </>
  )
}

export default PhotoGrid
