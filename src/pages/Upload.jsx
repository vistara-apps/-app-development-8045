import React from 'react'
import { usePhotos } from '../contexts/PhotoContext'
import FileUpload from '../components/FileUpload'
import PhotoGrid from '../components/PhotoGrid'

const Upload = () => {
  const { photos, loading } = usePhotos()
  const recentUploads = photos.slice(-8) // Show last 8 uploads

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-5xl font-bold text-text mb-2">Upload Photos</h1>
        <p className="text-base leading-7 text-gray-600">
          Upload your insurance photos and let our AI automatically analyze and tag them.
        </p>
      </div>

      {/* Upload Area */}
      <div className="card">
        <FileUpload variant="dropzone" />
      </div>

      {/* Processing Status */}
      {loading && (
        <div className="card bg-blue-50 border border-blue-200">
          <div className="flex items-center space-x-3">
            <div className="animate-spin w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full"></div>
            <p className="text-blue-700 font-medium">
              Processing photos with AI analysis...
            </p>
          </div>
        </div>
      )}

      {/* Recent Uploads */}
      {recentUploads.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold text-text mb-4">Recent Uploads</h2>
          <PhotoGrid photos={recentUploads} variant="preview" />
        </div>
      )}

      {/* Upload Tips */}
      <div className="card bg-gray-50">
        <h3 className="text-lg font-semibold text-text mb-3">Upload Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
          <div>
            <h4 className="font-medium text-text mb-2">Best Practices</h4>
            <ul className="space-y-1">
              <li>• Take clear, well-lit photos</li>
              <li>• Include multiple angles of damage</li>
              <li>• Capture both close-up and wide shots</li>
              <li>• Ensure photos are in focus</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-text mb-2">AI Analysis</h4>
            <ul className="space-y-1">
              <li>• Automatically detects damage types</li>
              <li>• Estimates repair costs</li>
              <li>• Suggests relevant tags</li>
              <li>• Identifies severity levels</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Upload