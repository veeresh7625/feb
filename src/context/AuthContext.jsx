import React, { createContext, useContext, useState, useEffect } from 'react'
import { storage } from '../services/localStorage'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Check for existing user session on mount
  useEffect(() => {
    const savedUser = storage.getUser()
    if (savedUser) {
      setUser(savedUser)
    }
    setLoading(false)
  }, [])

  // Login function
  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      // Simulate API call delay
      setTimeout(() => {
        try {
          // In a real app, this would be an API call
          // For demo purposes, we'll accept any email/password combination
          if (email && password) {
            const userData = {
              id: Date.now().toString(),
              email,
              name: email.split('@')[0], // Use part of email as name
              createdAt: new Date().toISOString()
            }
            
            setUser(userData)
            storage.setUser(userData)
            resolve(userData)
          } else {
            reject(new Error('Email and password are required'))
          }
        } catch (error) {
          reject(error)
        }
      }, 1000) // Simulate network delay
    })
  }

  // Signup function
  const signup = (email, password, name) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          if (email && password && name) {
            const userData = {
              id: Date.now().toString(),
              email,
              name,
              createdAt: new Date().toISOString()
            }
            
            setUser(userData)
            storage.setUser(userData)
            resolve(userData)
          } else {
            reject(new Error('All fields are required'))
          }
        } catch (error) {
          reject(error)
        }
      }, 1000)
    })
  }

  // Logout function
  const logout = () => {
    try {
      setUser(null)
      storage.removeUser()
    } catch (error) {
      console.error('Error during logout:', error)
    }
  }

  // Check if user is authenticated
  const isAuthenticated = () => {
    return !!user
  }

  const value = {
    user,
    login,
    signup,
    logout,
    isAuthenticated,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
