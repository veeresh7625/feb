// LocalStorage utility functions for authentication and favorites
const STORAGE_KEYS = {
  USER: 'netflix_user',
  FAVORITES: 'netflix_favorites',
  WATCHLIST: 'netflix_watchlist'
}

// User authentication utilities
export const storage = {
  // User management
  setUser: (user) => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))
    } catch (error) {
      console.error('Error saving user to localStorage:', error)
    }
  },

  getUser: () => {
    try {
      const user = localStorage.getItem(STORAGE_KEYS.USER)
      return user ? JSON.parse(user) : null
    } catch (error) {
      console.error('Error getting user from localStorage:', error)
      return null
    }
  },

  removeUser: () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.USER)
    } catch (error) {
      console.error('Error removing user from localStorage:', error)
    }
  },

  // Favorites management
  getFavorites: () => {
    try {
      const favorites = localStorage.getItem(STORAGE_KEYS.FAVORITES)
      return favorites ? JSON.parse(favorites) : []
    } catch (error) {
      console.error('Error getting favorites from localStorage:', error)
      return []
    }
  },

  addToFavorites: (movie) => {
    try {
      const favorites = storage.getFavorites()
      if (!favorites.find(fav => fav.imdbID === movie.imdbID)) {
        favorites.push(movie)
        localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites))
      }
    } catch (error) {
      console.error('Error adding to favorites:', error)
    }
  },

  removeFromFavorites: (movieId) => {
    try {
      const favorites = storage.getFavorites()
      const updatedFavorites = favorites.filter(movie => movie.imdbID !== movieId)
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(updatedFavorites))
    } catch (error) {
      console.error('Error removing from favorites:', error)
    }
  },

  isFavorite: (movieId) => {
    try {
      const favorites = storage.getFavorites()
      return favorites.some(movie => movie.imdbID === movieId)
    } catch (error) {
      console.error('Error checking favorite status:', error)
      return false
    }
  },

  // Watchlist management
  getWatchlist: () => {
    try {
      const watchlist = localStorage.getItem(STORAGE_KEYS.WATCHLIST)
      return watchlist ? JSON.parse(watchlist) : []
    } catch (error) {
      console.error('Error getting watchlist from localStorage:', error)
      return []
    }
  },

  addToWatchlist: (movie) => {
    try {
      const watchlist = storage.getWatchlist()
      if (!watchlist.find(item => item.imdbID === movie.imdbID)) {
        watchlist.push(movie)
        localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(watchlist))
      }
    } catch (error) {
      console.error('Error adding to watchlist:', error)
    }
  },

  removeFromWatchlist: (movieId) => {
    try {
      const watchlist = storage.getWatchlist()
      const updatedWatchlist = watchlist.filter(movie => movie.imdbID !== movieId)
      localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(updatedWatchlist))
    } catch (error) {
      console.error('Error removing from watchlist:', error)
    }
  },

  isWatchlist: (movieId) => {
    try {
      const watchlist = storage.getWatchlist()
      return watchlist.some(movie => movie.imdbID === movieId)
    } catch (error) {
      console.error('Error checking watchlist status:', error)
      return false
    }
  }
}
