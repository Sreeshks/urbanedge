import { useState } from 'react'
import Hero from '../components/layout/Hero'
import ProductsSection from '../components/product/ProductsSection'
import FeaturesSection from '../components/ui/FeaturesSection'
import ProductModal from '../components/product/ProductModal'
import { products, categories } from '../data/products'

const Home = () => {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedProduct, setSelectedProduct] = useState(null)

  const handleProductClick = (product) => {
    setSelectedProduct(product)
  }

  const handleCloseModal = () => {
    setSelectedProduct(null)
  }

  return (
    <>
      <Hero />
      <ProductsSection
        products={products}
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        onProductClick={handleProductClick}
      />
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