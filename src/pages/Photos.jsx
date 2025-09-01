import React, { useState } from 'react'
import { usePhotos } from '../contexts/PhotoContext'
import PhotoGrid from '../components/PhotoGrid'
import FileUpload from '../components/FileUpload'
import TaggingInput from '../components/TaggingInput'
import { Search, Filter, SortAsc } from 'lucide-react'

const Photos = () => {
  const { photos, filterPhotos } = usePhotos()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTags, setSelectedTags] = useState([])
  const [selectedDamageType, setSelectedDamageType] = useState('')
  const [sortBy, setSortBy] = useState('newest')

  // Get unique damage types
  const damageTypes = [...new Set(photos.map(p => p.metadata?.damageType).filter(Boolean))]

  // Filter and sort photos
  const filteredPhotos = filterPhotos({
    damageType: selectedDamageType,
    tags: selectedTags,
  }).filter(photo => 
    photo.filename.toLowerCase().includes(searchTerm.toLowerCase()) ||
    photo.metadata?.description?.toLowerCase().includes(searchTerm.toLowerCase())
  ).sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.uploadTimestamp) - new Date(a.uploadTimestamp)
      case 'oldest':
        return new Date(a.uploadTimestamp) - new Date(b.uploadTimestamp)
      case 'filename':
        return a.filename.localeCompare(b.filename)
      default:
        return 0
    }
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-bold text-text mb-2">Photo Library</h1>
          <p className="text-base leading-7 text-gray-600">
            {photos.length} photos uploaded • {filteredPhotos.length} shown
          </p>
        </div>
        <FileUpload variant="button" />
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search photos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Damage Type Filter */}
          <div className="relative">
            <Filter className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <select
              value={selectedDamageType}
              onChange={(e) => setSelectedDamageType(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none bg-white"
            >
              <option value="">All Damage Types</option>
              {damageTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="relative">
            <SortAsc className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none bg-white"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="filename">Filename A-Z</option>
            </select>
          </div>

          {/* Tag Filter */}
          <div>
            <TaggingInput
              tags={selectedTags}
              onTagsChange={setSelectedTags}
              placeholder="Filter by tags..."
            />
          </div>
        </div>

        {/* Active Filters */}
        {(selectedTags.length > 0 || selectedDamageType || searchTerm) && (
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
            <div className="flex flex-wrap gap-2">
              {searchTerm && (
                <span className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  Search: "{searchTerm}"
                </span>
              )}
              {selectedDamageType && (
                <span className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                  Type: {selectedDamageType}
                </span>
              )}
              {selectedTags.map(tag => (
                <span key={tag} className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                  Tag: {tag}
                </span>
              ))}
            </div>
            <button
              onClick={() => {
                setSearchTerm('')
                setSelectedTags([])
                setSelectedDamageType('')
              }}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Photo Grid */}
      <PhotoGrid photos={filteredPhotos} variant="preview" />
    </div>
  )
}

export default Photos