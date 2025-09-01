import React, { createContext, useContext, useState, useCallback } from 'react'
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
  const [uploadProgress, setUploadProgress] = useState(0)
  const [error, setError] = useState(null)
  const [processingQueue, setProcessingQueue] = useState([])

  // Simulate upload progress for demo purposes
  const simulateUploadProgress = useCallback(() => {
    setUploadProgress(0)
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 10
      })
    }, 300)
    
    return () => clearInterval(interval)
  }, [])

  const uploadPhoto = async (file) => {
    setLoading(true)
    setError(null)
    
    // Start upload progress simulation
    const clearProgressInterval = simulateUploadProgress()
    
    try {
      // Create object URL for preview
      const imageUrl = URL.createObjectURL(file)
      
      // Create initial photo object
      const photoId = uuidv4()
      const photo = {
        photoId,
        filename: file.name,
        imageUrl,
        uploadTimestamp: new Date().toISOString(),
        tags: [],
        metadata: {
          size: file.size,
          type: file.type,
        },
        processing: true,
        uploadProgress: 0,
      }

      // Add photo to state immediately
      setPhotos(prev => [...prev, photo])
      
      // Add to processing queue
      setProcessingQueue(prev => [...prev, photoId])

      // Simulate network delay for demo purposes
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Clear upload progress interval
      clearProgressInterval()
      setUploadProgress(100)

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
                analysisComplete: true,
              }
            : p
        ))
      } catch (error) {
        console.error('AI analysis failed:', error)
        setError('AI analysis failed. The photo was uploaded but could not be analyzed.')
        
        // Update photo to show analysis failed
        setPhotos(prev => prev.map(p => 
          p.photoId === photo.photoId 
            ? { 
                ...p, 
                processing: false, 
                analysisError: true,
                errorMessage: 'AI analysis failed'
              }
            : p
        ))
      } finally {
        // Remove from processing queue
        setProcessingQueue(prev => prev.filter(id => id !== photoId))
      }
    } catch (error) {
      console.error('Upload failed:', error)
      setError('Failed to upload photo. Please try again.')
      clearProgressInterval()
    } finally {
      // Only set loading to false if no more photos are processing
      if (processingQueue.length <= 1) {
        setLoading(false)
      }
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

  const updateAnnotation = (photoId, annotationId, updates) => {
    setPhotos(prev => prev.map(p => 
      p.photoId === photoId 
        ? {
            ...p,
            annotations: p.annotations?.map(a => 
              a.id === annotationId ? { ...a, ...updates } : a
            ) || []
          }
        : p
    ))
  }

  const deleteAnnotation = (photoId, annotationId) => {
    setPhotos(prev => prev.map(p => 
      p.photoId === photoId 
        ? {
            ...p,
            annotations: p.annotations?.filter(a => a.id !== annotationId) || []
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

  const retryAnalysis = async (photoId) => {
    const photo = photos.find(p => p.photoId === photoId)
    if (!photo) return
    
    setPhotos(prev => prev.map(p => 
      p.photoId === photoId 
        ? { ...p, processing: true, analysisError: false }
        : p
    ))
    
    try {
      const analysis = await analyzeImage(photo.imageUrl)
      
      setPhotos(prev => prev.map(p => 
        p.photoId === photoId 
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
              analysisError: false,
              analysisComplete: true,
            }
          : p
      ))
    } catch (error) {
      console.error('Retry analysis failed:', error)
      setPhotos(prev => prev.map(p => 
        p.photoId === photoId 
          ? { ...p, processing: false, analysisError: true }
          : p
      ))
    }
  }

  return (
    <PhotoContext.Provider value={{
      photos,
      loading,
      uploadProgress,
      error,
      uploadPhoto,
      deletePhoto,
      addAnnotation,
      updateAnnotation,
      deleteAnnotation,
      filterPhotos,
      retryAnalysis,
      processingQueue,
    }}>
      {children}
    </PhotoContext.Provider>
  )
}
