import { useState } from 'react'
import Hero from '../components/layout/Hero'
import ProductsSection from '../components/product/ProductsSection'
import FeaturesSection from '../components/ui/FeaturesSection'
import { useProductData } from '../context/ProductDataContext'
import ProductSkeleton from '../components/product/ProductSkeleton'

const Home = () => {
  const [activeCategory, setActiveCategory] = useState('all')
  const { categories, products, loading, error } = useProductData()

  // Filter products by category
  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter(
          (product) => product.categoryid && product.categoryid._id === activeCategory
        )

  // Instagram Reels Section
  const instagramReelIds = [
    'DK1e-DORg7P',
    'DJrMj_wT2HC',
    'DIx-uKJxzBB',
    'DF8LtcDThSB',
    'DFo3lGSTZ7h',
    'C-94GuHyo7Z',
  ]

  return (
    <div className="bg-white dark:bg-gray-900 transition-colors duration-300">
      <Hero />

      {loading ? (
        <div className="container mx-auto px-6 py-12">
          <ProductSkeleton count={8} />
        </div>
      ) : error ? (
        <div className="pt-32 text-center text-lg text-red-500">{error}</div>
      ) : (
        <ProductsSection
          products={filteredProducts}
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      )}

      <FeaturesSection />

      <section className="py-16 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10 text-gray-900 dark:text-white">
            See Our Products in Action
          </h2>
          <div>
            {/* Mobile: horizontal scroll with snap */}
            <div className="flex flex-row overflow-x-auto gap-4 md:hidden pb-4 snap-x snap-mandatory scrollbar-none">
              {instagramReelIds.map((id, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-60 aspect-[9/16] rounded-2xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700 snap-center"
                >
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
            <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6">
              {instagramReelIds.map((id, index) => (
                <div key={index} className="flex justify-center">
                  <div className="aspect-[9/16] w-full max-w-[340px] rounded-2xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition">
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
    </div>
  )
}

export default Home