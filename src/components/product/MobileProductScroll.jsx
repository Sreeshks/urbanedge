import { useNavigate } from 'react-router-dom'
import { formatPrice } from '../../utils/formatters'

const MobileProductScroll = ({ products, categoryName }) => {
  const navigate = useNavigate()

  if (!products || products.length === 0) return null

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`)
  }

  return (
    <div className="md:hidden mb-8">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          {categoryName} Products
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Swipe to explore more products
        </p>
      </div>
      
      <div className="relative">
        {/* Horizontal scroll container */}
        <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide snap-x-mandatory scroll-smooth-horizontal">
          {products.map((product) => (
            <div
              key={product._id}
              onClick={() => handleProductClick(product._id)}
              className="flex-shrink-0 w-48 snap-center cursor-pointer group"
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                {/* Product Image */}
                <div className="relative">
                  <img
                    src={product.image || 'https://via.placeholder.com/200x200?text=No+Image'}
                    alt={product.name}
                    className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {/* Badge */}
                  {product.badge && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold shadow-lg">
                      {product.badge}
                    </div>
                  )}
                  {/* Discount Badge */}
                  {product.offerprice && product.offerprice < product.price && (
                    <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold shadow-lg">
                      {Math.round(((product.price - product.offerprice) / product.price) * 100)}% OFF
                    </div>
                  )}
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                </div>
                
                {/* Product Info */}
                <div className="p-3">
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-1 line-clamp-2 group-hover:text-red-500 dark:group-hover:text-red-400 transition-colors">
                    {product.name}
                  </h4>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">
                        {formatPrice(product.offerprice && product.offerprice < product.price ? product.offerprice : product.price)}
                      </span>
                      {product.offerprice && product.offerprice < product.price && (
                        <span className="text-xs text-gray-500 dark:text-gray-400 line-through">
                          {formatPrice(product.price)}
                        </span>
                      )}
                    </div>
                    {/* View Details Icon */}
                    <div className="w-6 h-6 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center group-hover:bg-red-500 group-hover:text-white transition-all duration-300 group-hover:scale-110">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Scroll Indicators */}
        <div className="flex justify-center mt-4 space-x-2">
          {products.slice(0, Math.min(5, products.length)).map((_, index) => (
            <div
              key={index}
              className="w-2 h-2 bg-gray-300 dark:bg-gray-600 rounded-full transition-all duration-300"
            />
          ))}
        </div>
        
        {/* Scroll hint */}
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/90 dark:bg-gray-800/90 rounded-full p-2 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <svg className="w-4 h-4 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  )
}

export default MobileProductScroll 