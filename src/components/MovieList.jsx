import React from 'react'
import MovieCard from './MovieCard'

const MovieList = ({ 
  movies, 
  loading, 
  error, 
  onToggleFavorite, 
  onToggleWatchlist,
  title,
  showLoadMore = false,
  onLoadMore,
  loadingMore = false
}) => {
  if (loading && movies.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="spinner"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500 text-lg mb-2">⚠️ Error</div>
        <p className="text-gray-400">{error}</p>
      </div>
    )
  }

  if (movies.length === 0 && !loading) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg mb-2">🎬</div>
        <p className="text-gray-400">No movies found</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {title && (
        <h2 className="text-2xl font-bold text-white mb-4">{title}</h2>
      )}
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onToggleFavorite={onToggleFavorite}
            onToggleWatchlist={onToggleWatchlist}
          />
        ))}
      </div>

      {/* Load More Button */}
      {showLoadMore && !loading && (
        <div className="flex justify-center mt-8">
          <button
            onClick={onLoadMore}
            disabled={loadingMore}
            className="px-6 py-3 bg-netflix-red text-white font-semibold rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-netflix-red focus:ring-offset-2 focus:ring-offset-netflix-black disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loadingMore ? (
              <div className="flex items-center">
                <div className="spinner w-5 h-5 mr-2"></div>
                Loading more...
              </div>
            ) : (
              'Load More Movies'
            )}
          </button>
        </div>
      )}

      {/* Loading More Indicator */}
      {loadingMore && (
        <div className="flex justify-center mt-4">
          <div className="spinner"></div>
        </div>
      )}
    </div>
  )
}

export default MovieList
