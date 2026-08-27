import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-14 border-t border-gray-800">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center shadow">
                <img 
                  src="/logo/logo.jpeg" 
                  alt="Urban Edge Interior Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="text-xl font-bold">Urban edge interior</div>
              </div>
            </div>
            <p className="text-gray-400 mb-4 text-sm">Your trusted source for authentic Urbanedge products</p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition text-sm">Facebook</a>
              <a href="https://www.instagram.com/ss_interior_and_furniture_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-400 transition text-sm">Instagram</a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition text-sm">Twitter</a>
            </div>
          </div>
          <div>
            <h4 className="text-base font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-gray-400 hover:text-white transition">About Us</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-white transition">Products</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-white transition">Categories</Link></li>
              <li><Link to="/about#contact" className="text-gray-400 hover:text-white transition">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-base font-semibold mb-4 text-white">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-400 hover:text-white transition">Home Delivery</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">All Kerala Services</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Warranty</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Premium Quality Products</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-base font-semibold mb-4 text-white">Contact Info</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Urban edge interior Aluva</li>
              <li>uurbanedgeinterior@gmail.com</li>
              <li>+918848907254</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-10 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; Urban edge interior. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
