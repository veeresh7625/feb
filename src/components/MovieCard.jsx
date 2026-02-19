import React from 'react'
import { Link } from 'react-router-dom'
import { storage } from '../services/localStorage'

const MovieCard = ({ movie, onToggleFavorite, onToggleWatchlist }) => {
  const isFavorite = storage.isFavorite(movie.imdbID)
  const isWatchlist = storage.isWatchlist(movie.imdbID)

  const handleFavoriteClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (onToggleFavorite) {
      onToggleFavorite(movie)
    }
  }

  const handleWatchlistClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (onToggleWatchlist) {
      onToggleWatchlist(movie)
    }
  }

  // Fallback poster image
  const posterUrl = movie.Poster && movie.Poster !== 'N/A' 
    ? movie.Poster 
    : 'https://via.placeholder.com/300x450?text=No+Poster'

  return (
    <Link 
      to={`/movie/${movie.imdbID}`}
      className="movie-card group relative overflow-hidden rounded-lg shadow-lg cursor-pointer"
    >
      {/* Movie Poster */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={posterUrl}
          alt={movie.Title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x450?text=No+Poster'
          }}
        />
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Action buttons - shown on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <div className="flex space-x-2">
            <button
              onClick={handleFavoriteClick}
              className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isFavorite
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-white/90 text-black hover:bg-white'
              }`}
            >
              {isFavorite ? '❤️' : '🤍'}
            </button>
            <button
              onClick={handleWatchlistClick}
              className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isWatchlist
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-white/90 text-black hover:bg-white'
              }`}
            >
              {isWatchlist ? '📚' : '📖'}
            </button>
          </div>
        </div>
      </div>

      {/* Movie Info */}
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black to-transparent">
        <h3 className="text-white font-semibold text-sm line-clamp-2 mb-1">
          {movie.Title}
        </h3>
        <div className="flex items-center justify-between text-xs text-gray-300">
          <span>{movie.Year}</span>
          <span className="px-2 py-1 bg-netflix-red text-white rounded text-xs">
            {movie.Type}
          </span>
        </div>
      </div>

      {/* Quick info badges */}
      <div className="absolute top-2 right-2 flex flex-col space-y-1">
        {isFavorite && (
          <span className="px-2 py-1 bg-red-600 text-white text-xs rounded-full">
            ❤️
          </span>
        )}
        {isWatchlist && (
          <span className="px-2 py-1 bg-blue-600 text-white text-xs rounded-full">
            📚
          </span>
        )}
      </div>
    </Link>
  )
}

export default MovieCard
