import { useState } from 'react'
import ProductCard from './ProductCard'
import MobileProductScroll from './MobileProductScroll'

const ProductsSection = ({ products, categories, activeCategory, onCategoryChange }) => {
  const [sort, setSort] = useState('default')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [search, setSearch] = useState('')
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)

  // Filter and sort products
  let filteredProducts = [...products]
  if (minPrice !== '') {
    filteredProducts = filteredProducts.filter((p) => (p.offerprice || p.price) >= Number(minPrice))
  }
  if (maxPrice !== '') {
    filteredProducts = filteredProducts.filter((p) => (p.offerprice || p.price) <= Number(maxPrice))
  }
  if (activeCategory !== 'all') {
    filteredProducts = filteredProducts.filter(
      (product) => {
        const catId = typeof product.categoryid === 'object' ? product.categoryid?._id : product.categoryid
        return catId === activeCategory
      }
    )
  }
  if (search.trim() !== '') {
    filteredProducts = filteredProducts.filter((product) =>
      product.name.toLowerCase().includes(search.trim().toLowerCase())
    )
  }
  if (sort === 'price-asc') {
    filteredProducts.sort((a, b) => (a.offerprice || a.price) - (b.offerprice || b.price))
  } else if (sort === 'price-desc') {
    filteredProducts.sort((a, b) => (b.offerprice || b.price) - (a.offerprice || a.price))
  }

  const currentCategory = categories?.find((cat) => cat._id === activeCategory)
  const categoryName = currentCategory?.name || 'All Collections'

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Category Pills Header (Desktop & Mobile) */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">
              Curated Furniture & Decor
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {activeCategory === 'all' ? 'All Collections' : categoryName}
            </h2>
          </div>

          {/* Quick Search & Sort Bar */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter by name..."
                className="pl-9 pr-8 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 w-44 sm:w-56 shadow-sm"
              />
              <svg className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
                >
                  ✕
                </button>
              )}
            </div>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-3.5 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm cursor-pointer"
            >
              <option value="default">Featured Sorting</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>

            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="md:hidden px-3.5 py-2 bg-blue-600 text-white rounded-2xl text-xs font-bold flex items-center gap-1.5 shadow-md"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Category Horizontal Scroll Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none pt-2">
          <button
            onClick={() => onCategoryChange('all')}
            className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 scale-102'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-300'
            }`}
          >
            All Collections ({products?.length || 0})
          </button>

          {categories &&
            categories
              .filter((c) => c._id !== 'all')
              .map((category) => {
                const count = products.filter((p) => {
                  const catId = typeof p.categoryid === 'object' ? p.categoryid?._id : p.categoryid
                  return catId === category._id
                }).length
                const isActive = activeCategory === category._id

                return (
                  <button
                    key={category._id}
                    onClick={() => onCategoryChange(category._id)}
                    className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 scale-102'
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-300'
                    }`}
                  >
                    <span>{category.name}</span>
                    {count > 0 && (
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                          isActive ? 'bg-white/25 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300'
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                )
              })}
        </div>
      </div>

      {/* Main Grid Layout with Filter Sidebar */}
      <div className="flex flex-col md:flex-row items-start gap-8">
        {/* Desktop Sidebar Filter Card */}
        <aside className="hidden md:block w-72 bg-white dark:bg-slate-800/90 rounded-3xl p-6 border border-slate-200/70 dark:border-slate-700/60 shadow-sm sticky top-28 space-y-6 flex-shrink-0">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              Price Range
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] font-bold text-slate-400 block mb-1">Min (₹)</label>
                <input
                  type="number"
                  min="0"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="0"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-white outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 block mb-1">Max (₹)</label>
                <input
                  type="number"
                  min="0"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="100000"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-white outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {(minPrice || maxPrice) && (
              <button
                onClick={() => {
                  setMinPrice('')
                  setMaxPrice('')
                }}
                className="mt-2 text-xs font-bold text-rose-600 hover:underline"
              >
                Reset Price Filter
              </button>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              Quick Filter
            </h3>
            <div className="space-y-1.5">
              {[
                { label: 'Under ₹15,000', max: 15000 },
                { label: '₹15,000 - ₹35,000', min: 15000, max: 35000 },
                { label: 'Above ₹35,000', min: 35000 },
              ].map((range, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setMinPrice(range.min ? range.min.toString() : '')
                    setMaxPrice(range.max ? range.max.toString() : '')
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700/50 hover:text-blue-600 transition"
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Mobile Filter Modal */}
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end md:hidden animate-fadeIn">
            <div className="bg-white dark:bg-slate-900 w-full rounded-t-3xl p-6 space-y-5 animate-slideUp">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Filter Catalog</h3>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1 text-slate-400 hover:text-slate-600"
                >
                  ✕
                </button>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 block mb-2">Price Range (₹)</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="Min ₹"
                    className="px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs"
                  />
                  <input
                    type="number"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="Max ₹"
                    className="px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs"
                  />
                </div>
              </div>

              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-3 bg-blue-600 text-white font-bold text-xs rounded-xl shadow"
              >
                Apply Filters ({filteredProducts.length} Results)
              </button>
            </div>
          </div>
        )}

        {/* Product Cards Grid */}
        <div className="flex-1 w-full">
          {filteredProducts.length === 0 ? (
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-12 text-center border border-slate-200/70 dark:border-slate-700/60 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto mb-4 text-2xl">
                🛋️
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">No products found</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
                No items match your selected filters. Try choosing another category or clearing the search query.
              </p>
              <button
                onClick={() => {
                  onCategoryChange('all')
                  setSearch('')
                  setMinPrice('')
                  setMaxPrice('')
                }}
                className="mt-5 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow transition"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductsSection