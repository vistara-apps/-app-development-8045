import React, { createContext, useContext, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { analyzeImage } from '../services/openai'

const PhotoContext = createContext()

export const usePhotos = () => {
  const context = useContext(PhotoContext)
  if (!context) {
    throw new Error('usePhotos must be used within a PhotoProvider')
  }
  return context
}

export const PhotoProvider = ({ children }) => {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(false)

  const uploadPhoto = async (file) => {
    setLoading(true)
    try {
      // Create object URL for preview
      const imageUrl = URL.createObjectURL(file)
      
      // Create initial photo object
      const photo = {
        photoId: uuidv4(),
        filename: file.name,
        imageUrl,
        uploadTimestamp: new Date().toISOString(),
        tags: [],
        metadata: {
          size: file.size,
          type: file.type,
        },
        processing: true,
      }

      // Add photo to state immediately
      setPhotos(prev => [...prev, photo])

      // Analyze image with OpenAI
      try {
        const analysis = await analyzeImage(imageUrl)
        
        // Update photo with AI analysis
        setPhotos(prev => prev.map(p => 
          p.photoId === photo.photoId 
            ? {
                ...p,
                tags: analysis.tags,
                metadata: {
                  ...p.metadata,
                  damageType: analysis.damageType,
                  severity: analysis.severity,
                  description: analysis.description,
                  estimatedValue: analysis.estimatedValue,
                },
                processing: false,
              }
            : p
        ))
      } catch (error) {
        console.error('AI analysis failed:', error)
        // Update photo to show analysis failed
        setPhotos(prev => prev.map(p => 
          p.photoId === photo.photoId 
            ? { ...p, processing: false, analysisError: true }
            : p
        ))
      }
    } catch (error) {
      console.error('Upload failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const deletePhoto = (photoId) => {
    setPhotos(prev => {
      const photo = prev.find(p => p.photoId === photoId)
      if (photo?.imageUrl) {
        URL.revokeObjectURL(photo.imageUrl)
      }
      return prev.filter(p => p.photoId !== photoId)
    })
  }

  const addAnnotation = (photoId, annotation) => {
    setPhotos(prev => prev.map(p => 
      p.photoId === photoId 
        ? {
            ...p,
            annotations: [...(p.annotations || []), annotation]
          }
        : p
    ))
  }

  const filterPhotos = (filters) => {
    return photos.filter(photo => {
      if (filters.damageType && photo.metadata?.damageType !== filters.damageType) {
        return false
      }
      if (filters.tags && filters.tags.length > 0) {
        const photoTags = photo.tags.map(tag => tag.toLowerCase())
        return filters.tags.some(tag => 
          photoTags.some(photoTag => photoTag.includes(tag.toLowerCase()))
        )
      }
      return true
    })
  }

  return (
    <PhotoContext.Provider value={{
      photos,
      loading,
      uploadPhoto,
      deletePhoto,
      addAnnotation,
      filterPhotos,
    }}>
      {children}
    </PhotoContext.Provider>
  )
}