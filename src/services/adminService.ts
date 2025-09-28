import type { ApiResponse, AdminAnalytics } from "../types"

// Mock analytics data
const mockAnalytics: AdminAnalytics = {
  revenue: {
    total: 125000,
    thisMonth: 15000,
    lastMonth: 12000,
    growth: 25,
  },
  sales: {
    total: 2500,
    thisMonth: 320,
    lastMonth: 280,
    growth: 14.3,
  },
  users: {
    total: 15000,
    thisMonth: 1200,
    lastMonth: 950,
    growth: 26.3,
  },
  orders: {
    total: 2800,
    pending: 45,
    completed: 2650,
    cancelled: 105,
  },
  topGames: [
    { id: "1", title: "Cyber Nexus 2077", sales: 450, revenue: 26955 },
    { id: "2", title: "Quantum Realms", sales: 320, revenue: 9597 },
    { id: "3", title: "Stellar Conquest", sales: 280, revenue: 13997 },
  ],
  revenueChart: [
    { month: "Jan", revenue: 8000, sales: 180 },
    { month: "Feb", revenue: 9500, sales: 210 },
    { month: "Mar", revenue: 12000, sales: 280 },
    { month: "Apr", revenue: 11000, sales: 250 },
    { month: "May", revenue: 13500, sales: 320 },
    { month: "Jun", revenue: 15000, sales: 350 },
  ],
}

class AdminService {
  private static instance: AdminService

  static getInstance(): AdminService {
    if (!AdminService.instance) {
      AdminService.instance = new AdminService()
    }
    return AdminService.instance
  }

  async getAnalytics(): Promise<ApiResponse<AdminAnalytics>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 800))

      return {
        success: true,
        data: mockAnalytics,
      }
    } catch (error) {
      return {
        success: false,
        error: "Failed to fetch analytics",
      }
    }
  }

  async exportRevenueReport(startDate: string, endDate: string): Promise<ApiResponse<string>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Mock CSV data
      const csvData = `Date,Revenue,Sales,Orders
2024-01-01,8000,180,200
2024-02-01,9500,210,230
2024-03-01,12000,280,310
2024-04-01,11000,250,275
2024-05-01,13500,320,355
2024-06-01,15000,350,380`

      return {
        success: true,
        data: csvData,
      }
    } catch (error) {
      return {
        success: false,
        error: "Failed to export report",
      }
    }
  }

  async updateUserRole(userId: string, role: "user" | "admin" | "moderator"): Promise<ApiResponse<boolean>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Mock role update
      return {
        success: true,
        data: true,
      }
    } catch (error) {
      return {
        success: false,
        error: "Failed to update user role",
      }
    }
  }

  async updateOrderStatus(orderId: string, status: string): Promise<ApiResponse<boolean>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 300))

      return {
        success: true,
        data: true,
      }
    } catch (error) {
      return {
        success: false,
        error: "Failed to update order status",
      }
    }
  }
}

const adminService = AdminService.getInstance()
export default adminService
export { adminService }
