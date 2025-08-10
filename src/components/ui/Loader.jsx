import { useState, useEffect } from 'react'

const Loader = ({ onLoadingComplete }) => {
  const [isVisible, setIsVisible] = useState(true)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    // Start animation after a short delay
    const timer = setTimeout(() => {
      setIsAnimating(true)
    }, 500)

    // Hide loader after animation completes
    const hideTimer = setTimeout(() => {
      setIsVisible(false)
      onLoadingComplete?.()
    }, 3000)

    return () => {
      clearTimeout(timer)   
      clearTimeout(hideTimer)
    }
  }, [onLoadingComplete])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-white via-blue-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-opacity duration-1000">
      <div className="text-center">
        {/* Logo with enhanced animation */}
        <div className={`mb-8 transition-all duration-1000 ease-out ${
          isAnimating ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
        }`}>
          <img
            src="/logo/logo.jpeg"
            alt="SS Interior Logo"
            className={`w-32 h-32 md:w-40 md:h-40 rounded-full shadow-2xl mx-auto border-4 border-blue-100 dark:border-gray-700 ${
              isAnimating ? 'logo-glow' : ''
            }`}
          />
        </div>
        
        {/* Company name with enhanced animation */}
        <h1 className={`text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-3 transition-all duration-1000 delay-300 ${
          isAnimating ? 'opacity-100 translate-y-0 text-slide-up' : 'opacity-0 translate-y-4'
        }`}>
         Urban Edge Interiors
        </h1>
        
        {/* Tagline with enhanced animation */}
        <p className={`text-gray-600 dark:text-gray-300 text-lg font-medium transition-all duration-1000 delay-500 ${
          isAnimating ? 'opacity-100 translate-y-0 text-slide-up' : 'opacity-0 translate-y-4'
        }`}>
          Transforming Spaces, Creating Dreams
        </p>
        
        {/* Enhanced loading dots */}
        <div className={`flex justify-center space-x-3 mt-8 transition-all duration-1000 delay-700 ${
          isAnimating ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full animate-bounce shadow-lg"></div>
          <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full animate-bounce shadow-lg" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full animate-bounce shadow-lg" style={{ animationDelay: '0.2s' }}></div>
        </div>
        
        {/* Progress bar */}
        <div className={`w-48 h-1 bg-gray-200 dark:bg-gray-700 rounded-full mt-6 mx-auto overflow-hidden transition-all duration-1000 delay-1000 ${
          isAnimating ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  )
}

export default Loader 