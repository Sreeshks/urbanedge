import ProductCard from './ProductCard'
import MobileProductScroll from './MobileProductScroll'
import { useState } from 'react'

const ProductsSection = ({ products, categories, activeCategory, onCategoryChange }) => {
  const [sort, setSort] = useState('default')
  const [showMobileFilter, setShowMobileFilter] = useState(false)
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [search, setSearch] = useState('')
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)

  // Filter and sort products
  let filteredProducts = [...products]
  if (minPrice !== '') {
    filteredProducts = filteredProducts.filter(p => (p.offerprice || p.price) >= Number(minPrice))
  }
  if (maxPrice !== '') {
    filteredProducts = filteredProducts.filter(p => (p.offerprice || p.price) <= Number(maxPrice))
  }
  if (activeCategory !== 'all') {
    filteredProducts = filteredProducts.filter(product => product.categoryid && product.categoryid._id === activeCategory)
  }
  if (search.trim() !== '') {
    filteredProducts = filteredProducts.filter(product => product.name.toLowerCase().includes(search.trim().toLowerCase()))
  }
  if (sort === 'price-asc') {
    filteredProducts.sort((a, b) => (a.offerprice || a.price) - (b.offerprice || b.price))
  } else if (sort === 'price-desc') {
    filteredProducts.sort((a, b) => (b.offerprice || b.price) - (a.offerprice || a.price))
  }

  // Get current category name for mobile scroll
  const currentCategory = categories?.find(cat => cat._id === activeCategory)
  const categoryName = currentCategory?.name || 'All'

  return (
    <div className="flex flex-col md:flex-row md:items-start gap-6">
      {/* Sidebar filter (desktop) */}
      <aside className="hidden md:block w-64 bg-white dark:bg-gray-900 rounded-xl shadow p-4 sticky top-28 h-fit">
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Category</h3>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => onCategoryChange('all')}
              className={`text-left px-3 py-2 rounded-lg font-medium transition-all ${
                activeCategory === 'all'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg glare-hover'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              All
            </button>
            {categories && categories.length > 0 && categories.filter(c => c._id !== 'all').map((category) => (
              <button
                key={category._id}
                onClick={() => onCategoryChange(category._id)}
                className={`text-left px-3 py-2 rounded-lg font-medium transition-all ${
                  activeCategory === category._id
                    ? 'bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg glare-hover'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Price Range</h3>
          <div className="flex gap-2 items-center">
            <input
              type="number"
              min="0"
              value={minPrice}
              onChange={e => setMinPrice(e.target.value)}
              placeholder="Min"
              className="w-20 px-2 py-1 rounded border border-gray-300 dark:bg-gray-800 dark:border-gray-700 text-sm"
            />
            <span className="text-gray-500">-</span>
            <input
              type="number"
              min="0"
              value={maxPrice}
              onChange={e => setMaxPrice(e.target.value)}
              placeholder="Max"
              className="w-20 px-2 py-1 rounded border border-gray-300 dark:bg-gray-800 dark:border-gray-700 text-sm"
            />
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Sort by Price</h3>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => setSort('price-asc')}
              className={`text-left px-3 py-2 rounded-lg font-medium transition-all ${
                sort === 'price-asc'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg glare-hover'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              Price: Low to High
            </button>
            <button
              onClick={() => setSort('price-desc')}
              className={`text-left px-3 py-2 rounded-lg font-medium transition-all ${
                sort === 'price-desc'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg glare-hover'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              Price: High to Low
            </button>
            <button
              onClick={() => setSort('default')}
              className={`text-left px-3 py-2 rounded-lg font-medium transition-all ${
                sort === 'default'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg glare-hover'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              Default
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile filter panel (collapsible) */}
      <div className="md:hidden mb-4">
        {/* Only the filter icon next to heading triggers this panel, so no icon here */}
        {mobileFilterOpen && (
          <div className="mt-4 bg-white dark:bg-gray-900 rounded-xl shadow p-4 relative">
            {/* Close button at top right */}
            <button
              onClick={() => setMobileFilterOpen(false)}
              className="absolute top-2 right-2 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none"
              aria-label="Close Filters"
            >
              <svg className="w-5 h-5 text-gray-700 dark:text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Category</h3>
              <div className="flex flex-wrap gap-2">
                {categories && categories.length > 0 && (
                  <div className="flex flex-wrap justify-center gap-2 mt-2">
                    <button
                      onClick={() => onCategoryChange('all')}
                      className={`px-4 py-2 rounded-full font-medium transition-all text-sm ${
                        activeCategory === 'all'
                          ? 'bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg glare-hover'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                    >
                      All
                    </button>
                    {categories.filter(c => c._id !== 'all').map((category) => (
                      <button
                        key={category._id}
                        onClick={() => onCategoryChange(category._id)}
                        className={`px-3 py-2 rounded-lg font-medium transition-all ${
                          activeCategory === category._id
                            ? 'bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg glare-hover'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Price Range</h3>
              <div className="flex gap-2 items-center">
                <input
                  type="number"
                  min="0"
                  value={minPrice}
                  onChange={e => setMinPrice(e.target.value)}
                  placeholder="Min"
                  className="w-20 px-2 py-1 rounded border border-gray-300 dark:bg-gray-800 dark:border-gray-700 text-sm"
                />
                <span className="text-gray-500">-</span>
                <input
                  type="number"
                  min="0"
                  value={maxPrice}
                  onChange={e => setMaxPrice(e.target.value)}
                  placeholder="Max"
                  className="w-20 px-2 py-1 rounded border border-gray-300 dark:bg-gray-800 dark:border-gray-700 text-sm"
                />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Sort by Price</h3>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => setSort('price-asc')}
                  className={`text-left px-3 py-2 rounded-lg font-medium transition-all ${
                    sort === 'price-asc'
                      ? 'bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg glare-hover'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  Price: Low to High
                </button>
                <button
                  onClick={() => setSort('price-desc')}
                  className={`text-left px-3 py-2 rounded-lg font-medium transition-all ${
                    sort === 'price-desc'
                      ? 'bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg glare-hover'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  Price: High to Low
                </button>
                <button
                  onClick={() => setSort('default')}
                  className={`text-left px-3 py-2 rounded-lg font-medium transition-all ${
                    sort === 'default'
                      ? 'bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg glare-hover'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  Default
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Products Grid */}
      <section className="flex-1 pt-0 md:pt-8 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
            {/* Mobile: Filter icon to the left of heading */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(v => !v)}
                className="md:hidden p-0 m-0 focus:outline-none"
                aria-label="Show Filters"
              >
                <svg className="w-6 h-6 text-black dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16" />
                  <circle cx="8" cy="6" r="2" fill="currentColor" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 12h10" />
                  <circle cx="16" cy="12" r="2" fill="currentColor" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18h12" />
                  <circle cx="12" cy="18" r="2" fill="currentColor" />
                </svg>
              </button>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white flex-1">All Products</h2>
            </div>
            {/* Mobile: Category filter below heading */}
            <div className="block md:hidden mb-4">
              {categories && categories.length > 0 && (
                <div className="flex flex-wrap justify-center gap-2 mt-2">
                  <button
                    onClick={() => onCategoryChange('all')}
                    className={`px-4 py-2 rounded-full font-medium transition-all text-sm ${
                      activeCategory === 'all'
                        ? 'bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg glare-hover'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    All
                  </button>
                  {categories.filter(c => c._id !== 'all').map((category) => (
                    <button
                      key={category._id}
                      onClick={() => onCategoryChange(category._id)}
                      className={`px-4 py-2 rounded-full font-medium transition-all text-sm ${
                        activeCategory === category._id
                          ? 'bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg glare-hover'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {/* Search bar: only show on md and up */}
            <div className="hidden md:flex flex-1 justify-end">
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full sm:w-64 px-4 py-2 rounded-lg border border-gray-300 dark:bg-gray-800 dark:border-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            <div className="text-gray-600 dark:text-gray-400 sm:ml-4">
              {filteredProducts.length} products found
            </div>
          </div>

          {/* Mobile Horizontal Product Scroll */}
          <MobileProductScroll 
            products={filteredProducts.slice(0, 10)} // Show first 10 products in scroll
            categoryName={categoryName}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {Array.isArray(filteredProducts) && filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
              <ProductCard
                  key={product._id}
                product={product}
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