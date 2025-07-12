import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import ProductCard from '../components/product/ProductCard'
import { useProductData } from '../context/ProductDataContext'
import ProductSkeleton from '../components/product/ProductSkeleton'

const SearchResults = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { products, categories, loading, error } = useProductData()
  const [searchResults, setSearchResults] = useState([])
  const [sort, setSort] = useState('default')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  const query = searchParams.get('q') || ''

  // Search through products
  useEffect(() => {
    if (products.length > 0 && query.trim()) {
      const searchTerm = query.toLowerCase().trim()
      
      const results = products.filter(product => {
        // Search in product name
        const nameMatch = product.name?.toLowerCase().includes(searchTerm)
        
        // Search in category name
        const categoryMatch = product.categoryid?.name?.toLowerCase().includes(searchTerm)
        
        // Search in description
        const descriptionMatch = product.description?.toLowerCase().includes(searchTerm)
        
        return nameMatch || categoryMatch || descriptionMatch
      })
      
      setSearchResults(results)
    } else {
      setSearchResults([])
    }
  }, [products, query])

  // Apply additional filters
  let filteredResults = [...searchResults]
  
  if (minPrice !== '') {
    filteredResults = filteredResults.filter(p => (p.offerprice || p.price) >= Number(minPrice))
  }
  if (maxPrice !== '') {
    filteredResults = filteredResults.filter(p => (p.offerprice || p.price) <= Number(maxPrice))
  }
  
  // Apply sorting
  if (sort === 'price-asc') {
    filteredResults.sort((a, b) => (a.offerprice || a.price) - (b.offerprice || b.price))
  } else if (sort === 'price-desc') {
    filteredResults.sort((a, b) => (b.offerprice || b.price) - (a.offerprice || a.price))
  } else if (sort === 'name-asc') {
    filteredResults.sort((a, b) => a.name.localeCompare(b.name))
  } else if (sort === 'name-desc') {
    filteredResults.sort((a, b) => b.name.localeCompare(a.name))
  }

  if (loading) {
    return (
      <div className="pt-20">
        <div className="container mx-auto px-6">
          <div className="animate-pulse mb-8">
            <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
          </div>
          <ProductSkeleton count={8} />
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

  return (
    <div className="pt-20 bg-gray-50 dark:bg-gray-800 min-h-screen">
      <div className="container mx-auto px-6 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Search Results
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                {query ? `Searching for "${query}"` : 'No search query provided'}
              </p>
            </div>
            <button
              onClick={() => navigate('/products')}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
            >
              View All Products
            </button>
          </div>
          
          {/* Results Summary */}
          <div className="bg-white dark:bg-gray-900 rounded-lg p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {filteredResults.length} {filteredResults.length === 1 ? 'result' : 'results'} found
                {query && ` for "${query}"`}
              </div>
              
              {/* Sort Options */}
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-600 dark:text-gray-400">Sort by:</label>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="default">Relevance</option>
                  <option value="name-asc">Name A-Z</option>
                  <option value="name-desc">Name Z-A</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Results */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar */}
          <aside className="lg:w-64 bg-white dark:bg-gray-900 rounded-xl shadow p-4 h-fit">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Filters</h3>
            
            {/* Price Range Filter */}
            <div className="mb-6">
              <h4 className="text-sm font-medium mb-3 text-gray-900 dark:text-white">Price Range</h4>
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

            {/* Clear Filters */}
            {(minPrice !== '' || maxPrice !== '') && (
              <button
                onClick={() => {
                  setMinPrice('')
                  setMaxPrice('')
                  setSort('default')
                }}
                className="w-full px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition"
              >
                Clear All Filters
              </button>
            )}
          </aside>

          {/* Results Grid */}
          <div className="flex-1">
            {filteredResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredResults.map((product) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto mb-4 text-gray-300 dark:text-gray-600">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No results found
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {query ? `We couldn't find any products matching "${query}"` : 'Please enter a search term'}
                </p>
                <div className="space-x-4">
                  <button
                    onClick={() => navigate('/products')}
                    className="px-6 py-2 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-lg hover:from-red-600 hover:to-orange-600 transition"
                  >
                    View All Products
                  </button>
                  <button
                    onClick={() => navigate('/')}
                    className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                  >
                    Go Home
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchResults 