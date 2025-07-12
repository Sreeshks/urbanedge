import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import ProductsSection from '../components/product/ProductsSection'
import { useProductData } from '../context/ProductDataContext'
import ProductSkeleton from '../components/product/ProductSkeleton';

const Products = () => {
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState('all')
  const { categories, products, loading, error } = useProductData()

  // Sync activeCategory with URL query param
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const urlCategory = params.get('category')
    if (urlCategory) {
      setActiveCategory(urlCategory)
    } else {
      setActiveCategory('all')
    }
  }, [location.search])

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
    <div className="pt-20">
      <ProductsSection
        products={filteredProducts}
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
    </div>
  )
}

export default Products 