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

  // Instagram Reels Section
  const instagramReelIds = [
    "Cow7iCjgy5p",
    "CoZpwIOggtf",
    "CnJH9p2pk8g",
    "CmLQGAQAAcU",
    "Cl5UrmnAcqI",
    "Cl2qbXwgIIJ",
    // "ClbVUVWg82W",
    // "ClQHXgkg-PG"
  ];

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
      <section className="py-12 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            See Our Products in Action
          </h2>
          <div>
            {/* Mobile: horizontal scroll with snap */}
            <div className="flex flex-row overflow-x-auto space-x-4 md:hidden pb-2 snap-x snap-mandatory">
              {instagramReelIds.map((id) => (
                <div key={id} className="flex-shrink-0 w-56 aspect-[9/16] rounded-xl overflow-hidden shadow snap-center">
                  <iframe
                    src={`https://www.instagram.com/reel/${id}/embed`}
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                    title={`Instagram Reel ${id}`}
                    className="w-full h-full border-0"
                  ></iframe>
                </div>
              ))}
            </div>
            {/* Desktop: grid */}
            <div className="hidden md:grid grid-cols-2 md:grid-cols-3 gap-6">
              {instagramReelIds.map((id) => (
                <div key={id} className="flex justify-center">
                  <div className="aspect-[9/16] w-full max-w-[340px] rounded-xl overflow-hidden shadow">
                    <iframe
                      src={`https://www.instagram.com/reel/${id}/embed`}
                      allow="autoplay; encrypted-media"
                      allowFullScreen
                      title={`Instagram Reel ${id}`}
                      className="w-full h-full border-0"
                    ></iframe>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={handleCloseModal}
      />
    </>
  )
}

export default Home 