const FeaturesSection = () => {
  const features = [
    {
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Authentic Products',
      description: 'Genuine Asian products sourced directly from trusted manufacturers.'
    },
    {
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      title: 'Worldwide Shipping',
      description: 'Fast and reliable shipping to customers worldwide.'
    },
    {
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: 'Quality Guarantee',
      description: '100% satisfaction guarantee with easy returns and exchanges.'
    },
    {
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
        </svg>
      ),
      title: '24/7 Support',
      description: 'Round-the-clock customer support for all your needs.'
    }
  ]

  return (
    <>
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">Why Choose Urban edge interior</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Location Section */}
      <section className="py-8 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">Our Location</h3>
          <p className="mb-4 text-gray-700 dark:text-gray-300">
            Aluva Perumbavoor Private Bus Route, South Vazhakulam, Ernakulam - 683105<br/>
            (Near Sastha Mangalam Temple, South Vazhakulam)
          </p>
          <div className="w-full flex justify-center">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.187393698614!2d76.4134608!3d10.0888181!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b08094a9d6849e1%3A0xea77a1ba0522722!2sSS%20INTERIOR!5e0!3m2!1sen!2sin!4v1718030000000!5m2!1sen!2sin"
              width="100%"
              height="350"
              style={{ border: 0, borderRadius: '1rem', boxShadow: '0 2px 16px rgba(0,0,0,0.08)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="SS INTERIOR Location"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  )
}

export default FeaturesSection 