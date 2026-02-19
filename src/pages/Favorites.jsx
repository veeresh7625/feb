import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { storage } from '../services/localStorage'
import MovieList from '../components/MovieList'

const Favorites = () => {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadFavorites()
    
    // Listen for storage changes
    const handleStorageChange = () => {
      loadFavorites()
    }
    
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const loadFavorites = () => {
    setLoading(true)
    try {
      const favoriteMovies = storage.getFavorites()
      setFavorites(favoriteMovies)
    } catch (error) {
      console.error('Error loading favorites:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleToggleFavorite = (movie) => {
    storage.removeFromFavorites(movie.imdbID)
    setFavorites(prev => prev.filter(m => m.imdbID !== movie.imdbID))
    window.dispatchEvent(new Event('storage'))
  }

  const handleToggleWatchlist = (movie) => {
    if (storage.isWatchlist(movie.imdbID)) {
      storage.removeFromWatchlist(movie.imdbID)
    } else {
      storage.addToWatchlist(movie)
    }
    window.dispatchEvent(new Event('storage'))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-netflix-black pt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-center items-center h-64">
            <div className="spinner"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-netflix-black pt-16">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            My Favorites ❤️
          </h1>
          <p className="text-gray-400">
            {favorites.length === 0 
              ? "You haven't added any movies to your favorites yet"
              : `You have ${favorites.length} favorite movie${favorites.length !== 1 ? 's' : ''}`
            }
          </p>
        </div>

        {/* Movies List */}
        {favorites.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">❤️</div>
            <h2 className="text-2xl font-semibold text-white mb-2">
              No favorites yet
            </h2>
            <p className="text-gray-400 mb-6">
              Start adding movies to your favorites to see them here
            </p>
            <Link 
              to="/" 
              className="inline-block px-6 py-3 bg-netflix-red text-white font-semibold rounded-md hover:bg-red-600 transition-colors"
            >
              Browse Movies
            </Link>
          </div>
        ) : (
          <MovieList
            movies={favorites}
            loading={false}
            error={null}
            onToggleFavorite={handleToggleFavorite}
            onToggleWatchlist={handleToggleWatchlist}
          />
        )}
      </div>
    </div>
  )
}

export default Favorites
