import ProductCard from './ProductCard'
import CategoryFilter from '../ui/CategoryFilter'

const ProductsSection = ({ products, categories, activeCategory, onCategoryChange, onProductClick }) => {
  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(product => product.categoryid && product.categoryid._id === activeCategory)

  // Debug: log data
  console.log('ProductsSection categories:', categories)
  console.log('ProductsSection products:', products)
  console.log('ProductsSection filteredProducts:', filteredProducts)

  return (
    <>
      {/* Categories */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">Shop by Category</h2>
          {Array.isArray(categories) && categories.length > 0 ? (
            <CategoryFilter 
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={onCategoryChange}
            />
          ) : (
            <div className="text-center text-gray-500">No categories available.</div>
          )}
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              {activeCategory === 'all' ? 'All Products' : categories.find(c => c._id === activeCategory)?.name}
            </h2>
            <div className="text-gray-600 dark:text-gray-400">
              {Array.isArray(filteredProducts) ? filteredProducts.length : 0} products found
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {Array.isArray(filteredProducts) && filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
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
    </>
  )
}

export default ProductsSection 