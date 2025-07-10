import ProductCard from './ProductCard'
import CategoryFilter from '../ui/CategoryFilter'
import { useState } from 'react'

const ProductsSection = ({ products, categories, activeCategory, onCategoryChange, onProductClick }) => {
  const [sort, setSort] = useState('default')
  const [showMobileFilter, setShowMobileFilter] = useState(false)

  // Sort products by price if needed
  let sortedProducts = [...products]
  if (sort === 'price-asc') {
    sortedProducts.sort((a, b) => (a.offerprice || a.price) - (b.offerprice || b.price))
  } else if (sort === 'price-desc') {
    sortedProducts.sort((a, b) => (b.offerprice || b.price) - (a.offerprice || a.price))
  }

  return (
    <div className="flex flex-col md:flex-row md:items-start gap-6">
      {/* Sidebar filter (desktop) */}
      <aside className="hidden md:block w-64 bg-white dark:bg-gray-900 rounded-xl shadow p-4 sticky top-28 h-fit">
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">Category</h3>
          <div className="flex flex-col gap-2">
            {categories && categories.length > 0 && categories.filter(c => c._id !== 'all').map((category) => (
              <button
                key={category._id}
                onClick={() => onCategoryChange(category._id)}
                className={`text-left px-3 py-2 rounded-lg font-medium transition-all ${
                  activeCategory === category._id
                    ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-3">Sort by Price</h3>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => setSort('price-asc')}
              className={`text-left px-3 py-2 rounded-lg font-medium transition-all ${
                sort === 'price-asc'
                  ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              Price: Low to High
            </button>
            <button
              onClick={() => setSort('price-desc')}
              className={`text-left px-3 py-2 rounded-lg font-medium transition-all ${
                sort === 'price-desc'
                  ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              Price: High to Low
            </button>
            <button
              onClick={() => setSort('default')}
              className={`text-left px-3 py-2 rounded-lg font-medium transition-all ${
                sort === 'default'
                  ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              Default
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile filter button */}
      <div className="md:hidden flex justify-end mb-4">
        <button
          onClick={() => setShowMobileFilter(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-lg shadow font-semibold"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707l-7 7V21a1 1 0 01-1.447.894l-4-2A1 1 0 018 19v-7.293l-7-7A1 1 0 011 4V2a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707l-7 7V21a1 1 0 01-1.447.894l-4-2A1 1 0 018 19v-7.293l-7-7A1 1 0 011 4z" /></svg>
          Filter
        </button>
      </div>
      {/* Mobile filter modal */}
      {showMobileFilter && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 w-11/12 max-w-xs mx-auto">
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-3">Category</h3>
              <div className="flex flex-col gap-2">
                {categories && categories.length > 0 && categories.filter(c => c._id !== 'all').map((category) => (
                  <button
                    key={category._id}
                    onClick={() => { onCategoryChange(category._id); setShowMobileFilter(false); }}
                    className={`text-left px-3 py-2 rounded-lg font-medium transition-all ${
                      activeCategory === category._id
                        ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Sort by Price</h3>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => { setSort('price-asc'); setShowMobileFilter(false); }}
                  className={`text-left px-3 py-2 rounded-lg font-medium transition-all ${
                    sort === 'price-asc'
                      ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  Price: Low to High
                </button>
                <button
                  onClick={() => { setSort('price-desc'); setShowMobileFilter(false); }}
                  className={`text-left px-3 py-2 rounded-lg font-medium transition-all ${
                    sort === 'price-desc'
                      ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  Price: High to Low
                </button>
                <button
                  onClick={() => { setSort('default'); setShowMobileFilter(false); }}
                  className={`text-left px-3 py-2 rounded-lg font-medium transition-all ${
                    sort === 'default'
                      ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  Default
                </button>
              </div>
            </div>
            <button
              onClick={() => setShowMobileFilter(false)}
              className="mt-6 w-full py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Products Grid */}
      <section className="flex-1 py-8 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              All Products
            </h2>
            <div className="text-gray-600 dark:text-gray-400">
              {sortedProducts.length} products found
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {Array.isArray(sortedProducts) && sortedProducts.length > 0 ? (
              sortedProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onProductClick={onProductClick}
                />
              ))
            ) : (
              <div className="col-span-full text-center text-gray-500">No products available.</div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProductsSection 