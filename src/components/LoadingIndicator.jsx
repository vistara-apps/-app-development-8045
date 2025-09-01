import React from 'react'

const LoadingIndicator = ({ 
  type = 'spinner', 
  size = 'md', 
  text = 'Loading...', 
  showText = true,
  className = ''
}) => {
  // Size classes
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  }

  // Render spinner loading indicator
  if (type === 'spinner') {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <div className={`${sizeClasses[size]} border-2 border-primary-200 border-t-primary-600 rounded-full animate-spin`}></div>
        {showText && <span className="ml-2 text-gray-600 font-medium">{text}</span>}
      </div>
    )
  }

  // Render skeleton loading indicator
  if (type === 'skeleton') {
    return (
      <div className={`animate-pulse bg-gray-200 rounded ${className}`}></div>
    )
  }

  // Render progress bar loading indicator
  if (type === 'progress') {
    return (
      <div className={`w-full ${className}`}>
        {showText && <div className="flex justify-between mb-1">
          <span className="text-sm text-gray-600">{text}</span>
          <span className="text-sm text-gray-600">Loading...</span>
        </div>}
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div className="bg-primary-500 h-2.5 rounded-full animate-pulse w-3/4"></div>
        </div>
      </div>
    )
  }

  // Default fallback
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className={`${sizeClasses[size]} border-2 border-primary-200 border-t-primary-600 rounded-full animate-spin`}></div>
      {showText && <span className="ml-2 text-gray-600 font-medium">{text}</span>}
    </div>
  )
}

export default LoadingIndicator

