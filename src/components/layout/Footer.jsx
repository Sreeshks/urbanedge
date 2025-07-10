const Footer = () => {
  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center">
                <img 
                  src="/logo/logo.jpeg" 
                  alt="Urban Edge Interior Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="text-xl font-bold">Urban edge interior</div>
                <div className="text-xs text-gray-400">Premium Asian Products</div>
              </div>
            </div>
            <p className="text-gray-400 mb-4">Your trusted source for authentic Asian products since 1995.</p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-red-400 transition">Facebook</a>
              <a href="https://www.instagram.com/ss_interior_and_furniture_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-400 transition">Instagram</a>
              <a href="#" className="text-gray-400 hover:text-red-400 transition">Twitter</a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Products</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Categories</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition">Help Center</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Returns & Exchanges</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Shipping Info</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Size Guide</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-gray-400">
              <li>123 Asian Market Street</li>
              <li>City, State 12345</li>
              <li>contact@asiantraders.com</li>
              <li>+1 (555) 123-4567</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Urban edge interior. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer 