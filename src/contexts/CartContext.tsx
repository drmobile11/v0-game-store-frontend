"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect } from "react"
import type { CartItem, Game } from "../types"
import toast from "react-hot-toast"

interface CartState {
  items: CartItem[]
  isOpen: boolean
  total: number
  itemCount: number
}

interface CartContextType extends CartState {
  addToCart: (game: Game) => void
  removeFromCart: (gameId: string) => void
  updateQuantity: (gameId: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  closeCart: () => void
}

type CartAction =
  | { type: "ADD_ITEM"; payload: Game }
  | { type: "REMOVE_ITEM"; payload: string }
  | { type: "UPDATE_QUANTITY"; payload: { gameId: string; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "TOGGLE_CART" }
  | { type: "CLOSE_CART" }
  | { type: "LOAD_CART"; payload: CartItem[] }

const initialState: CartState = {
  items: [],
  isOpen: false,
  total: 0,
  itemCount: 0,
}

const calculateTotals = (items: CartItem[]) => {
  const total = items.reduce((sum, item) => sum + item.game.price * item.quantity, 0)
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  return { total, itemCount }
}

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case "ADD_ITEM": {
      const existingItem = state.items.find((item) => item.game.id === action.payload.id)

      let newItems: CartItem[]
      if (existingItem) {
        newItems = state.items.map((item) =>
          item.game.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      } else {
        const newItem: CartItem = {
          game: action.payload,
          quantity: 1,
          addedAt: new Date().toISOString(),
        }
        newItems = [...state.items, newItem]
      }

      const { total, itemCount } = calculateTotals(newItems)

      return {
        ...state,
        items: newItems,
        total,
        itemCount,
      }
    }

    case "REMOVE_ITEM": {
      const newItems = state.items.filter((item) => item.game.id !== action.payload)
      const { total, itemCount } = calculateTotals(newItems)

      return {
        ...state,
        items: newItems,
        total,
        itemCount,
      }
    }

    case "UPDATE_QUANTITY": {
      const newItems = state.items
        .map((item) =>
          item.game.id === action.payload.gameId ? { ...item, quantity: Math.max(0, action.payload.quantity) } : item,
        )
        .filter((item) => item.quantity > 0)

      const { total, itemCount } = calculateTotals(newItems)

      return {
        ...state,
        items: newItems,
        total,
        itemCount,
      }
    }

    case "CLEAR_CART":
      return {
        ...state,
        items: [],
        total: 0,
        itemCount: 0,
      }

    case "TOGGLE_CART":
      return {
        ...state,
        isOpen: !state.isOpen,
      }

    case "CLOSE_CART":
      return {
        ...state,
        isOpen: false,
      }

    case "LOAD_CART": {
      const { total, itemCount } = calculateTotals(action.payload)
      return {
        ...state,
        items: action.payload,
        total,
        itemCount,
      }
    }

    default:
      return state
  }
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("gamestore-cart")
    if (savedCart) {
      try {
        const cartItems = JSON.parse(savedCart)
        dispatch({ type: "LOAD_CART", payload: cartItems })
      } catch (error) {
        console.error("Failed to load cart from localStorage:", error)
      }
    }
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("gamestore-cart", JSON.stringify(state.items))
  }, [state.items])

  const addToCart = (game: Game) => {
    dispatch({ type: "ADD_ITEM", payload: game })
    toast.success(`${game.title} added to cart!`, {
      duration: 3000,
      style: {
        background: "rgb(var(--card))",
        color: "rgb(var(--foreground))",
        border: "1px solid rgb(var(--border))",
      },
    })
  }

  const removeFromCart = (gameId: string) => {
    const item = state.items.find((item) => item.game.id === gameId)
    dispatch({ type: "REMOVE_ITEM", payload: gameId })

    if (item) {
      toast.success(`${item.game.title} removed from cart`, {
        duration: 2000,
        style: {
          background: "rgb(var(--card))",
          color: "rgb(var(--foreground))",
          border: "1px solid rgb(var(--border))",
        },
      })
    }
  }

  const updateQuantity = (gameId: string, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { gameId, quantity } })
  }

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" })
    toast.success("Cart cleared", {
      duration: 2000,
      style: {
        background: "rgb(var(--card))",
        color: "rgb(var(--foreground))",
        border: "1px solid rgb(var(--border))",
      },
    })
  }

  const toggleCart = () => {
    dispatch({ type: "TOGGLE_CART" })
  }

  const closeCart = () => {
    dispatch({ type: "CLOSE_CART" })
  }

  const value: CartContextType = {
    ...state,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleCart,
    closeCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = (): CartContextType => {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
