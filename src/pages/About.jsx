import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="pt-24 pb-16 bg-white dark:bg-gray-900 min-h-screen text-gray-800 dark:text-gray-100 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6 space-y-12">
        <section className="space-y-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-blue-600 dark:text-blue-400">
            About Urban edge interior
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            Urban edge interior is a premium e-commerce platform dedicated to bringing the finest selection of authentic Asian goods to customers worldwide. From traditional crafts to modern innovations, we curate products that celebrate the rich heritage and vibrant future of Asia.
          </p>
          <p className="text-base sm:text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            Our mission is to connect cultures, empower artisans, and deliver quality with every order.
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400">Why Choose Us?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 dark:bg-gray-800/80 rounded-2xl p-6 border border-gray-100 dark:border-gray-700/60 shadow-sm hover:shadow-md transition">
              <h3 className="font-bold text-lg mb-2 text-blue-600 dark:text-blue-400">Authenticity</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                Every product is sourced directly from trusted Asian artisans and brands, ensuring genuine quality and cultural value.
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/80 rounded-2xl p-6 border border-gray-100 dark:border-gray-700/60 shadow-sm hover:shadow-md transition">
              <h3 className="font-bold text-lg mb-2 text-blue-600 dark:text-blue-400">Premium Service</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                Our team is dedicated to providing exceptional customer support, fast shipping, and a seamless shopping experience.
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/80 rounded-2xl p-6 border border-gray-100 dark:border-gray-700/60 shadow-sm hover:shadow-md transition">
              <h3 className="font-bold text-lg mb-2 text-blue-600 dark:text-blue-400">Global Reach</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                We deliver worldwide, making it easy for you to enjoy the best of Asia, wherever you are.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400">Our Values</h2>
          <ul className="list-disc list-inside space-y-2 text-base text-gray-700 dark:text-gray-300 pl-2">
            <li>Integrity & Transparency</li>
            <li>Empowering Communities</li>
            <li>Celebrating Diversity</li>
            <li>Customer-Centric Approach</li>
            <li>Continuous Innovation</li>
          </ul>
        </section>

        <section id="contact" className="text-center pt-8 border-t border-gray-100 dark:border-gray-800 space-y-4">
          <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400">Get in Touch</h2>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
            Have questions or want to partner with us? <br />We’d love to hear from you!
          </p>
          <div>
            <Link
              to="/products"
              className="inline-block bg-gradient-to-r from-blue-500 to-blue-700 text-white px-8 py-3.5 rounded-2xl font-bold text-sm shadow-lg hover:from-blue-600 hover:to-blue-800 glare-hover transition cursor-pointer"
            >
              Explore Our Products
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;