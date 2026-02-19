import React, { useEffect, useState } from 'react'
import { useMovies } from '../hooks/useMovies'
import { storage } from '../services/localStorage'
import MovieList from '../components/MovieList'
import SkeletonLoader from '../components/SkeletonLoader'

const Home = () => {
  const [activeSection, setActiveSection] = useState('popular')
  const {
    movies,
    loading,
    error,
    getPopularMovies,
    getMoviesByGenre,
    getLatestMovies,
    pagination,
    loadMore
  } = useMovies()

  useEffect(() => {
    // Load popular movies on component mount
    getPopularMovies()
  }, [getPopularMovies])

  const handleSectionChange = (section) => {
    setActiveSection(section)
    
    switch (section) {
      case 'popular':
        getPopularMovies()
        break
      case 'action':
        getMoviesByGenre('action')
        break
      case 'comedy':
        getMoviesByGenre('comedy')
        break
      case 'drama':
        getMoviesByGenre('drama')
        break
      case 'latest':
        getLatestMovies()
        break
      default:
        getPopularMovies()
    }
  }

  const handleLoadMore = () => {
    const nextPage = pagination.currentPage + 1
    
    switch (activeSection) {
      case 'popular':
        getPopularMovies(nextPage)
        break
      case 'action':
        getMoviesByGenre('action', nextPage)
        break
      case 'comedy':
        getMoviesByGenre('comedy', nextPage)
        break
      case 'drama':
        getMoviesByGenre('drama', nextPage)
        break
      case 'latest':
        getLatestMovies(new Date().getFullYear(), nextPage)
        break
      default:
        getPopularMovies(nextPage)
    }
  }

  const handleToggleFavorite = (movie) => {
    if (storage.isFavorite(movie.imdbID)) {
      storage.removeFromFavorites(movie.imdbID)
    } else {
      storage.addToFavorites(movie)
    }
    // Force re-render to update favorite status
    window.dispatchEvent(new Event('storage'))
  }

  const handleToggleWatchlist = (movie) => {
    if (storage.isWatchlist(movie.imdbID)) {
      storage.removeFromWatchlist(movie.imdbID)
    } else {
      storage.addToWatchlist(movie)
    }
    // Force re-render to update watchlist status
    window.dispatchEvent(new Event('storage'))
  }

  const getSectionTitle = () => {
    switch (activeSection) {
      case 'popular':
        return 'Popular Movies'
      case 'action':
        return 'Action Movies'
      case 'comedy':
        return 'Comedy Movies'
      case 'drama':
        return 'Drama Movies'
      case 'latest':
        return 'Latest Movies'
      default:
        return 'Popular Movies'
    }
  }

  return (
    <div className="min-h-screen bg-netflix-black pt-16">
      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-r from-netflix-red to-netflix-black">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="text-white max-w-2xl">
            <h1 className="text-5xl font-bold mb-4">Welcome to Netflix Clone</h1>
            <p className="text-xl mb-6 text-gray-200">
              Discover amazing movies and build your personal watchlist
            </p>
            <div className="flex space-x-4">
              <button
                onClick={() => handleSectionChange('popular')}
                className="px-6 py-3 bg-white text-black font-semibold rounded-md hover:bg-gray-200 transition-colors"
              >
                Browse Movies
              </button>
              <button
                onClick={() => document.getElementById('genres').scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 bg-netflix-red text-white font-semibold rounded-md hover:bg-red-600 transition-colors"
              >
                Explore Genres
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Genre Navigation */}
      <div id="genres" className="sticky top-16 z-40 bg-netflix-black border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex space-x-1 overflow-x-auto py-4 scrollbar-hide">
            {[
              { id: 'popular', label: 'Popular', emoji: '🔥' },
              { id: 'action', label: 'Action', emoji: '💥' },
              { id: 'comedy', label: 'Comedy', emoji: '😂' },
              { id: 'drama', label: 'Drama', emoji: '🎭' },
              { id: 'latest', label: 'Latest', emoji: '🆕' }
            ].map((genre) => (
              <button
                key={genre.id}
                onClick={() => handleSectionChange(genre.id)}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  activeSection === genre.id
                    ? 'bg-netflix-red text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <span className="mr-2">{genre.emoji}</span>
                {genre.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Movies Section */}
      <div className="container mx-auto px-4 py-8">
        {loading && movies.length === 0 ? (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Loading {getSectionTitle()}...</h2>
            <SkeletonLoader count={12} />
          </div>
        ) : (
          <MovieList
            movies={movies}
            loading={loading}
            error={error}
            title={getSectionTitle()}
            showLoadMore={pagination.currentPage < pagination.totalPages}
            onLoadMore={handleLoadMore}
            loadingMore={loading && movies.length > 0}
            onToggleFavorite={handleToggleFavorite}
            onToggleWatchlist={handleToggleWatchlist}
          />
        )}
      </div>

      {/* Features Section */}
      <div className="bg-gray-900 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🎬</div>
              <h3 className="text-xl font-semibold text-white mb-2">Huge Collection</h3>
              <p className="text-gray-400">Access thousands of movies from various genres</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">❤️</div>
              <h3 className="text-xl font-semibold text-white mb-2">Favorites</h3>
              <p className="text-gray-400">Save your favorite movies for quick access</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl font-semibold text-white mb-2">Watchlist</h3>
              <p className="text-gray-400">Create a personal watchlist for later viewing</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
