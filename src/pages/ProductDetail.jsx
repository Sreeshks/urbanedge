import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { formatPrice } from '../utils/formatters'
import { useProductData } from '../context/ProductDataContext'
import EnquiryModal from '../components/ui/EnquiryModal'

const ProductDetail = () => {
  const { productId } = useParams()
  const navigate = useNavigate()
  const { products, loading, error } = useProductData()
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [product, setProduct] = useState(null)
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false)

  useEffect(() => {
    if (products.length > 0 && productId) {
      const foundProduct = products.find((p) => p._id === productId)
      if (foundProduct) {
        setProduct(foundProduct)
        setSelectedImageIndex(0)
      } else {
        navigate('/products')
      }
    }
  }, [products, productId, navigate])

  if (loading) {
    return (
      <div className="pt-24 pb-16 min-h-screen bg-white dark:bg-gray-900">
        <div className="container mx-auto px-6">
          <div className="animate-pulse grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="w-full h-96 bg-gray-200 dark:bg-gray-800 rounded-2xl"></div>
              <div className="flex space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-20 h-20 bg-gray-200 dark:bg-gray-800 rounded-xl"></div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded-xl w-3/4"></div>
              <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded-xl w-1/2"></div>
              <div className="h-12 bg-gray-200 dark:bg-gray-800 rounded-xl w-1/3"></div>
              <div className="h-20 bg-gray-200 dark:bg-gray-800 rounded-xl w-full"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="pt-28 pb-16 min-h-screen bg-white dark:bg-gray-900">
        <div className="container mx-auto px-6 text-center">
          <div className="text-red-500 text-lg">{error}</div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="pt-28 pb-16 min-h-screen bg-white dark:bg-gray-900">
        <div className="container mx-auto px-6 text-center">
          <div className="text-gray-600 dark:text-gray-300 text-lg">Product not found</div>
        </div>
      </div>
    )
  }

  // Prepare all images
  const allImages = [product.image, ...(product.secondary_images || [])].filter(Boolean)

  // Determine pricing and discount
  const displayPrice =
    product.offerprice && product.offerprice < product.price ? product.offerprice : product.price
  const showOriginal = product.offerprice && product.offerprice < product.price
  const discount = showOriginal ? Math.round(((product.price - product.offerprice) / product.price) * 100) : null

  return (
    <div className="pt-24 pb-16 bg-white dark:bg-gray-900 min-h-screen transition-colors duration-300">
      <div className="container mx-auto px-6">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            <li>
              <button
                onClick={() => navigate('/')}
                className="hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer"
              >
                Home
              </button>
            </li>
            <li>
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </li>
            <li>
              <button
                onClick={() => navigate('/products')}
                className="hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer"
              >
                Products
              </button>
            </li>
            <li>
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </li>
            {product.categoryid && (
              <>
                <li>
                  <button
                    onClick={() =>
                      navigate(
                        `/products?category=${
                          typeof product.categoryid === 'object' ? product.categoryid._id : product.categoryid
                        }`
                      )
                    }
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer"
                  >
                    {typeof product.categoryid === 'object' ? product.categoryid.name : 'Category'}
                  </button>
                </li>
                <li>
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </li>
              </>
            )}
            <li className="text-gray-900 dark:text-white font-bold truncate max-w-xs">{product.name}</li>
          </ol>
        </nav>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative w-full h-80 sm:h-96 md:h-[480px] flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-3xl overflow-hidden shadow-md border border-gray-200/70 dark:border-gray-700">
              <img
                src={allImages[selectedImageIndex] || 'https://via.placeholder.com/600x600?text=No+Image'}
                alt={`${product.name} - Image ${selectedImageIndex + 1}`}
                className="object-cover w-full h-full"
              />
              {product.badge && (
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow">
                  {product.badge}
                </div>
              )}
              {showOriginal && (
                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow">
                  {discount}% OFF
                </div>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {allImages.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {allImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                      selectedImageIndex === index
                        ? 'border-blue-600 shadow-md scale-102'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Product Title */}
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white mb-2 leading-tight">
                  {product.name}
                </h1>
                {product.categoryid && (
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Category: <span className="font-semibold text-gray-800 dark:text-gray-200">{typeof product.categoryid === 'object' ? product.categoryid.name : ''}</span>
                  </p>
                )}
              </div>

              {/* Price */}
              <div className="space-y-2 p-4 bg-gray-50 dark:bg-gray-800/60 rounded-2xl border border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <span className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
                    {formatPrice(displayPrice)}
                  </span>
                  {showOriginal && (
                    <span className="text-xl text-gray-400 dark:text-gray-500 line-through font-medium">
                      {formatPrice(product.price)}
                    </span>
                  )}
                </div>
                {discount && (
                  <div className="flex items-center gap-2">
                    <span className="bg-green-500 text-white px-2.5 py-0.5 rounded-full text-xs font-bold">
                      {discount}% OFF
                    </span>
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      You save {formatPrice(product.price - product.offerprice)}
                    </span>
                  </div>
                )}
              </div>

              {/* Stock Status */}
              <div className="flex items-center space-x-2">
                <div
                  className={`w-2.5 h-2.5 rounded-full ${
                    (product.stock || 0) > 0 ? 'bg-green-500' : 'bg-red-500'
                  }`}
                ></div>
                <span
                  className={`text-sm font-semibold ${
                    (product.stock || 0) > 0
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {(product.stock || 0) > 0 ? 'In Stock' : 'Out of Stock'}
                </span>
                {(product.stock || 0) > 0 && (
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    ({product.stock} available)
                  </span>
                )}
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h3 className="text-base font-bold text-gray-900 dark:text-white">Description</h3>
                <div className="prose prose-gray dark:prose-invert max-w-none">
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {product.description || 'No description available for this product.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-6 border-t border-gray-100 dark:border-gray-800">
              <button
                className="w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white py-3.5 px-6 rounded-2xl hover:from-blue-600 hover:to-blue-800 glare-hover transition font-bold text-base shadow-lg cursor-pointer"
                onClick={() => setIsEnquiryOpen(true)}
              >
                Enquire About This Product
              </button>
              <button
                onClick={() => navigate('/products')}
                className="w-full border-2 border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 py-3 px-6 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800 transition font-semibold text-sm cursor-pointer"
              >
                View All Products
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        product={product}
      />
    </div>
  )
}

export default ProductDetail