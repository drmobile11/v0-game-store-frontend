import type { User, ApiResponse, UserPreferences } from "../types"

// Mock user data
const mockUsers: User[] = [
  {
    id: "1",
    email: "john.doe@example.com",
    username: "johndoe",
    firstName: "John",
    lastName: "Doe",
    avatar: "/diverse-user-avatars.png",
    role: "user",
    createdAt: "2023-01-15T10:30:00Z",
    lastLogin: "2024-03-20T14:22:00Z",
    preferences: {
      theme: "dark",
      language: "en",
      currency: "USD",
      notifications: {
        email: true,
        push: true,
        marketing: false,
        gameUpdates: true,
        priceAlerts: true,
      },
      privacy: {
        profileVisibility: "public",
        showGameLibrary: true,
        showWishlist: false,
        showActivity: true,
      },
    },
    stats: {
      gamesOwned: 42,
      totalSpent: 1250.99,
      accountLevel: 15,
      achievementPoints: 8750,
      reviewsWritten: 12,
    },
  },
]

class UserService {
  private static instance: UserService
  private users: User[] = mockUsers
  private currentUser: User | null = null

  static getInstance(): UserService {
    if (!UserService.instance) {
      UserService.instance = new UserService()
    }
    return UserService.instance
  }

  async login(email: string, password: string): Promise<ApiResponse<User>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Mock authentication - in real app, validate credentials
      const user = this.users.find((u) => u.email === email)

      if (!user) {
        return {
          success: false,
          error: "Invalid credentials",
        }
      }

      this.currentUser = user

      return {
        success: true,
        data: user,
      }
    } catch (error) {
      return {
        success: false,
        error: "Login failed",
      }
    }
  }

  async register(userData: {
    email: string
    username: string
    firstName: string
    lastName: string
    password: string
  }): Promise<ApiResponse<User>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Check if user already exists
      const existingUser = this.users.find((u) => u.email === userData.email || u.username === userData.username)

      if (existingUser) {
        return {
          success: false,
          error: "User already exists",
        }
      }

      const newUser: User = {
        id: Date.now().toString(),
        email: userData.email,
        username: userData.username,
        firstName: userData.firstName,
        lastName: userData.lastName,
        role: "user",
        createdAt: new Date().toISOString(),
        preferences: {
          theme: "dark",
          language: "en",
          currency: "USD",
          notifications: {
            email: true,
            push: true,
            marketing: false,
            gameUpdates: true,
            priceAlerts: true,
          },
          privacy: {
            profileVisibility: "public",
            showGameLibrary: true,
            showWishlist: false,
            showActivity: true,
          },
        },
        stats: {
          gamesOwned: 0,
          totalSpent: 0,
          accountLevel: 1,
          achievementPoints: 0,
          reviewsWritten: 0,
        },
      }

      this.users.push(newUser)
      this.currentUser = newUser

      return {
        success: true,
        data: newUser,
      }
    } catch (error) {
      return {
        success: false,
        error: "Registration failed",
      }
    }
  }

  async logout(): Promise<ApiResponse<boolean>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 300))

      this.currentUser = null

      return {
        success: true,
        data: true,
      }
    } catch (error) {
      return {
        success: false,
        error: "Logout failed",
      }
    }
  }

  async getCurrentUser(): Promise<ApiResponse<User | null>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 200))

      return {
        success: true,
        data: this.currentUser,
      }
    } catch (error) {
      return {
        success: false,
        error: "Failed to get current user",
      }
    }
  }

  async updateProfile(userId: string, updates: Partial<User>): Promise<ApiResponse<User>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))

      const userIndex = this.users.findIndex((u) => u.id === userId)

      if (userIndex === -1) {
        return {
          success: false,
          error: "User not found",
        }
      }

      this.users[userIndex] = { ...this.users[userIndex], ...updates }

      if (this.currentUser && this.currentUser.id === userId) {
        this.currentUser = this.users[userIndex]
      }

      return {
        success: true,
        data: this.users[userIndex],
      }
    } catch (error) {
      return {
        success: false,
        error: "Failed to update profile",
      }
    }
  }

  async updatePreferences(userId: string, preferences: UserPreferences): Promise<ApiResponse<User>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 300))

      const userIndex = this.users.findIndex((u) => u.id === userId)

      if (userIndex === -1) {
        return {
          success: false,
          error: "User not found",
        }
      }

      this.users[userIndex].preferences = preferences

      if (this.currentUser && this.currentUser.id === userId) {
        this.currentUser = this.users[userIndex]
      }

      return {
        success: true,
        data: this.users[userIndex],
      }
    } catch (error) {
      return {
        success: false,
        error: "Failed to update preferences",
      }
    }
  }

  // Admin methods
  async getAllUsers(): Promise<ApiResponse<User[]>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))

      return {
        success: true,
        data: this.users,
      }
    } catch (error) {
      return {
        success: false,
        error: "Failed to fetch users",
      }
    }
  }

  async deleteUser(userId: string): Promise<ApiResponse<boolean>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 300))

      const userIndex = this.users.findIndex((u) => u.id === userId)

      if (userIndex === -1) {
        return {
          success: false,
          error: "User not found",
        }
      }

      this.users.splice(userIndex, 1)

      return {
        success: true,
        data: true,
      }
    } catch (error) {
      return {
        success: false,
        error: "Failed to delete user",
      }
    }
  }
}

const userService = UserService.getInstance()
export default userService
export { userService }
