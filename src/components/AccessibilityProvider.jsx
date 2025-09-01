import React, { createContext, useContext, useState, useEffect } from 'react'

// Create context
const AccessibilityContext = createContext()

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext)
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider')
  }
  return context
}

export const AccessibilityProvider = ({ children }) => {
  const [highContrast, setHighContrast] = useState(false)
  const [largeText, setLargeText] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [keyboardFocusVisible, setKeyboardFocusVisible] = useState(true)

  // Check for user's system preferences on mount
  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(prefersReducedMotion.matches)

    // Listen for changes in reduced motion preference
    const handleReducedMotionChange = (e) => setReducedMotion(e.matches)
    prefersReducedMotion.addEventListener('change', handleReducedMotionChange)

    // Check for high contrast preference
    const prefersHighContrast = window.matchMedia('(prefers-contrast: more)')
    setHighContrast(prefersHighContrast.matches)

    // Listen for changes in high contrast preference
    const handleHighContrastChange = (e) => setHighContrast(e.matches)
    prefersHighContrast.addEventListener('change', handleHighContrastChange)

    // Add event listeners to detect keyboard navigation
    const handleKeyDown = (e) => {
      if (e.key === 'Tab') {
        setKeyboardFocusVisible(true)
      }
    }

    const handleMouseDown = () => {
      setKeyboardFocusVisible(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('mousedown', handleMouseDown)

    // Cleanup
    return () => {
      prefersReducedMotion.removeEventListener('change', handleReducedMotionChange)
      prefersHighContrast.removeEventListener('change', handleHighContrastChange)
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('mousedown', handleMouseDown)
    }
  }, [])

  // Apply accessibility settings to the document
  useEffect(() => {
    // Apply high contrast
    if (highContrast) {
      document.documentElement.classList.add('high-contrast')
    } else {
      document.documentElement.classList.remove('high-contrast')
    }

    // Apply large text
    if (largeText) {
      document.documentElement.classList.add('large-text')
    } else {
      document.documentElement.classList.remove('large-text')
    }

    // Apply reduced motion
    if (reducedMotion) {
      document.documentElement.classList.add('reduced-motion')
    } else {
      document.documentElement.classList.remove('reduced-motion')
    }

    // Apply keyboard focus styles
    if (keyboardFocusVisible) {
      document.documentElement.classList.add('keyboard-focus')
    } else {
      document.documentElement.classList.remove('keyboard-focus')
    }
  }, [highContrast, largeText, reducedMotion, keyboardFocusVisible])

  // Toggle functions
  const toggleHighContrast = () => setHighContrast(prev => !prev)
  const toggleLargeText = () => setLargeText(prev => !prev)
  const toggleReducedMotion = () => setReducedMotion(prev => !prev)

  // Skip to content function
  const skipToContent = () => {
    const mainContent = document.getElementById('main-content')
    if (mainContent) {
      mainContent.focus()
      mainContent.scrollIntoView()
    }
  }

  return (
    <AccessibilityContext.Provider
      value={{
        highContrast,
        largeText,
        reducedMotion,
        keyboardFocusVisible,
        toggleHighContrast,
        toggleLargeText,
        toggleReducedMotion,
        skipToContent
      }}
    >
      {/* Skip to content link - only visible when focused */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:p-4 focus:bg-primary-500 focus:text-white focus:rounded-md"
        onClick={(e) => {
          e.preventDefault()
          skipToContent()
        }}
      >
        Skip to content
      </a>
      {children}
    </AccessibilityContext.Provider>
  )
}

export default AccessibilityProvider

