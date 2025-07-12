import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { formatPrice, formatRating, formatReviews } from '../utils/formatters'
import { useProductData } from '../context/ProductDataContext'

const ProductDetail = () => {
  const { productId } = useParams()
  const navigate = useNavigate()
  const { products, loading, error } = useProductData()
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [product, setProduct] = useState(null)

  useEffect(() => {
    if (products.length > 0 && productId) {
      const foundProduct = products.find(p => p._id === productId)
      if (foundProduct) {
        setProduct(foundProduct)
      } else {
        // Product not found, redirect to products page
        navigate('/products')
      }
    }
  }, [products, productId, navigate])

  if (loading) {
    return (
      <div className="pt-20">
        <div className="container mx-auto px-6">
          <div className="animate-pulse">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="w-full h-96 bg-gray-300 dark:bg-gray-700 rounded-lg"></div>
                <div className="flex space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-20 h-20 bg-gray-300 dark:bg-gray-700 rounded-lg"></div>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
                <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
                <div className="h-12 bg-gray-300 dark:bg-gray-700 rounded w-1/3"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-5/6"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="pt-20">
        <div className="container mx-auto px-6 text-center">
          <div className="text-red-500 text-lg">{error}</div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="pt-20">
        <div className="container mx-auto px-6 text-center">
          <div className="text-gray-600 dark:text-gray-300 text-lg">Product not found</div>
        </div>
      </div>
    )
  }

  // Prepare all images (main image + secondary images)
  const allImages = [product.image, ...(product.secondary_images || [])].filter(Boolean)
  
  // Determine which price to show
  const displayPrice = product.offerprice && product.offerprice < product.price ? product.offerprice : product.price
  const showOriginal = product.offerprice && product.offerprice < product.price
  const discount = showOriginal ? Math.round(((product.price - product.offerprice) / product.price) * 100) : null

  return (
    <div className="pt-20 bg-white dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
            <li>
              <button 
                onClick={() => navigate('/')}
                className="hover:text-red-500 dark:hover:text-red-400 transition"
              >
                Home
              </button>
            </li>
            <li>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </li>
            <li>
              <button 
                onClick={() => navigate('/products')}
                className="hover:text-red-500 dark:hover:text-red-400 transition"
              >
                Products
              </button>
            </li>
            <li>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </li>
            <li>
              <button 
                onClick={() => navigate(`/products?category=${product.categoryid?._id}`)}
                className="hover:text-red-500 dark:hover:text-red-400 transition"
              >
                {product.categoryid?.name || 'Category'}
              </button>
            </li>
            <li>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </li>
            <li className="text-gray-900 dark:text-white font-medium">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative">
              <img
                src={allImages[selectedImageIndex] || 'https://via.placeholder.com/600x600?text=No+Image'}
                alt={`${product.name} - Image ${selectedImageIndex + 1}`}
                className="w-full h-96 md:h-[500px] object-cover rounded-lg shadow-lg"
              />
              {product.badge && (
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {product.badge}
                </div>
              )}
              {showOriginal && (
                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {discount}% OFF
                </div>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {allImages.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto pb-2">
                {allImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImageIndex === index
                        ? 'border-red-500 shadow-lg'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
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
          <div className="space-y-6">
            {/* Product Title */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {product.name}
              </h1>
              {product.categoryid && (
                <p className="text-gray-600 dark:text-gray-400">
                  Category: <span className="font-medium">{product.categoryid.name}</span>
                </p>
              )}
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(product.rating || 0) ? 'text-yellow-400' : 'text-gray-300'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-gray-600 dark:text-gray-400">
                {formatRating(product.rating || 0)} ({formatReviews(product.reviews || 0)} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="space-y-2">
              <div className="flex items-center gap-4">
                <span className="text-4xl font-bold text-gray-900 dark:text-white">
                  {formatPrice(displayPrice)}
                </span>
                {showOriginal && (
                  <span className="text-2xl text-gray-500 dark:text-gray-400 line-through">
                    {formatPrice(product.price)}
                  </span>
                )}
              </div>
              {discount && (
                <div className="flex items-center gap-2">
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {discount}% OFF
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    You save {formatPrice(product.price - product.offerprice)}
                  </span>
                </div>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${(product.stock || 0) > 0 ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className={`text-sm font-medium ${(product.stock || 0) > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {(product.stock || 0) > 0 ? 'In Stock' : 'Out of Stock'}
              </span>
              {(product.stock || 0) > 0 && (
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  ({product.stock} available)
                </span>
              )}
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Description</h3>
              <div className="prose prose-gray dark:prose-invert max-w-none">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {product.description || 'No description available for this product.'}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4 pt-4">
              <button className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-4 px-6 rounded-lg hover:from-red-600 hover:to-orange-600 transition font-semibold text-lg shadow-lg">
                Enquire About This Product
              </button>
              <button 
                onClick={() => navigate('/products')}
                className="w-full border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-3 px-6 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition font-medium"
              >
                View All Products
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail 