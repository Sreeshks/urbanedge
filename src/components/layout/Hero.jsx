import { useState, useEffect } from 'react'

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  const thumbnailImages = [
    '/tumbnails/image1.jpeg',
    '/tumbnails/image2.jpeg',
    '/tumbnails/image3.jpeg',
    '/tumbnails/image4.jpeg',
    '/tumbnails/image5.jpeg',
    '/tumbnails/image6.jpeg',
    '/tumbnails/image7.jpeg',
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

  return (
    <section className="pt-24 pb-12 md:pt-32 md:pb-20 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Discover Premium
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500"> Asian Products</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              Experience the finest selection of authentic Asian goods, from traditional crafts to modern innovations. 
              Quality guaranteed with worldwide shipping.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-4 rounded-full hover:from-red-600 hover:to-orange-600 transition transform hover:scale-105 font-semibold shadow-lg">
                Shop Now
              </button>
              <button className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-8 py-4 rounded-full hover:border-red-500 dark:hover:border-red-400 hover:text-red-500 dark:hover:text-red-400 transition font-semibold">
                View Categories
              </button>
            </div>
          </div>
          <div className="md:w-1/2">
            <div className="relative">
              <div className="w-full h-96 rounded-2xl shadow-2xl overflow-hidden bg-gradient-to-br from-red-500 to-orange-500 p-1">
                <div className="w-full h-full bg-white dark:bg-gray-800 rounded-xl p-4">
                  {/* Rotating Image Gallery */}
                  <div className="relative w-full h-full">
                    {/* Main rotating image */}
                    <div className="w-full h-full rounded-lg overflow-hidden">
                      <img 
                        src={thumbnailImages[currentImageIndex]} 
                        alt={`Premium Asian Product ${currentImageIndex + 1}`}
                        className="w-full h-full object-cover transition-all duration-1000 ease-in-out"
                      />
                    </div>
                    
                    {/* Image indicators */}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                      {thumbnailImages.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            index === currentImageIndex 
                              ? 'bg-white scale-125' 
                              : 'bg-white/50 hover:bg-white/75'
                          }`}
                        />
                      ))}
                    </div>

                    {/* Navigation arrows */}
                    <button
                      onClick={() => setCurrentImageIndex(prev => 
                        prev === 0 ? thumbnailImages.length - 1 : prev - 1
                      )}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 group"
                    >
                      <svg className="w-6 h-6 text-white group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    
                    <button
                      onClick={() => setCurrentImageIndex(prev => 
                        prev === thumbnailImages.length - 1 ? 0 : prev + 1
                      )}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 group"
                    >
                      <svg className="w-6 h-6 text-white group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>

                    {/* Progress bar */}
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
                      <div 
                        className="h-full bg-white transition-all duration-300 ease-linear"
                        style={{ 
                          width: `${((currentImageIndex + 1) / thumbnailImages.length) * 100}%` 
                        }}
                      />
                    </div>
                  </div>
                  
                  {/* Overlay text */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-xl flex items-end pointer-events-none">
                    <div className="p-6 text-white">
                      <div className="text-2xl font-bold mb-1">Premium Collection</div>
                      <div className="text-sm opacity-90">Authentic Asian Products</div>
                    </div>
                  </div>
                </div>
              </div>
             
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero 