export interface Game {
  id: string
  title: string
  description: string
  shortDescription: string
  price: number
  originalPrice?: number
  discount?: number
  rating: number
  reviewCount: number
  releaseDate: string
  developer: string
  publisher: string
  genre: string[]
  platforms: Platform[]
  tags: string[]
  images: GameImage[]
  videos?: GameVideo[]
  systemRequirements: SystemRequirements
  features: string[]
  ageRating: string
  languages: string[]
  size: string
  isFeatured: boolean
  isTrending: boolean
  isNew: boolean
  isOnSale: boolean
}

export interface GameImage {
  id: string
  url: string
  type: "screenshot" | "artwork" | "logo" | "hero"
  alt: string
}

export interface GameVideo {
  id: string
  url: string
  thumbnail: string
  title: string
  type: "trailer" | "gameplay"
}

export interface SystemRequirements {
  minimum: Requirements
  recommended: Requirements
}

export interface Requirements {
  os: string
  processor: string
  memory: string
  graphics: string
  directX?: string
  storage: string
  soundCard?: string
  additionalNotes?: string
}

export interface Platform {
  id: string
  name: string
  icon: string
}

export interface User {
  id: string
  email: string
  username: string
  firstName: string
  lastName: string
  avatar?: string
  role: "user" | "admin" | "reseller"
  createdAt: string
  lastLogin?: string
  preferences: UserPreferences
  stats: UserStats
}

export interface UserPreferences {
  theme: "dark" | "light"
  language: string
  currency: string
  notifications: NotificationSettings
  privacy: PrivacySettings
}

export interface NotificationSettings {
  email: boolean
  push: boolean
  marketing: boolean
  gameUpdates: boolean
  priceAlerts: boolean
}

export interface PrivacySettings {
  profileVisibility: "public" | "friends" | "private"
  showGameLibrary: boolean
  showWishlist: boolean
  showActivity: boolean
}

export interface UserStats {
  gamesOwned: number
  totalSpent: number
  accountLevel: number
  achievementPoints: number
  reviewsWritten: number
}

export interface CartItem {
  game: Game
  quantity: number
  addedAt: string
}

export interface Order {
  id: string
  userId: string
  items: OrderItem[]
  subtotal: number
  tax: number
  total: number
  status: OrderStatus
  paymentMethod: PaymentMethod
  billingAddress: Address
  createdAt: string
  updatedAt: string
  gameKeys?: GameKey[]
}

export interface OrderItem {
  gameId: string
  title: string
  price: number
  quantity: number
}

export interface GameKey {
  id: string
  gameId: string
  key: string
  platform: string
  isRevealed: boolean
  revealedAt?: string
}

export type OrderStatus = "pending" | "processing" | "completed" | "cancelled" | "refunded"

export interface PaymentMethod {
  type: "card" | "paypal" | "crypto"
  last4?: string
  brand?: string
}

export interface Address {
  firstName: string
  lastName: string
  email: string
  phone?: string
  address1: string
  address2?: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface Review {
  id: string
  userId: string
  gameId: string
  rating: number
  title: string
  content: string
  helpful: number
  notHelpful: number
  createdAt: string
  updatedAt: string
  user: {
    username: string
    avatar?: string
  }
}

export interface WishlistItem {
  id: string
  userId: string
  gameId: string
  addedAt: string
  game: Game
}

export interface AdminAnalytics {
  revenue: {
    total: number
    thisMonth: number
    lastMonth: number
    growth: number
  }
  sales: {
    total: number
    thisMonth: number
    lastMonth: number
    growth: number
  }
  users: {
    total: number
    thisMonth: number
    lastMonth: number
    growth: number
  }
  orders: {
    total: number
    pending: number
    completed: number
    cancelled: number
  }
  topGames: Array<{
    id: string
    title: string
    sales: number
    revenue: number
  }>
  revenueChart: Array<{
    month: string
    revenue: number
    sales: number
  }>
}

export interface AdminStats {
  totalRevenue: number
  totalOrders: number
  totalUsers: number
  totalGames: number
  revenueGrowth: number
  orderGrowth: number
  userGrowth: number
  gameGrowth: number
  topSellingGames: Array<{
    game: Game
    sales: number
    revenue: number
  }>
  recentOrders: Order[]
  userActivity: Array<{
    date: string
    newUsers: number
    activeUsers: number
  }>
  revenueByMonth: Array<{
    month: string
    revenue: number
  }>
}

export interface FilterOptions {
  genres: string[]
  platforms: string[]
  priceRange: [number, number]
  rating: number
  features: string[]
  tags: string[]
}

export interface SortOption {
  value: string
  label: string
}

export interface SearchFilters {
  query: string
  genre?: string
  platform?: string
  minPrice?: number
  maxPrice?: number
  minRating?: number
  sortBy?: string
  sortOrder?: "asc" | "desc"
  page?: number
  limit?: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}
