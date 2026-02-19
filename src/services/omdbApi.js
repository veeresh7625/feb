import axios from 'axios'

// OMDB API configuration
const API_KEY = import.meta.env.VITE_OMDB_API_KEY
const BASE_URL = import.meta.env.VITE_OMDB_BASE_URL

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  params: {
    apikey: API_KEY
  }
})

// Error handling helper
const handleApiError = (error) => {
  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    const { status, data } = error.response
    if (status === 401) {
      throw new Error('Invalid API key')
    } else if (status === 404) {
      throw new Error('Movie not found')
    } else if (data?.Error) {
      throw new Error(data.Error)
    } else {
      throw new Error(`API Error: ${status}`)
    }
  } else if (error.request) {
    // The request was made but no response was received
    throw new Error('Network error. Please check your connection.')
  } else {
    // Something happened in setting up the request that triggered an Error
    throw new Error('Request failed. Please try again.')
  }
}

// OMDB API service
export const omdbApi = {
  // Search movies by title
  searchMovies: async (query, page = 1) => {
    try {
      const response = await apiClient.get('/', {
        params: {
          s: query,
          page: page,
          type: 'movie'
        }
      })
      
      if (response.data.Response === 'False') {
        throw new Error(response.data.Error || 'No movies found')
      }
      
      return {
        movies: response.data.Search || [],
        totalResults: parseInt(response.data.totalResults) || 0,
        currentPage: page
      }
    } catch (error) {
      handleApiError(error)
    }
  },

  // Get movie details by IMDb ID
  getMovieDetails: async (imdbId) => {
    try {
      const response = await apiClient.get('/', {
        params: {
          i: imdbId,
          plot: 'full'
        }
      })
      
      if (response.data.Response === 'False') {
        throw new Error(response.data.Error || 'Movie details not found')
      }
      
      return response.data
    } catch (error) {
      handleApiError(error)
    }
  },

  // Get popular movies (using a generic search term)
  getPopularMovies: async (page = 1) => {
    try {
      const response = await apiClient.get('/', {
        params: {
          s: 'popular',
          page: page,
          type: 'movie'
        }
      })
      
      if (response.data.Response === 'False') {
        throw new Error(response.data.Error || 'No movies found')
      }
      
      return {
        movies: response.data.Search || [],
        totalResults: parseInt(response.data.totalResults) || 0,
        currentPage: page
      }
    } catch (error) {
      handleApiError(error)
    }
  },

  // Get movies by genre (using search with genre keywords)
  getMoviesByGenre: async (genre, page = 1) => {
    try {
      const response = await apiClient.get('/', {
        params: {
          s: genre,
          page: page,
          type: 'movie'
        }
      })
      
      if (response.data.Response === 'False') {
        throw new Error(response.data.Error || `No ${genre} movies found`)
      }
      
      return {
        movies: response.data.Search || [],
        totalResults: parseInt(response.data.totalResults) || 0,
        currentPage: page
      }
    } catch (error) {
      handleApiError(error)
    }
  },

  // Get latest movies (search by year)
  getLatestMovies: async (year = new Date().getFullYear(), page = 1) => {
    try {
      const response = await apiClient.get('/', {
        params: {
          s: year,
          y: year,
          page: page,
          type: 'movie'
        }
      })
      
      if (response.data.Response === 'False') {
        throw new Error(response.data.Error || 'No recent movies found')
      }
      
      return {
        movies: response.data.Search || [],
        totalResults: parseInt(response.data.totalResults) || 0,
        currentPage: page
      }
    } catch (error) {
      handleApiError(error)
    }
  }
}
