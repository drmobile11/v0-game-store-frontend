"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect } from "react"
import type { User } from "../types"
import userService from "../services/userService"

interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>
  register: (userData: {
    email: string
    username: string
    firstName: string
    lastName: string
    password: string
  }) => Promise<boolean>
  logout: () => Promise<void>
  updateProfile: (updates: Partial<User>) => Promise<boolean>
}

type AuthAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_USER"; payload: User | null }
  | { type: "LOGOUT" }

const initialState: AuthState = {
  user: null,
  isLoading: true,
  isAuthenticated: false,
}

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, isLoading: action.payload }
    case "SET_USER":
      return {
        ...state,
        user: action.payload,
        isAuthenticated: !!action.payload,
        isLoading: false,
      }
    case "LOGOUT":
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
      }
    default:
      return state
  }
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState)

  useEffect(() => {
    // Check for existing session on app load
    const initAuth = async () => {
      try {
        const response = await userService.getCurrentUser()
        if (response.success && response.data) {
          dispatch({ type: "SET_USER", payload: response.data })
        } else {
          dispatch({ type: "SET_LOADING", payload: false })
        }
      } catch (error) {
        dispatch({ type: "SET_LOADING", payload: false })
      }
    }

    initAuth()
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    dispatch({ type: "SET_LOADING", payload: true })

    try {
      const response = await userService.login(email, password)

      if (response.success && response.data) {
        dispatch({ type: "SET_USER", payload: response.data })
        return true
      } else {
        dispatch({ type: "SET_LOADING", payload: false })
        return false
      }
    } catch (error) {
      dispatch({ type: "SET_LOADING", payload: false })
      return false
    }
  }

  const register = async (userData: {
    email: string
    username: string
    firstName: string
    lastName: string
    password: string
  }): Promise<boolean> => {
    dispatch({ type: "SET_LOADING", payload: true })

    try {
      const response = await userService.register(userData)

      if (response.success && response.data) {
        dispatch({ type: "SET_USER", payload: response.data })
        return true
      } else {
        dispatch({ type: "SET_LOADING", payload: false })
        return false
      }
    } catch (error) {
      dispatch({ type: "SET_LOADING", payload: false })
      return false
    }
  }

  const logout = async (): Promise<void> => {
    try {
      await userService.logout()
      dispatch({ type: "LOGOUT" })
    } catch (error) {
      // Handle logout error
      dispatch({ type: "LOGOUT" })
    }
  }

  const updateProfile = async (updates: Partial<User>): Promise<boolean> => {
    if (!state.user) return false

    try {
      const response = await userService.updateProfile(state.user.id, updates)

      if (response.success && response.data) {
        dispatch({ type: "SET_USER", payload: response.data })
        return true
      }

      return false
    } catch (error) {
      return false
    }
  }

  const value: AuthContextType = {
    ...state,
    login,
    register,
    logout,
    updateProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
