import React from 'react'
import { Link } from 'react-router-dom'
import { usePhotos } from '../contexts/PhotoContext'
import { useClaims } from '../contexts/ClaimContext'
import { Upload, Images, FileText, TrendingUp, Clock, DollarSign } from 'lucide-react'

const Dashboard = () => {
  const { photos } = usePhotos()
  const { claims } = useClaims()

  const recentPhotos = photos.slice(-4)
  const recentClaims = claims.slice(-3)

  const stats = [
    {
      title: 'Total Photos',
      value: photos.length,
      icon: Images,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
    },
    {
      title: 'Active Claims',
      value: claims.filter(c => c.status !== 'Completed').length,
      icon: FileText,
      color: 'text-green-600',
      bg: 'bg-green-100',
    },
    {
      title: 'Processing',
      value: photos.filter(p => p.processing).length,
      icon: Clock,
      color: 'text-yellow-600',
      bg: 'bg-yellow-100',
    },
    {
      title: 'Total Value',
      value: `$${photos.reduce((sum, p) => 
        sum + (parseFloat(p.metadata?.estimatedValue?.replace(/[^0-9.]/g, '')) || 0), 0
      ).toFixed(0)}`,
      icon: DollarSign,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-5xl font-bold text-text mb-2">Welcome to ClaimSnap AI</h1>
        <p className="text-base leading-7 text-gray-600">
          Instantly organize and process your insurance photos with AI-powered analysis.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/upload"
          className="card hover:shadow-lg transition-shadow group"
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
          className="card hover:shadow-lg transition-shadow group"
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
          className="card hover:shadow-lg transition-shadow group"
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

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <p className="text-2xl font-semibold text-text">{stat.value}</p>
              </div>
              <div className={`p-3 ${stat.bg} rounded-lg`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Photos */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-text">Recent Photos</h2>
            <Link
              to="/photos"
              className="text-primary-500 hover:text-primary-600 text-sm font-medium"
            >
              View All
            </Link>
          </div>
          
          {recentPhotos.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              {recentPhotos.map((photo) => (
                <div key={photo.photoId} className="group">
                  <div className="aspect-square overflow-hidden rounded-lg mb-2">
                    <img
                      src={photo.imageUrl}
                      alt={photo.filename}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <p className="text-xs text-gray-600 truncate">{photo.filename}</p>
                  {photo.metadata?.damageType && (
                    <p className="text-xs text-primary-600">{photo.metadata.damageType}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Images className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">No photos uploaded yet</p>
            </div>
          )}
        </div>

        {/* Recent Claims */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-text">Recent Claims</h2>
            <Link
              to="/claims"
              className="text-primary-500 hover:text-primary-600 text-sm font-medium"
            >
              View All
            </Link>
          </div>
          
          {recentClaims.length > 0 ? (
            <div className="space-y-3">
              {recentClaims.map((claim) => (
                <div key={claim.claimId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-text">{claim.claimNumber}</p>
                    <p className="text-sm text-gray-600 truncate">{claim.description}</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      claim.status === 'Draft' ? 'bg-yellow-100 text-yellow-800' :
                      claim.status === 'Submitted' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {claim.status}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">
                      {claim.photos.length} photos
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">No claims created yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard