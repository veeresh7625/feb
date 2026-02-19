import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { storage } from '../services/localStorage'
import MovieList from '../components/MovieList'

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadWatchlist()
    
    // Listen for storage changes
    const handleStorageChange = () => {
      loadWatchlist()
    }
    
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const loadWatchlist = () => {
    setLoading(true)
    try {
      const watchlistMovies = storage.getWatchlist()
      setWatchlist(watchlistMovies)
    } catch (error) {
      console.error('Error loading watchlist:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleToggleFavorite = (movie) => {
    if (storage.isFavorite(movie.imdbID)) {
      storage.removeFromFavorites(movie.imdbID)
    } else {
      storage.addToFavorites(movie)
    }
    window.dispatchEvent(new Event('storage'))
  }

  const handleToggleWatchlist = (movie) => {
    storage.removeFromWatchlist(movie.imdbID)
    setWatchlist(prev => prev.filter(m => m.imdbID !== movie.imdbID))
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
            My Watchlist 📚
          </h1>
          <p className="text-gray-400">
            {watchlist.length === 0 
              ? "You haven't added any movies to your watchlist yet"
              : `You have ${watchlist.length} movie${watchlist.length !== 1 ? 's' : ''} in your watchlist`
            }
          </p>
        </div>

        {/* Movies List */}
        {watchlist.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📚</div>
            <h2 className="text-2xl font-semibold text-white mb-2">
              Your watchlist is empty
            </h2>
            <p className="text-gray-400 mb-6">
              Add movies to your watchlist to keep track of what you want to watch later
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
            movies={watchlist}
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

export default Watchlist
