"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { BarChart3, Package, Users, ShoppingCart, Settings, Upload, FileText, LogOut } from "lucide-react"
import Button from "../components/common/Button"
import AnalyticsDashboard from "../components/admin/AnalyticsDashboard"
import GameManagement from "../components/admin/GameManagement"
import OrderManagement from "../components/admin/OrderManagement"
import UserManagement from "../components/admin/UserManagement"
import { adminService } from "../services/adminService"
import { gameService } from "../services/gameService"
import { userService } from "../services/userService"
import type { AdminAnalytics, Game, User, Order } from "../types"

const AdminPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState("analytics")
  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null)
  const [games, setGames] = useState<Game[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  const sidebarItems = [
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "games", label: "Game Management", icon: Package },
    { id: "orders", label: "Order Management", icon: ShoppingCart },
    { id: "users", label: "User Management", icon: Users },
    { id: "uploads", label: "Upload Center", icon: Upload },
    { id: "reports", label: "Reports", icon: FileText },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  // Mock orders data
  const mockOrders: Order[] = [
    {
      id: "ORD-001",
      userId: "1",
      items: [{ gameId: "1", title: "Cyber Nexus 2077", price: 59.99, quantity: 1 }],
      subtotal: 59.99,
      tax: 5.4,
      total: 65.39,
      status: "completed",
      paymentMethod: { type: "card", last4: "4242", brand: "visa" },
      billingAddress: {
        firstName: "John",
        lastName: "Doe",
        email: "john.doe@example.com",
        address1: "123 Main St",
        city: "San Francisco",
        state: "CA",
        zipCode: "94102",
        country: "US",
      },
      createdAt: "2024-03-20T10:30:00Z",
      updatedAt: "2024-03-20T11:00:00Z",
    },
    {
      id: "ORD-002",
      userId: "2",
      items: [{ gameId: "2", title: "Quantum Realms", price: 29.99, quantity: 1 }],
      subtotal: 29.99,
      tax: 2.7,
      total: 32.69,
      status: "pending",
      paymentMethod: { type: "paypal" },
      billingAddress: {
        firstName: "Jane",
        lastName: "Smith",
        email: "jane.smith@example.com",
        address1: "456 Oak Ave",
        city: "Los Angeles",
        state: "CA",
        zipCode: "90210",
        country: "US",
      },
      createdAt: "2024-03-21T14:15:00Z",
      updatedAt: "2024-03-21T14:15:00Z",
    },
  ]

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        const [analyticsRes, gamesRes, usersRes] = await Promise.all([
          adminService.getAnalytics(),
          gameService.getGames(),
          userService.getAllUsers(),
        ])

        if (analyticsRes.success) setAnalytics(analyticsRes.data)
        if (gamesRes.success) setGames(gamesRes.data.data)
        if (usersRes.success) setUsers(usersRes.data)
        setOrders(mockOrders)
      } catch (error) {
        console.error("Failed to load admin data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const handleCreateGame = () => {
    console.log("Create new game")
  }

  const handleEditGame = (game: Game) => {
    console.log("Edit game:", game.id)
  }

  const handleDeleteGame = (gameId: string) => {
    console.log("Delete game:", gameId)
  }

  const handleUpdateOrderStatus = async (orderId: string, status: string) => {
    try {
      await adminService.updateOrderStatus(orderId, status)
      setOrders(orders.map((order) => (order.id === orderId ? { ...order, status: status as any } : order)))
    } catch (error) {
      console.error("Failed to update order status:", error)
    }
  }

  const handleViewOrder = (order: Order) => {
    console.log("View order:", order.id)
  }

  const handleUpdateUserRole = async (userId: string, role: "user" | "admin" | "moderator") => {
    try {
      await adminService.updateUserRole(userId, role)
      setUsers(users.map((user) => (user.id === userId ? { ...user, role } : user)))
    } catch (error) {
      console.error("Failed to update user role:", error)
    }
  }

  const handleDeleteUser = (userId: string) => {
    console.log("Delete user:", userId)
  }

  const handleEditUser = (user: User) => {
    console.log("Edit user:", user.id)
  }

  const handleExportReport = async () => {
    try {
      const result = await adminService.exportRevenueReport("2024-01-01", "2024-06-30")
      if (result.success) {
        // Create and download CSV file
        const blob = new Blob([result.data], { type: "text/csv" })
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = "revenue-report.csv"
        a.click()
        window.URL.revokeObjectURL(url)
      }
    } catch (error) {
      console.error("Failed to export report:", error)
    }
  }

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      )
    }

    switch (activeTab) {
      case "analytics":
        return analytics ? <AnalyticsDashboard analytics={analytics} /> : null
      case "games":
        return (
          <GameManagement
            games={games}
            onCreateGame={handleCreateGame}
            onEditGame={handleEditGame}
            onDeleteGame={handleDeleteGame}
          />
        )
      case "orders":
        return (
          <OrderManagement
            orders={orders}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onViewOrder={handleViewOrder}
          />
        )
      case "users":
        return (
          <UserManagement
            users={users}
            onUpdateUserRole={handleUpdateUserRole}
            onDeleteUser={handleDeleteUser}
            onEditUser={handleEditUser}
          />
        )
      case "reports":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Reports</h2>
              <p className="text-muted-foreground">Generate and export business reports</p>
            </div>
            <div className="glass p-6 rounded-lg border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Revenue Report</h3>
              <p className="text-muted-foreground mb-4">Export detailed revenue data for analysis and reporting.</p>
              <Button onClick={handleExportReport} className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Export CSV Report
              </Button>
            </div>
          </div>
        )
      default:
        return (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {sidebarItems.find((item) => item.id === activeTab)?.label}
              </h3>
              <p className="text-muted-foreground">This section is under development.</p>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Sidebar */}
        <motion.div
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          className="w-64 bg-card border-r border-border min-h-screen"
        >
          <div className="p-6">
            <div className="flex items-center space-x-2 mb-8">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <span className="text-xl font-bold neon-text">Admin Panel</span>
            </div>

            <nav className="space-y-2">
              {sidebarItems.map((item) => (
                <motion.button
                  key={item.id}
                  whileHover={{ x: 4 }}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === item.id
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </motion.button>
              ))}
            </nav>
          </div>

          <div className="absolute bottom-6 left-6 right-6">
            <Button variant="ghost" className="w-full flex items-center space-x-3 justify-start">
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </Button>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="p-8">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {renderContent()}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminPage
export { AdminPage }
