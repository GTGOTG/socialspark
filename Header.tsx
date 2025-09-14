import { useState } from 'react';
import { Link } from 'react-router-dom';
import mysocialspark_logo from '../../assets/images/mysocialspark-logo.png';

interface HeaderProps {
  isLoggedIn: boolean;
  isAdmin: boolean;
  onLogout: () => void;
  lightbulbEnabled: boolean;
  onToggleLightbulb: () => void;
}

export default function Header({ 
  isLoggedIn, 
  isAdmin, 
  onLogout, 
  lightbulbEnabled, 
  onToggleLightbulb 
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <img 
                src={mysocialspark_logo} 
                alt="My Social Spark Logo" 
                className="h-10 w-10 mr-2"
              />
              <h1 className="text-xl font-semibold text-[#8A4FFF]">My Social Spark</h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            <Link to="/" className="flex items-center px-3 py-2 rounded-md text-[#2D3E50] hover:bg-[#E9E0FF] hover:text-[#8A4FFF]">
              <i className="fas fa-home mr-2"></i> Dashboard
            </Link>
            <Link to="/calendar" className="flex items-center px-3 py-2 rounded-md text-[#2D3E50] hover:bg-[#E9E0FF] hover:text-[#8A4FFF]">
              <i className="fas fa-calendar-alt mr-2"></i> Calendar
            </Link>
            <Link to="/studio" className="flex items-center px-3 py-2 rounded-md text-[#2D3E50] hover:bg-[#E9E0FF] hover:text-[#8A4FFF]">
              <i className="fas fa-paint-brush mr-2"></i> My Studio
            </Link>
            <Link to="/photo-library" className="flex items-center px-3 py-2 rounded-md text-[#2D3E50] hover:bg-[#E9E0FF] hover:text-[#8A4FFF]">
              <i className="fas fa-images mr-2"></i> Photo Library
            </Link>
            <Link to="/ai-creator" className="flex items-center px-3 py-2 rounded-md text-[#2D3E50] hover:bg-[#E9E0FF] hover:text-[#8A4FFF]">
              <i className="fas fa-lightbulb mr-2"></i> AI Creator
            </Link>
            <Link to="/analytics" className="flex items-center px-3 py-2 rounded-md text-[#2D3E50] hover:bg-[#E9E0FF] hover:text-[#8A4FFF]">
              <i className="fas fa-chart-line mr-2"></i> Analytics
            </Link>
            <Link to="/community" className="flex items-center px-3 py-2 rounded-md text-[#2D3E50] hover:bg-[#E9E0FF] hover:text-[#8A4FFF]">
              <i className="fas fa-comments mr-2"></i> Community
            </Link>
            {isAdmin && (
              <Link to="/admin" className="flex items-center px-3 py-2 rounded-md bg-[#8A4FFF] text-white">
                <i className="fas fa-shield-alt mr-2"></i> Admin
              </Link>
            )}
          </nav>

          {/* User Controls */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Help Toggle */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-[#555555]">Help Tips</span>
              <label className="relative inline-block w-12 h-6">
                <input 
                  type="checkbox" 
                  className="opacity-0 w-0 h-0" 
                  checked={lightbulbEnabled}
                  onChange={onToggleLightbulb}
                />
                <span className={`absolute cursor-pointer top-0 left-0 right-0 bottom-0 rounded-full transition-all duration-300 ${lightbulbEnabled ? 'bg-[#FFD166]' : 'bg-[#EEEEEE]'}`}>
                  <span 
                    className={`absolute h-4 w-4 bg-white rounded-full top-1 transition-all duration-300 ${lightbulbEnabled ? 'left-7' : 'left-1'}`}
                  ></span>
                </span>
              </label>
            </div>

            {/* User Profile */}
            {isLoggedIn ? (
              <div className="relative">
                <button 
                  className="flex items-center space-x-2 px-3 py-2 rounded-md bg-[#EEEEEE]"
                  onClick={() => onLogout()}
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#8A4FFF] to-[#00C2A3] flex items-center justify-center text-white">
                    <i className="fas fa-user-circle"></i>
                  </div>
                  <span>Admin User</span>
                  <i className="fas fa-sign-out-alt ml-2"></i>
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn btn-primary">
                Log In
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-[#2D3E50] hover:bg-[#E9E0FF] hover:text-[#8A4FFF]"
            >
              <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="block px-3 py-2 rounded-md text-[#2D3E50] hover:bg-[#E9E0FF] hover:text-[#8A4FFF]">
              <i className="fas fa-home mr-2"></i> Dashboard
            </Link>
            <Link to="/calendar" className="block px-3 py-2 rounded-md text-[#2D3E50] hover:bg-[#E9E0FF] hover:text-[#8A4FFF]">
              <i className="fas fa-calendar-alt mr-2"></i> Calendar
            </Link>
            <Link to="/studio" className="block px-3 py-2 rounded-md text-[#2D3E50] hover:bg-[#E9E0FF] hover:text-[#8A4FFF]">
              <i className="fas fa-paint-brush mr-2"></i> My Studio
            </Link>
            <Link to="/ai-creator" className="block px-3 py-2 rounded-md text-[#2D3E50] hover:bg-[#E9E0FF] hover:text-[#8A4FFF]">
              <i className="fas fa-lightbulb mr-2"></i> AI Creator
            </Link>
            <Link to="/analytics" className="block px-3 py-2 rounded-md text-[#2D3E50] hover:bg-[#E9E0FF] hover:text-[#8A4FFF]">
              <i className="fas fa-chart-line mr-2"></i> Analytics
            </Link>
            <Link to="/community" className="block px-3 py-2 rounded-md text-[#2D3E50] hover:bg-[#E9E0FF] hover:text-[#8A4FFF]">
              <i className="fas fa-comments mr-2"></i> Community
            </Link>
            {isAdmin && (
              <Link to="/admin" className="block px-3 py-2 rounded-md bg-[#8A4FFF] text-white">
                <i className="fas fa-shield-alt mr-2"></i> Admin
              </Link>
            )}
          </div>
          <div className="pt-4 pb-3 border-t border-[#EEEEEE]">
            <div className="flex items-center justify-between px-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-[#555555]">Help Tips</span>
                <label className="relative inline-block w-12 h-6">
                  <input 
                    type="checkbox" 
                    className="opacity-0 w-0 h-0" 
                    checked={lightbulbEnabled}
                    onChange={onToggleLightbulb}
                  />
                  <span className={`absolute cursor-pointer top-0 left-0 right-0 bottom-0 rounded-full transition-all duration-300 ${lightbulbEnabled ? 'bg-[#FFD166]' : 'bg-[#EEEEEE]'}`}>
                    <span 
                      className={`absolute h-4 w-4 bg-white rounded-full top-1 transition-all duration-300 ${lightbulbEnabled ? 'left-7' : 'left-1'}`}
                    ></span>
                  </span>
                </label>
              </div>
              {isLoggedIn ? (
                <button 
                  className="flex items-center space-x-2 px-3 py-2 rounded-md bg-[#EEEEEE]"
                  onClick={() => onLogout()}
                >
                  <span>Logout</span>
                  <i className="fas fa-sign-out-alt"></i>
                </button>
              ) : (
                <Link to="/login" className="btn btn-primary">
                  Log In
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
