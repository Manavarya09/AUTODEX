"use client"

import type React from "react"
import { useEffect, useState, createContext, useContext } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"

// Mock user data
interface User {
  id: string
  username: string
  email: string
  avatar: string
  level: number
  experience: number
  joinDate: Date
}
interface AuthContextType {
  currentUser: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (username: string, email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  loginWithGoogle: () => Promise<void>
}
const AuthContext = createContext<AuthContextType | undefined>(undefined)
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("carmon_user")
        if (storedUser) {
          setCurrentUser(JSON.parse(storedUser))
        }
      } catch (error) {
        console.error("Error loading user:", error)
      } finally {
        setIsLoading(false)
      }
    }
    loadUser()
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      const user: User = {
        id: "1",
        username: "carspotter123",
        email,
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        level: 5,
        experience: 1250,
        joinDate: new Date(),
      }
      setCurrentUser(user)
      await AsyncStorage.setItem("carmon_user", JSON.stringify(user))
    } catch (error) {
      console.error("Login error:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (username: string, email: string, password: string) => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      const user: User = {
        id: "1",
        username,
        email,
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        level: 1,
        experience: 0,
        joinDate: new Date(),
      }
      setCurrentUser(user)
      await AsyncStorage.setItem("carmon_user", JSON.stringify(user))
    } catch (error) {
      console.error("Register error:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const loginWithGoogle = async () => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      const user: User = {
        id: "1",
        username: "googleuser",
        email: "user@gmail.com",
        avatar: "https://randomuser.me/api/portraits/women/68.jpg",
        level: 3,
        experience: 750,
        joinDate: new Date(),
      }
      setCurrentUser(user)
      await AsyncStorage.setItem("carmon_user", JSON.stringify(user))
    } catch (error) {
      console.error("Google login error:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    setCurrentUser(null)
    await AsyncStorage.removeItem("carmon_user")
  }

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser,
        isLoading,
        login,
        register,
        logout,
        loginWithGoogle,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
