import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  // Don't show header on auth pages
  const hideHeader = location.pathname === '/login' || location.pathname === '/signup'

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
      setIsMobileMenuOpen(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
    setIsMobileMenuOpen(false)
  }

  if (hideHeader) {
    return null
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-netflix-black to-transparent">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <h1 className="text-3xl font-bold text-netflix-red">NETFLIX</h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className="text-white hover:text-gray-300 transition-colors"
            >
              Home
            </Link>
            <Link 
              to="/favorites" 
              className="text-white hover:text-gray-300 transition-colors"
            >
              My Favorites
            </Link>
            <Link 
              to="/watchlist" 
              className="text-white hover:text-gray-300 transition-colors"
            >
              Watchlist
            </Link>
          </nav>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center">
            <input
              type="text"
              placeholder="Search movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-4 py-2 bg-netflix-dark-gray border border-gray-600 rounded-l-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-netflix-red focus:border-transparent w-64"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-netflix-red text-white rounded-r-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-netflix-red transition-colors"
            >
              Search
            </button>
          </form>

          {/* User Menu - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <span className="text-white text-sm">
              Welcome, {user?.name || 'User'}
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-netflix-red text-white rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-netflix-red transition-colors text-sm"
            >
              Logout
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-netflix-black border-t border-gray-700">
            <div className="px-4 py-4 space-y-4">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="flex">
                <input
                  type="text"
                  placeholder="Search movies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-4 py-2 bg-netflix-dark-gray border border-gray-600 rounded-l-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-netflix-red focus:border-transparent"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-netflix-red text-white rounded-r-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-netflix-red transition-colors"
                >
                  Search
                </button>
              </form>

              {/* Mobile Navigation */}
              <nav className="space-y-2">
                <Link
                  to="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-white hover:text-gray-300 transition-colors py-2"
                >
                  Home
                </Link>
                <Link
                  to="/favorites"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-white hover:text-gray-300 transition-colors py-2"
                >
                  My Favorites
                </Link>
                <Link
                  to="/watchlist"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-white hover:text-gray-300 transition-colors py-2"
                >
                  Watchlist
                </Link>
              </nav>

              {/* Mobile User Info */}
              <div className="border-t border-gray-700 pt-4">
                <div className="text-white text-sm mb-2">
                  Welcome, {user?.name || 'User'}
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 bg-netflix-red text-white rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-netflix-red transition-colors text-sm"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
