import React from 'react'
import { Link } from 'react-router-dom'
import { usePhotos } from '../contexts/PhotoContext'
import { useClaims } from '../contexts/ClaimContext'
import { 
  Upload, 
  Images, 
  FileText, 
  TrendingUp, 
  Clock, 
  DollarSign, 
  ChevronRight,
  AlertTriangle,
  CheckCircle,
  PlusCircle
} from 'lucide-react'
import LoadingIndicator from '../components/LoadingIndicator'

const Dashboard = () => {
  const { photos } = usePhotos()
  const { claims } = useClaims()

  const recentPhotos = photos.slice(-4)
  const recentClaims = claims.slice(-3)
  const processingPhotos = photos.filter(p => p.processing)
  const errorPhotos = photos.filter(p => p.analysisError)

  const stats = [
    {
      title: 'Total Photos',
      value: photos.length,
      icon: Images,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
      link: '/photos',
      linkText: 'View Library'
    },
    {
      title: 'Active Claims',
      value: claims.filter(c => c.status !== 'Completed').length,
      icon: FileText,
      color: 'text-green-600',
      bg: 'bg-green-100',
      link: '/claims',
      linkText: 'Manage Claims'
    },
    {
      title: 'Processing',
      value: processingPhotos.length,
      icon: Clock,
      color: 'text-yellow-600',
      bg: 'bg-yellow-100',
      link: processingPhotos.length > 0 ? '/photos' : null,
      linkText: 'View Progress'
    },
    {
      title: 'Total Value',
      value: `$${photos.reduce((sum, p) => 
        sum + (parseFloat(p.metadata?.estimatedValue?.replace(/[^0-9.]/g, '')) || 0), 0
      ).toFixed(0)}`,
      icon: DollarSign,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
      link: null,
      linkText: null
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center md:text-left">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-text mb-3">Welcome to ClaimSnap AI</h1>
        <p className="text-base md:text-lg leading-7 text-gray-600 max-w-3xl">
          Instantly organize and process your insurance photos with AI-powered analysis.
        </p>
      </div>

      {/* Processing Status Alert */}
      {processingPhotos.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start space-x-3">
          <div className="flex-shrink-0">
            <Clock className="w-5 h-5 text-yellow-500" />
          </div>
          <div>
            <h3 className="font-medium text-yellow-800">Processing in progress</h3>
            <p className="text-sm text-yellow-700 mt-1">
              {processingPhotos.length} {processingPhotos.length === 1 ? 'photo is' : 'photos are'} currently being analyzed by AI.
            </p>
            <div className="mt-2">
              <LoadingIndicator type="progress" text="AI Analysis" />
            </div>
          </div>
        </div>
      )}

      {/* Error Alert */}
      {errorPhotos.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3">
          <div className="flex-shrink-0">
            <AlertTriangle className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <h3 className="font-medium text-red-800">Analysis failed</h3>
            <p className="text-sm text-red-700 mt-1">
              {errorPhotos.length} {errorPhotos.length === 1 ? 'photo' : 'photos'} could not be analyzed. Please retry or check your connection.
            </p>
            <div className="mt-2">
              <Link to="/photos" className="text-sm font-medium text-red-700 hover:text-red-800 inline-flex items-center">
                View affected photos
                <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <Link
            to="/upload"
            className="card hover:shadow-lg transition-shadow group border border-gray-100"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-primary-100 rounded-lg">
                <Upload className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-semibold text-text group-hover:text-primary-600">
                  Upload Photos
                </h3>
                <p className="text-sm text-gray-600">
                  Start by uploading your insurance photos
                </p>
              </div>
            </div>
          </Link>

          <Link
            to="/photos"
            className="card hover:shadow-lg transition-shadow group border border-gray-100"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <Images className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-text group-hover:text-primary-600">
                  Browse Library
                </h3>
                <p className="text-sm text-gray-600">
                  View and manage your photo collection
                </p>
              </div>
            </div>
          </Link>

          <Link
            to="/claims"
            className="card hover:shadow-lg transition-shadow group border border-gray-100"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-text group-hover:text-primary-600">
                  Manage Claims
                </h3>
                <p className="text-sm text-gray-600">
                  Create and organize insurance claims
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="card border border-gray-100 hover:border-gray-200 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <div className={`p-3 ${stat.bg} rounded-lg`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <p className="text-sm text-gray-600">{stat.title}</p>
              </div>
              <p className="text-2xl font-semibold text-text mb-2">{stat.value}</p>
              {stat.link && (
                <Link to={stat.link} className="text-xs text-primary-600 hover:text-primary-700 font-medium inline-flex items-center">
                  {stat.linkText}
                  <ChevronRight className="w-3 h-3 ml-1" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Photos */}
          <div className="card border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Recent Photos</h3>
              <Link
                to="/photos"
                className="text-primary-500 hover:text-primary-600 text-sm font-medium inline-flex items-center"
              >
                View All
                <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
            
            {recentPhotos.length > 0 ? (
              <div className="grid grid-cols-2 gap-4">
                {recentPhotos.map((photo) => (
                  <div key={photo.photoId} className="group">
                    <div className="aspect-square overflow-hidden rounded-lg mb-2 border border-gray-200">
                      <img
                        src={photo.imageUrl}
                        alt={photo.filename}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      {photo.processing && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                          <LoadingIndicator type="spinner" size="sm" text="Analyzing..." className="text-white" />
                        </div>
                      )}
                      {photo.analysisError && (
                        <div className="absolute top-2 right-2">
                          <div className="p-1 bg-red-100 rounded-full">
                            <AlertTriangle className="w-4 h-4 text-red-600" />
                          </div>
                        </div>
                      )}
                      {photo.analysisComplete && !photo.analysisError && (
                        <div className="absolute top-2 right-2">
                          <div className="p-1 bg-green-100 rounded-full">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          </div>
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-gray-600 truncate">{photo.filename}</p>
                    {photo.metadata?.damageType && (
                      <p className="text-xs text-primary-600">{photo.metadata.damageType}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 bg-gray-50 rounded-lg">
                <Images className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500 mb-3">No photos uploaded yet</p>
                <Link to="/upload" className="btn-primary inline-flex items-center text-sm py-2">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Photos
                </Link>
              </div>
            )}
          </div>

          {/* Recent Claims */}
          <div className="card border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Recent Claims</h3>
              <Link
                to="/claims"
                className="text-primary-500 hover:text-primary-600 text-sm font-medium inline-flex items-center"
              >
                View All
                <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
            
            {recentClaims.length > 0 ? (
              <div className="space-y-3">
                {recentClaims.map((claim) => (
                  <div key={claim.claimId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
                    <div>
                      <p className="font-medium text-gray-900">{claim.claimNumber}</p>
                      <p className="text-sm text-gray-600 truncate max-w-xs">{claim.description}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(claim.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        claim.status === 'Draft' ? 'bg-yellow-100 text-yellow-800' :
                        claim.status === 'Submitted' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {claim.status}
                      </span>
                      <p className="text-xs text-gray-500 mt-2">
                        {claim.photos.length} {claim.photos.length === 1 ? 'photo' : 'photos'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 bg-gray-50 rounded-lg">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500 mb-3">No claims created yet</p>
                <Link to="/claims" className="btn-primary inline-flex items-center text-sm py-2">
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Create Claim
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
