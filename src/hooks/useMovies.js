import { useState, useEffect, useCallback } from 'react'
import { omdbApi } from '../services/omdbApi'

// Custom hook for movie operations
export const useMovies = () => {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalResults: 0,
    totalPages: 0
  })

  // Reset state
  const resetState = useCallback(() => {
    setMovies([])
    setError(null)
    setPagination({
      currentPage: 1,
      totalResults: 0,
      totalPages: 0
    })
  }, [])

  // Search movies
  const searchMovies = useCallback(async (query, page = 1) => {
    if (!query.trim()) {
      setError('Please enter a search term')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const result = await omdbApi.searchMovies(query, page)
      
      if (page === 1) {
        setMovies(result.movies)
      } else {
        setMovies(prev => [...prev, ...result.movies])
      }
      
      setPagination({
        currentPage: result.currentPage,
        totalResults: result.totalResults,
        totalPages: Math.ceil(result.totalResults / 10) // OMDB returns 10 results per page
      })
    } catch (err) {
      setError(err.message)
      setMovies([])
    } finally {
      setLoading(false)
    }
  }, [])

  // Get popular movies
  const getPopularMovies = useCallback(async (page = 1) => {
    setLoading(true)
    setError(null)

    try {
      const result = await omdbApi.getPopularMovies(page)
      
      if (page === 1) {
        setMovies(result.movies)
      } else {
        setMovies(prev => [...prev, ...result.movies])
      }
      
      setPagination({
        currentPage: result.currentPage,
        totalResults: result.totalResults,
        totalPages: Math.ceil(result.totalResults / 10)
      })
    } catch (err) {
      setError(err.message)
      setMovies([])
    } finally {
      setLoading(false)
    }
  }, [])

  // Get movies by genre
  const getMoviesByGenre = useCallback(async (genre, page = 1) => {
    setLoading(true)
    setError(null)

    try {
      const result = await omdbApi.getMoviesByGenre(genre, page)
      
      if (page === 1) {
        setMovies(result.movies)
      } else {
        setMovies(prev => [...prev, ...result.movies])
      }
      
      setPagination({
        currentPage: result.currentPage,
        totalResults: result.totalResults,
        totalPages: Math.ceil(result.totalResults / 10)
      })
    } catch (err) {
      setError(err.message)
      setMovies([])
    } finally {
      setLoading(false)
    }
  }, [])

  // Get latest movies
  const getLatestMovies = useCallback(async (year, page = 1) => {
    setLoading(true)
    setError(null)

    try {
      const result = await omdbApi.getLatestMovies(year, page)
      
      if (page === 1) {
        setMovies(result.movies)
      } else {
        setMovies(prev => [...prev, ...result.movies])
      }
      
      setPagination({
        currentPage: result.currentPage,
        totalResults: result.totalResults,
        totalPages: Math.ceil(result.totalResults / 10)
      })
    } catch (err) {
      setError(err.message)
      setMovies([])
    } finally {
      setLoading(false)
    }
  }, [])

  // Load more movies (for pagination)
  const loadMore = useCallback(() => {
    if (pagination.currentPage < pagination.totalPages && !loading) {
      // This would need to be implemented based on the current search context
      // For now, we'll just increment the page and call the appropriate function
      return pagination.currentPage + 1
    }
    return null
  }, [pagination, loading])

  // Clear movies
  const clearMovies = useCallback(() => {
    setMovies([])
    resetState()
  }, [resetState])

  return {
    movies,
    loading,
    error,
    pagination,
    searchMovies,
    getPopularMovies,
    getMoviesByGenre,
    getLatestMovies,
    loadMore,
    clearMovies,
    resetState
  }
}

// Custom hook for single movie details
export const useMovieDetails = () => {
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const getMovieDetails = useCallback(async (imdbId) => {
    if (!imdbId) {
      setError('Movie ID is required')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const movieDetails = await omdbApi.getMovieDetails(imdbId)
      setMovie(movieDetails)
    } catch (err) {
      setError(err.message)
      setMovie(null)
    } finally {
      setLoading(false)
    }
  }, [])

  const clearMovie = useCallback(() => {
    setMovie(null)
    setError(null)
  }, [])

  return {
    movie,
    loading,
    error,
    getMovieDetails,
    clearMovie
  }
}
