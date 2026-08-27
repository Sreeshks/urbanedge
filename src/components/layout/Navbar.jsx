import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDarkMode } from '../../hooks/useDarkMode'
import EnquiryModal from '../ui/EnquiryModal'
import { useProductData } from '../../context/ProductDataContext'

const Navbar = () => {
  const { darkMode, toggleDarkMode } = useDarkMode()
  const [searchQuery, setSearchQuery] = useState('')
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const location = useLocation()
  const { categories, products } = useProductData()
  const navigate = useNavigate()
  const categoryDropdownRef = useRef(null)

  const isActive = (path) => location.pathname === path

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(e.target)) {
        setIsCategoryDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Search suggestions
  const getSearchSuggestions = () => {
    if (!searchQuery.trim()) return []
    const query = searchQuery.toLowerCase().trim()
    const suggestions = []
    
    // Category suggestions
    const categorySuggestions = (categories || [])
      .filter((c) => c._id !== 'all' && c.name && c.name.toLowerCase().includes(query))
      .slice(0, 3)
      .map((cat) => ({ ...cat, type: 'category' }))
    
    // Product suggestions
    const productSuggestions = (products || [])
      .filter((p) => p.name && p.name.toLowerCase().includes(query))
      .slice(0, 4)
      .map((prod) => ({ ...prod, type: 'product' }))
    
    suggestions.push(...categorySuggestions, ...productSuggestions)
    return suggestions.slice(0, 6)
  }

  const searchSuggestions = getSearchSuggestions()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
      setShowSuggestions(false)
    }
  }

  const handleSuggestionClick = (suggestion) => {
    if (suggestion.type === 'category') {
      navigate(`/products?category=${suggestion._id}`)
    } else if (suggestion.type === 'product') {
      navigate(`/product/${suggestion._id}`)
    }
    setSearchQuery('')
    setShowSuggestions(false)
  }

  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 w-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-md z-50 border-b border-gray-200 dark:border-gray-800 transition-colors duration-200">
        <div className="container mx-auto px-4 py-2.5 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2.5" onClick={closeMobileMenu}>
            <div className="w-9 h-9 rounded-xl overflow-hidden shadow ring-1 ring-gray-200 dark:ring-gray-700 flex items-center justify-center">
              <img 
                src="/logo/logo.jpeg" 
                alt="Urban Edge Interior Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="hidden sm:block text-xl font-bold text-gray-800 dark:text-white tracking-tight">
              Urban edge interior
            </span>
          </Link>

          {/* Mobile Search Bar */}
          <div className="flex-1 flex md:hidden items-center justify-center relative px-2">
            <form onSubmit={handleSearch} className="w-full max-w-xs">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setShowSuggestions(true)
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  placeholder="Search products..."
                  className="w-full pl-8 pr-3 py-1.5 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white placeholder-gray-500 text-xs"
                />
                <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-gray-400">
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </form>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-md mx-6 relative">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setShowSuggestions(true)
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  placeholder="Search for products or categories..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white placeholder-gray-500 text-sm transition"
                />

                {/* Suggestions Dropdown */}
                {showSuggestions && searchQuery && searchSuggestions.length > 0 && (
                  <div className="absolute left-0 right-0 top-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl mt-1 z-50 max-h-64 overflow-y-auto p-1.5 animate-scaleUp">
                    {searchSuggestions.map((suggestion) => (
                      <button
                        key={`${suggestion.type}-${suggestion._id}`}
                        type="button"
                        onMouseDown={() => handleSuggestionClick(suggestion)}
                        className="flex items-center space-x-3 w-full p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl text-left cursor-pointer transition"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-gray-800 dark:text-gray-200 truncate">
                            {suggestion.name}
                          </div>
                          <div className="text-xs text-gray-400 capitalize">
                            {suggestion.type === 'category' ? 'Category' : 'Product'}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </form>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/"
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold transition ${
                isActive('/')
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                  : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <span>Home</span>
            </Link>

            <Link
              to="/products"
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold transition ${
                isActive('/products')
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                  : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <span>Products</span>
            </Link>

            {/* Categories Dropdown */}
            <div className="relative" ref={categoryDropdownRef}>
              <button
                type="button"
                onClick={() => setIsCategoryDropdownOpen((v) => !v)}
                className={`flex items-center space-x-1 px-3 py-1.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
                  isCategoryDropdownOpen
                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                    : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <span>Categories</span>
                <svg className="w-4 h-4 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {isCategoryDropdownOpen && categories && categories.length > 0 && (
                <div className="absolute left-0 mt-2 w-52 bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 py-2 z-50 animate-scaleUp">
                  {categories
                    .filter((c) => c._id !== 'all')
                    .map((category) => (
                      <Link
                        key={category._id}
                        to={`/products?category=${category._id}`}
                        className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg mx-1 transition font-medium"
                        onClick={() => setIsCategoryDropdownOpen(false)}
                      >
                        {category.name}
                      </Link>
                    ))}
                </div>
              )}
            </div>

            <Link
              to="/about"
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold transition ${
                isActive('/about')
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                  : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <span>About</span>
            </Link>

            <button
              onClick={() => setIsEnquiryModalOpen(true)}
              className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-4 py-2 rounded-xl hover:from-blue-600 hover:to-blue-800 glare-hover transition font-bold text-sm shadow cursor-pointer"
            >
              Enquire Now
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition cursor-pointer"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4 space-y-3 animate-slideUp">
            <Link
              to="/"
              onClick={closeMobileMenu}
              className="block py-2 text-base font-semibold text-gray-800 dark:text-gray-200"
            >
              Home
            </Link>
            <Link
              to="/products"
              onClick={closeMobileMenu}
              className="block py-2 text-base font-semibold text-gray-800 dark:text-gray-200"
            >
              Products
            </Link>
            <Link
              to="/about"
              onClick={closeMobileMenu}
              className="block py-2 text-base font-semibold text-gray-800 dark:text-gray-200"
            >
              About
            </Link>
            <div className="pt-2 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <button
                onClick={() => {
                  setIsEnquiryModalOpen(true)
                  closeMobileMenu()
                }}
                className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow"
              >
                Enquire Now
              </button>
              <button
                onClick={toggleDarkMode}
                className="p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800"
              >
                {darkMode ? '☀️ Light' : '🌙 Dark'}
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={isEnquiryModalOpen}
        onClose={() => setIsEnquiryModalOpen(false)}
      />
    </>
  )
}

export default Navbar