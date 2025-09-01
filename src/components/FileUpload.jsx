import React, { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, Image, X } from 'lucide-react'
import { usePhotos } from '../contexts/PhotoContext'

const FileUpload = ({ variant = 'dropzone' }) => {
  const { uploadPhoto, loading } = usePhotos()

  const onDrop = useCallback((acceptedFiles) => {
    acceptedFiles.forEach(uploadPhoto)
  }, [uploadPhoto])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.bmp', '.webp']
    },
    multiple: true,
  })

  if (variant === 'button') {
    return (
      <div {...getRootProps()}>
        <input {...getInputProps()} />
        <button 
          className="btn-primary flex items-center space-x-2"
          disabled={loading}
        >
          <Upload className="w-4 h-4" />
          <span>{loading ? 'Uploading...' : 'Upload Photos'}</span>
        </button>
      </div>
    )
  }

  return (
    <div
      {...getRootProps()}
      className={`
        border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer
        transition-colors duration-200
        ${isDragActive ? 'border-primary-500 bg-primary-50' : 'hover:border-gray-400'}
        ${loading ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      <input {...getInputProps()} />
      <div className="space-y-4">
        <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
          <Image className="w-8 h-8 text-gray-400" />
        </div>
        
        {isDragActive ? (
          <p className="text-lg font-medium text-primary-600">
            Drop the photos here...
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
  )
}

export default FileUpload