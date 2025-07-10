import { useState } from 'react'
import Hero from '../components/layout/Hero'
import ProductsSection from '../components/product/ProductsSection'
import FeaturesSection from '../components/ui/FeaturesSection'
import ProductModal from '../components/product/ProductModal'
import { useProductData } from '../context/ProductDataContext'
import ProductSkeleton from '../components/product/ProductSkeleton';

const Home = () => {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const { categories, products, loading, error } = useProductData()

  const handleProductClick = (product) => setSelectedProduct(product)
  const handleCloseModal = () => setSelectedProduct(null)

  // Filter products by category
  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(product => product.categoryid && product.categoryid._id === activeCategory)

  return (
    <>
      <Hero />
      {loading ? (
        <div className="pt-8"><ProductSkeleton count={8} /></div>
      ) : error ? (
        <div className="pt-32 text-center text-lg text-red-500">{error}</div>
      ) : (
        <ProductsSection
          products={filteredProducts}
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onProductClick={handleProductClick}
        />
      )}
      <FeaturesSection />
      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={handleCloseModal}
      />
    </>
  )
}

export default Home 