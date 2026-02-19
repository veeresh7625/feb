import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useMovieDetails } from '../hooks/useMovies'
import { storage } from '../services/localStorage'
import LoadingSpinner from '../components/LoadingSpinner'

const MovieDetails = () => {
  const { imdbId } = useParams()
  const { movie, loading, error, getMovieDetails } = useMovieDetails()
  const [isFavorite, setIsFavorite] = useState(false)
  const [isWatchlist, setIsWatchlist] = useState(false)

  useEffect(() => {
    if (imdbId) {
      getMovieDetails(imdbId)
    }
  }, [imdbId, getMovieDetails])

  useEffect(() => {
    if (movie) {
      setIsFavorite(storage.isFavorite(movie.imdbID))
      setIsWatchlist(storage.isWatchlist(movie.imdbID))
    }
  }, [movie])

  const handleToggleFavorite = () => {
    if (isFavorite) {
      storage.removeFromFavorites(movie.imdbID)
      setIsFavorite(false)
    } else {
      storage.addToFavorites(movie)
      setIsFavorite(true)
    }
    window.dispatchEvent(new Event('storage'))
  }

  const handleToggleWatchlist = () => {
    if (isWatchlist) {
      storage.removeFromWatchlist(movie.imdbID)
      setIsWatchlist(false)
    } else {
      storage.addToWatchlist(movie)
      setIsWatchlist(true)
    }
    window.dispatchEvent(new Event('storage'))
  }

  const posterUrl = movie?.Poster && movie.Poster !== 'N/A' 
    ? movie.Poster 
    : 'https://via.placeholder.com/400x600?text=No+Poster'

  if (loading) {
    return (
      <div className="min-h-screen bg-netflix-black pt-16 flex items-center justify-center">
        <LoadingSpinner size="large" text="Loading movie details..." />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-netflix-black pt-16">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <div className="text-6xl mb-4">⚠️</div>
            <h1 className="text-3xl font-bold text-white mb-4">Error</h1>
            <p className="text-gray-400 mb-8">{error}</p>
            <Link 
              to="/" 
              className="inline-block px-6 py-3 bg-netflix-red text-white font-semibold rounded-md hover:bg-red-600 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-netflix-black pt-16">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <div className="text-6xl mb-4">🎬</div>
            <h1 className="text-3xl font-bold text-white mb-4">Movie Not Found</h1>
            <p className="text-gray-400 mb-8">The movie you're looking for doesn't exist.</p>
            <Link 
              to="/" 
              className="inline-block px-6 py-3 bg-netflix-red text-white font-semibold rounded-md hover:bg-red-600 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-netflix-black pt-16">
      {/* Back to Home Button */}
      <div className="container mx-auto px-4 py-4">
        <Link 
          to="/" 
          className="inline-flex items-center text-gray-400 hover:text-white transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Home
        </Link>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Movie Poster */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <img
                src={posterUrl}
                alt={movie.Title}
                className="w-full rounded-lg shadow-2xl"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400x600?text=No+Poster'
                }}
              />
              
              {/* Action Buttons */}
              <div className="mt-4 space-y-2">
                <button
                  onClick={handleToggleFavorite}
                  className={`w-full px-4 py-3 rounded-md font-semibold transition-colors ${
                    isFavorite
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-white text-black hover:bg-gray-200'
                  }`}
                >
                  {isFavorite ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
                </button>
                <button
                  onClick={handleToggleWatchlist}
                  className={`w-full px-4 py-3 rounded-md font-semibold transition-colors ${
                    isWatchlist
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-white text-black hover:bg-gray-200'
                  }`}
                >
                  {isWatchlist ? '📚 Remove from Watchlist' : '📖 Add to Watchlist'}
                </button>
              </div>
            </div>
          </div>

          {/* Movie Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title and Year */}
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                {movie.Title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-gray-300">
                <span className="flex items-center">
                  📅 {movie.Year}
                </span>
                <span className="flex items-center">
                  ⏱️ {movie.Runtime}
                </span>
                <span className="px-3 py-1 bg-netflix-red text-white rounded-full text-sm">
                  {movie.Type}
                </span>
              </div>
            </div>

            {/* Ratings */}
            {movie.Ratings && movie.Ratings.length > 0 && (
              <div className="bg-gray-900 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white mb-3">Ratings</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {movie.Ratings.map((rating, index) => (
                    <div key={index} className="text-center">
                      <div className="text-2xl font-bold text-yellow-400">
                        {rating.Value}
                      </div>
                      <div className="text-sm text-gray-400">
                        {rating.Source}
                      </div>
                    </div>
                  ))}
                  {movie.imdbRating && (
                    <div className="text-center">
                      <div className="text-2xl font-bold text-yellow-400">
                        {movie.imdbRating}/10
                      </div>
                      <div className="text-sm text-gray-400">
                        IMDb
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Genres */}
            {movie.Genre && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Genres</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.Genre.split(', ').map((genre, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Plot */}
            {movie.Plot && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Plot</h3>
                <p className="text-gray-300 leading-relaxed">
                  {movie.Plot}
                </p>
              </div>
            )}

            {/* Cast and Crew */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {movie.Director && (
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Director</h3>
                  <p className="text-gray-300">{movie.Director}</p>
                </div>
              )}
              {movie.Writer && (
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Writer</h3>
                  <p className="text-gray-300">{movie.Writer}</p>
                </div>
              )}
              {movie.Actors && (
                <div className="sm:col-span-2">
                  <h3 className="text-lg font-semibold text-white mb-2">Cast</h3>
                  <p className="text-gray-300">{movie.Actors}</p>
                </div>
              )}
            </div>

            {/* Additional Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-gray-900 rounded-lg p-4">
              {movie.Language && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-1">Language</h4>
                  <p className="text-white">{movie.Language}</p>
                </div>
              )}
              {movie.Country && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-1">Country</h4>
                  <p className="text-white">{movie.Country}</p>
                </div>
              )}
              {movie.Awards && (
                <div className="sm:col-span-2 lg:col-span-3">
                  <h4 className="text-sm font-semibold text-gray-400 mb-1">Awards</h4>
                  <p className="text-white">{movie.Awards}</p>
                </div>
              )}
            </div>

            {/* Box Office */}
            {movie.BoxOffice && (
              <div className="bg-gray-900 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white mb-2">Box Office</h3>
                <p className="text-2xl font-bold text-green-400">{movie.BoxOffice}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetails
