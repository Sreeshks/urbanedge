import { formatPrice } from '../../utils/formatters'
import { useNavigate } from 'react-router-dom'

const ProductCard = ({ product }) => {
  const navigate = useNavigate()
  
  if (!product) return null
  const {
    _id,
    name = 'Bespoke Item',
    price = 0,
    offerprice = null,
    image = '',
    badge = '',
    categoryid = {},
    stock = 0,
  } = product

  // Determine display price and savings
  const displayPrice = offerprice && offerprice < price ? offerprice : price
  const showOriginal = offerprice && offerprice < price
  const discount = showOriginal ? Math.round(((price - offerprice) / price) * 100) : null
  const savings = showOriginal ? price - offerprice : 0

  const categoryName = typeof categoryid === 'object' ? categoryid?.name : ''

  const handleProductClick = () => {
    navigate(`/product/${_id}`)
  }

  return (
    <div
      onClick={handleProductClick}
      className="group bg-white dark:bg-slate-800/90 rounded-3xl overflow-hidden border border-slate-200/70 dark:border-slate-700/60 shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col cursor-pointer"
    >
      {/* Image Container with Badges */}
      <div className="relative aspect-square w-full bg-slate-100 dark:bg-slate-900/60 overflow-hidden">
        <img
          src={image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80'}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          {discount ? (
            <span className="px-2.5 py-1 rounded-full bg-emerald-500 text-white text-[11px] font-extrabold shadow-md">
              {discount}% OFF
            </span>
          ) : badge ? (
            <span className="px-2.5 py-1 rounded-full bg-blue-600 text-white text-[11px] font-extrabold shadow-md">
              {badge}
            </span>
          ) : (
            <span></span>
          )}

          {categoryName && (
            <span className="px-2.5 py-1 rounded-full bg-slate-900/70 backdrop-blur-md text-white text-[10px] font-semibold border border-white/10">
              {categoryName}
            </span>
          )}
        </div>

        {/* Quick View Button on Hover */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          <div className="w-full py-2.5 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md text-slate-900 dark:text-white font-bold text-xs shadow-lg text-center flex items-center justify-center gap-1.5 border border-slate-200/60 dark:border-slate-700/60">
            <span>View Full Details</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-3">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
            {name}
          </h3>
        </div>

        {/* Pricing and Stock Row */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-end justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg sm:text-xl font-black text-blue-700 dark:text-blue-400">
                {formatPrice(displayPrice)}
              </span>
              {showOriginal && (
                <span className="text-xs text-slate-400 line-through font-medium">
                  {formatPrice(price)}
                </span>
              )}
            </div>

            {savings > 0 && (
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 block mt-0.5">
                Save {formatPrice(savings)}
              </span>
            )}
          </div>

          <div className="text-right">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <span className={`w-1.5 h-1.5 rounded-full ${stock > 0 ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
              {stock > 0 ? 'In Stock' : 'Custom Order'}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductCard