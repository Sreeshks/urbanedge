import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import EnquiryModal from '../ui/EnquiryModal'

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false)
  const [showScrollIndicator, setShowScrollIndicator] = useState(true)
  const navigate = useNavigate()
  
  const thumbnailImages = [
    '/interiors/image2.png',
    '/interiors/image1.png',
    '/interiors/image4.png',
  ]

  // Auto-rotate images every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === thumbnailImages.length - 1 ? 0 : prevIndex + 1
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [thumbnailImages.length])

  // Handle scroll to hide scroll indicator
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      if (scrollY > 100) { // Hide after scrolling 100px
        setShowScrollIndicator(false)
      } else {
        setShowScrollIndicator(true)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleEnquireClick = () => {
    setIsEnquiryModalOpen(true)
  }

  const handleViewCategoriesClick = () => {
    navigate('/products')
  }

  const handleScrollDown = () => {
    // Smooth scroll to the next section
    const nextSection = document.querySelector('.products-section') || document.querySelector('section:nth-of-type(2)')
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Full-screen background image */}
        {/* Mobile background image */}
        <div className="absolute inset-0 z-0 md:hidden">
          <img 
            src="/tumbnails/mobile/image1.png" 
            alt="Urban Edge Interior Mobile"
            className="w-full h-full object-cover transition-all duration-1000 ease-in-out"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        {/* Desktop/tablet rotating gallery */}
        <div className="absolute inset-0 z-0 hidden md:block">
          <img 
            src={thumbnailImages[currentImageIndex]} 
            alt={`Urban Edge Interior Design ${currentImageIndex + 1}`}
            className="w-full h-full object-cover transition-all duration-1000 ease-in-out"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
                    
        {/* Content overlay - Responsive placement */}
        <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center md:justify-center">
          <div className="flex flex-col items-center md:items-start md:justify-center h-full w-full md:w-2/3 md:max-w-2xl text-center md:text-left pt-24 md:pt-0 md:pl-16">
            <h1 className="text-3xl xs:text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 md:mb-8 leading-tight drop-shadow-lg">
              Urban Edge<br className="hidden xs:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">Interior Designs</span>
            </h1>
            <p className="text-base xs:text-lg md:text-xl text-gray-200 mb-8 md:mb-10 leading-relaxed max-w-md md:max-w-xl drop-shadow-md">
              Transform your space with modern, sophisticated, and functional interior solutions.<br className="hidden xs:inline" />
              We blend creativity and practicality to craft unique environments for urban living.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs sm:max-w-none mx-auto md:mx-0 md:justify-start">
              <button 
                onClick={handleEnquireClick}
                className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-3 md:py-4 rounded-full hover:from-red-600 hover:to-orange-600 transition transform hover:scale-105 font-semibold shadow-lg text-base md:text-lg"
              >
                Enquire
              </button>
              <button 
                onClick={handleViewCategoriesClick}
                className="border-2 border-white text-white px-8 py-3 md:py-4 rounded-full hover:bg-white hover:text-gray-900 transition font-semibold text-base md:text-lg"
              >
                View Categories
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Scroll Down Indicator */}
        <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 md:hidden transition-all duration-500 ${
          showScrollIndicator ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}>
          <button
            onClick={handleScrollDown}
            className="flex flex-col items-center text-white animate-bounce hover:animate-none transition-all duration-300 group"
          >
            <span className="text-xs font-medium mb-2 opacity-80 group-hover:opacity-100">Scroll Down</span>
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
            </div>
            <svg 
              className="w-4 h-4 mt-1 animate-bounce" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </div>

        {/* Desktop Scroll Down Indicator */}
        <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 hidden md:block transition-all duration-500 ${
          showScrollIndicator ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}>
          <button
            onClick={handleScrollDown}
            className="flex flex-col items-center text-white animate-bounce hover:animate-none transition-all duration-300 group"
          >
            <span className="text-sm font-medium mb-2 opacity-80 group-hover:opacity-100">Discover More</span>
            <div className="w-8 h-12 border-2 border-white rounded-full flex justify-center">
              <div className="w-1.5 h-4 bg-white rounded-full mt-3 animate-pulse"></div>
            </div>
            <svg 
              className="w-5 h-5 mt-2 animate-bounce" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </div>

        {/* Image navigation controls - only show on md and up */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20 hidden md:flex">
          <div className="flex items-center bg-white/90 rounded-full shadow-lg px-4 py-2 space-x-3">
            {/* Left arrow */}
            <button
              onClick={() => setCurrentImageIndex(prev => 
                prev === 0 ? thumbnailImages.length - 1 : prev - 1
              )}
              className="p-1 rounded-full hover:bg-gray-200 transition"
            >
              <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            {/* Indicators */}
            <div className="flex items-center space-x-2">
              {thumbnailImages.map((_, index) => (
                <span
                  key={index}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    index === currentImageIndex
                      ? 'w-8 bg-gray-700'
                      : 'w-3 bg-gray-400'
                  }`}
                />
              ))}
            </div>
            {/* Right arrow */}
            <button
              onClick={() => setCurrentImageIndex(prev => 
                prev === thumbnailImages.length - 1 ? 0 : prev + 1
              )}
              className="p-1 rounded-full hover:bg-gray-200 transition"
            >
              <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Progress bar - only show on md and up */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20 z-20 hidden md:block">
          <div 
            className="h-full bg-white transition-all duration-300 ease-linear"
            style={{ 
              width: `${((currentImageIndex + 1) / thumbnailImages.length) * 100}%` 
            }}
          />
        </div>
      </section>

      {/* Enquiry Modal */}
      <EnquiryModal 
        isOpen={isEnquiryModalOpen}
        onClose={() => setIsEnquiryModalOpen(false)}
      />
    </>
  )
}

export default Hero 