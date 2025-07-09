import { formatPrice, formatRating, formatReviews } from '../../utils/formatters'

const ProductModal = ({ product, isOpen, onClose }) => {
  if (!isOpen || !product) return null

  // Defensive destructuring with fallbacks
  const {
    name = 'No Name',
    image = 'https://via.placeholder.com/400x400?text=No+Image',
    rating = 0,
    reviews = 0,
    price = 0,
    originalPrice = 0,
    offerprice = null,
    badge = '',
    description = '',
  } = product

  // Determine which price to show
  const displayPrice = offerprice && offerprice < price ? offerprice : price
  const showOriginal = offerprice && offerprice < price
  const discount = showOriginal ? Math.round(((price - offerprice) / price) * 100) : null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{name}</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <img
            src={image}
            alt={name}
            className="w-full h-64 object-cover rounded-lg mb-4"
          />
          <div className="flex items-center mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-5 h-5 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-gray-600 dark:text-gray-400 ml-2">
              {formatRating(rating)} ({formatReviews(reviews)} reviews)
            </span>
          </div>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl font-bold text-gray-900 dark:text-white">
              {formatPrice(displayPrice)}
            </span>
            {showOriginal && (
              <span className="text-lg text-gray-500 dark:text-gray-400 line-through">
                {formatPrice(price)}
              </span>
            )}
            {discount && (
              <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                {discount}% OFF
              </span>
            )}
          </div>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}

export default ProductModal 