import React, { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, Image, X, AlertCircle } from 'lucide-react'
import { usePhotos } from '../contexts/PhotoContext'
import LoadingIndicator from './LoadingIndicator'
import ErrorMessage from './ErrorMessage'
import SuccessMessage from './SuccessMessage'

const FileUpload = ({ variant = 'dropzone' }) => {
  const { uploadPhoto, loading, uploadProgress } = usePhotos()
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length === 0) return
    
    // Reset states
    setError(null)
    setSuccess(null)
    
    try {
      acceptedFiles.forEach(uploadPhoto)
      
      // Show success message after upload
      if (acceptedFiles.length > 0) {
        setSuccess(`Successfully queued ${acceptedFiles.length} ${acceptedFiles.length === 1 ? 'photo' : 'photos'} for processing`)
        
        // Auto-hide success message after 5 seconds
        setTimeout(() => setSuccess(null), 5000)
      }
    } catch (err) {
      setError('Failed to upload photos. Please try again.')
      console.error('Upload error:', err)
    }
  }, [uploadPhoto])

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.bmp', '.webp']
    },
    multiple: true,
    disabled: loading
  })

  if (variant === 'button') {
    return (
      <div>
        <div {...getRootProps()}>
          <input {...getInputProps()} />
          <button 
            className="btn-primary flex items-center space-x-2"
            disabled={loading}
          >
            {loading ? (
              <LoadingIndicator type="spinner" size="sm" text="Uploading..." showText={false} />
            ) : (
              <Upload className="w-4 h-4" />
            )}
            <span>{loading ? 'Uploading...' : 'Upload Photos'}</span>
          </button>
        </div>
        
        {error && (
          <ErrorMessage 
            message={error} 
            className="mt-2" 
            onDismiss={() => setError(null)} 
          />
        )}
        
        {success && (
          <SuccessMessage 
            message={success} 
            className="mt-2" 
            onDismiss={() => setSuccess(null)} 
          />
        )}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-lg p-8 text-center cursor-pointer
          transition-colors duration-200
          ${isDragActive && !isDragReject ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-gray-400'}
          ${isDragReject ? 'border-red-500 bg-red-50' : ''}
          ${loading ? 'opacity-75 cursor-not-allowed' : ''}
        `}
      >
        <input {...getInputProps()} />
        <div className="space-y-4">
          {loading ? (
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
              <LoadingIndicator type="spinner" size="md" showText={false} />
            </div>
          ) : (
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
              {isDragReject ? (
                <AlertCircle className="w-8 h-8 text-red-500" />
              ) : (
                <Image className="w-8 h-8 text-gray-400" />
              )}
            </div>
          )}
          
          {isDragActive && !isDragReject ? (
            <p className="text-lg font-medium text-primary-600">
              Drop the photos here...
            </p>
          ) : isDragReject ? (
            <p className="text-lg font-medium text-red-600">
              File type not supported
            </p>
          ) : (
            <div>
              <p className="text-lg font-medium text-gray-900">
                {loading ? 'Processing photos...' : 'Drop photos here or click to upload'}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Supports JPEG, PNG, GIF, BMP, WebP formats
              </p>
            </div>
          )}
          
          {!loading && (
            <button className="btn-primary">
              Choose Files
            </button>
          )}
        </div>
      </div>
      
      {loading && uploadProgress > 0 && (
        <LoadingIndicator 
          type="progress" 
          text={`Uploading ${uploadProgress}%`} 
        />
      )}
      
      {error && (
        <ErrorMessage 
          message={error} 
          onDismiss={() => setError(null)} 
        />
      )}
      
      {success && (
        <SuccessMessage 
          message={success} 
          onDismiss={() => setSuccess(null)} 
        />
      )}
    </div>
  )
}

export default FileUpload
