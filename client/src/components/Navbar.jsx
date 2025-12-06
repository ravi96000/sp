import { Link, useLocation } from 'react-router-dom';
import { Heart, Home, HandHeart, Settings } from 'lucide-react';

function Navbar() {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;
  
  return (
    <nav className="glass-dark sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <Heart className="w-10 h-10 text-red-500 fill-red-500 group-hover:scale-110 transition-transform" />
              <span className="absolute -top-1 -right-1 text-lg">🇱🇰</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Sri Lanka</h1>
              <p className="text-xs text-yellow-400 -mt-1">Donation Tracker</p>
            </div>
          </Link>
          
          {/* Navigation Links */}
          <div className="flex items-center space-x-1">
            <Link
              to="/"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                isActive('/') 
                  ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white' 
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="hidden sm:inline">Home</span>
            </Link>
            
            <Link
              to="/donate"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                isActive('/donate') 
                  ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white' 
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <HandHeart className="w-5 h-5" />
              <span className="hidden sm:inline">Donate</span>
            </Link>
            
            <Link
              to="/admin"
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                isActive('/admin') 
                  ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white' 
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Settings className="w-5 h-5" />
              <span className="hidden sm:inline">Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
