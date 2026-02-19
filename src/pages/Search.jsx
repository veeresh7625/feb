import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useMovies } from '../hooks/useMovies'
import { storage } from '../services/localStorage'
import MovieList from '../components/MovieList'
import SkeletonLoader from '../components/SkeletonLoader'

const Search = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const [searchedQuery, setSearchedQuery] = useState('')
  
  const {
    movies,
    loading,
    error,
    searchMovies,
    pagination,
    loadMore
  } = useMovies()

  useEffect(() => {
    if (query && query !== searchedQuery) {
      setSearchedQuery(query)
      searchMovies(query)
    }
  }, [query, searchedQuery, searchMovies])

  const handleLoadMore = () => {
    if (searchedQuery) {
      searchMovies(searchedQuery, pagination.currentPage + 1)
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
    if (storage.isWatchlist(movie.imdbID)) {
      storage.removeFromWatchlist(movie.imdbID)
    } else {
      storage.addToWatchlist(movie)
    }
    window.dispatchEvent(new Event('storage'))
  }

  if (!query) {
    return (
      <div className="min-h-screen bg-netflix-black pt-16">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h1 className="text-3xl font-bold text-white mb-4">Search Movies</h1>
            <p className="text-gray-400 text-lg">
              Use the search bar above to find your favorite movies
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-netflix-black pt-16">
      <div className="container mx-auto px-4 py-8">
        {/* Search Results Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Search Results
          </h1>
          <p className="text-gray-400">
            {loading ? (
              'Searching...'
            ) : (
              <>
                Found {pagination.totalResults} results for "
                <span className="text-white font-semibold">{query}</span>"
              </>
            )}
          </p>
        </div>

        {/* Movies List */}
        {loading && movies.length === 0 ? (
          <div className="space-y-6">
            <SkeletonLoader count={12} />
          </div>
        ) : (
          <MovieList
            movies={movies}
            loading={loading}
            error={error}
            showLoadMore={pagination.currentPage < pagination.totalPages}
            onLoadMore={handleLoadMore}
            loadingMore={loading && movies.length > 0}
            onToggleFavorite={handleToggleFavorite}
            onToggleWatchlist={handleToggleWatchlist}
          />
        )}

        {/* No Results Message */}
        {!loading && !error && movies.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🎬</div>
            <h2 className="text-2xl font-semibold text-white mb-2">
              No movies found
            </h2>
            <p className="text-gray-400 mb-6">
              We couldn't find any movies matching "{query}"
            </p>
            <div className="space-y-2 text-sm text-gray-500">
              <p>Try:</p>
              <ul className="list-disc list-inside">
                <li>Checking your spelling</li>
                <li>Using more general keywords</li>
                <li>Searching for movie titles, actors, or directors</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Search
