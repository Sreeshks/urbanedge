import { useState } from 'react'
import ProductsSection from '../components/product/ProductsSection'
import ProductModal from '../components/product/ProductModal'
import { useProductData } from '../context/ProductDataContext'
import ProductSkeleton from '../components/product/ProductSkeleton';

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const { categories, products, loading, error } = useProductData()

  const handleProductClick = (product) => setSelectedProduct(product)
  const handleCloseModal = () => setSelectedProduct(null)

  // Filter products by category
  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(product => product.categoryid && product.categoryid._id === activeCategory)

  if (loading) {
    return <div className="pt-8"><ProductSkeleton count={8} /></div>;
  }
  if (error) {
    return <div className="pt-32 text-center text-lg text-red-500">{error}</div>
  }
  if (!products.length) {
    return <div className="pt-32 text-center text-lg text-gray-600 dark:text-gray-300">No products found.</div>
  }

  return (
    <div className="pt-24">
      <ProductsSection
        products={filteredProducts}
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        onProductClick={handleProductClick}
      />
      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={handleCloseModal}
      />
    </div>
  )
}

export default Products 