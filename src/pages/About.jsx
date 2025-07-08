import React from 'react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-gray-800 dark:text-gray-100">
      <section className="mb-12">
        <h1 className="text-4xl font-extrabold mb-4 text-red-500">About Urban edge interior</h1>
        <p className="text-lg mb-2">Urban edge interior is a premium e-commerce platform dedicated to bringing the finest selection of authentic Asian goods to customers worldwide. From traditional crafts to modern innovations, we curate products that celebrate the rich heritage and vibrant future of Asia.</p>
        <p className="text-lg">Our mission is to connect cultures, empower artisans, and deliver quality with every order.</p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-2 text-orange-500">Our Story</h2>
        <div className="space-y-2">
          <p>Founded in 2020, Urban edge interior began as a small family business passionate about sharing the beauty and craftsmanship of Asian products with the world. Over the years, we have grown into a trusted marketplace, partnering with artisans, manufacturers, and brands across Asia.</p>
          <ul className="list-disc list-inside ml-4 mt-2 text-base text-gray-700 dark:text-gray-300">
            <li>2020: Launched with a curated collection of home goods and crafts.</li>
            <li>2021: Expanded to include food, fashion, and wellness products.</li>
            <li>2022: Introduced global shipping and premium customer support.</li>
            <li>2023: Recognized as a leading platform for authentic Asian products.</li>
          </ul>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-2 text-orange-500">Why Choose Us?</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-4">
          <div className="bg-white/80 dark:bg-gray-800/80 rounded-lg p-6 shadow">
            <h3 className="font-semibold text-lg mb-2 text-red-500">Authenticity</h3>
            <p>Every product is sourced directly from trusted Asian artisans and brands, ensuring genuine quality and cultural value.</p>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 rounded-lg p-6 shadow">
            <h3 className="font-semibold text-lg mb-2 text-red-500">Premium Service</h3>
            <p>Our team is dedicated to providing exceptional customer support, fast shipping, and a seamless shopping experience.</p>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 rounded-lg p-6 shadow">
            <h3 className="font-semibold text-lg mb-2 text-red-500">Global Reach</h3>
            <p>We deliver worldwide, making it easy for you to enjoy the best of Asia, wherever you are.</p>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-2 text-orange-500">Our Values</h2>
        <ul className="list-disc list-inside ml-4 text-base text-gray-700 dark:text-gray-300">
          <li>Integrity & Transparency</li>
          <li>Empowering Communities</li>
          <li>Celebrating Diversity</li>
          <li>Customer-Centric Approach</li>
          <li>Continuous Innovation</li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-2 text-orange-500">Meet the Team</h2>
        <div className="flex flex-col md:flex-row items-center gap-6 mt-4">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center text-white text-3xl font-bold">AT</div>
          <div>
            <h3 className="font-semibold text-lg mb-1">Amit Sharma</h3>
            <p className="text-gray-600 dark:text-gray-300">Founder & CEO</p>
            <p className="text-sm mt-1">Amit’s vision is to bridge cultures and make authentic Asian products accessible to everyone, everywhere.</p>
          </div>
        </div>
      </section>

      <section className="text-center mt-12">
        <h2 className="text-2xl font-bold mb-4 text-orange-500">Get in Touch</h2>
        <p className="mb-6">Have questions or want to partner with us? <br />We’d love to hear from you!</p>
        <a href="/products" className="inline-block bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-lg font-semibold shadow hover:from-red-600 hover:to-orange-600 transition">Explore Our Products</a>
      </section>
    </div>
  );
};

export default About; 