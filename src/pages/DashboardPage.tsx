"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { User, ShoppingBag, Heart, Settings, LogOut, Menu } from "lucide-react"
import { useAuth } from "../contexts/AuthContext"
import { DashboardStats } from "../components/dashboard/DashboardStats"
import { OrderHistory } from "../components/dashboard/OrderHistory"
import { ProfileSettings } from "../components/dashboard/ProfileSettings"
import { WishlistManager } from "../components/dashboard/WishlistManager"
import { Button } from "../components/common/Button"
import { userService } from "../services/userService"
import type { Order, WishlistItem, User as UserType } from "../types"

const tabs = [
  { id: "overview", label: "Overview", icon: User },
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "settings", label: "Settings", icon: Settings },
]

export const DashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState("overview")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [orders, setOrders] = useState<Order[]>([])
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([])
  const [loading, setLoading] = useState(true)
  const { user, logout } = useAuth()

  useEffect(() => {
    const loadDashboardData = async () => {
      if (!user) return

      try {
        setLoading(true)
        const [userOrders, userWishlist] = await Promise.all([
          userService.getUserOrders(user.id),
          userService.getUserWishlist(user.id),
        ])

        setOrders(userOrders)
        setWishlistItems(userWishlist)
      } catch (error) {
        console.error("Failed to load dashboard data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
  }, [user])

  const handleUpdateProfile = async (data: Partial<UserType>) => {
    if (!user) return

    try {
      await userService.updateUserProfile(user.id, data)
      // Update user context here
    } catch (error) {
      console.error("Failed to update profile:", error)
    }
  }

  const handleRemoveFromWishlist = async (itemId: string) => {
    try {
      await userService.removeFromWishlist(itemId)
      setWishlistItems((prev) => prev.filter((item) => item.id !== itemId))
    } catch (error) {
      console.error("Failed to remove from wishlist:", error)
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Please log in</h1>
          <p className="text-slate-400 mb-6">You need to be logged in to access your dashboard.</p>
          <Button onClick={() => (window.location.href = "/login")}>Log In</Button>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="flex">
        {/* Sidebar */}
        <div
          className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-800 border-r border-slate-700 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full">
            {/* User Info */}
            <div className="p-6 border-b border-slate-700">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                  {user.avatar ? (
                    <img src={user.avatar || "/placeholder.svg"} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-6 h-6 text-white" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-white truncate">
                    {user.firstName} {user.lastName}
                  </h3>
                  <p className="text-sm text-slate-400 truncate">@{user.username}</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4">
              <div className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id)
                        setSidebarOpen(false)
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                        activeTab === tab.id
                          ? "bg-purple-600 text-white"
                          : "text-slate-300 hover:bg-slate-700 hover:text-white"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      {tab.label}
                    </button>
                  )
                })}
              </div>
            </nav>

            {/* Logout */}
            <div className="p-4 border-t border-slate-700">
              <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-700 hover:text-white rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Log Out
              </button>
            </div>
          </div>
        </div>

        {/* Overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Main Content */}
        <div className="flex-1 lg:ml-0">
          {/* Mobile Header */}
          <div className="lg:hidden bg-slate-800 border-b border-slate-700 p-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setSidebarOpen(true)}
                className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-700 text-white"
              >
                <Menu className="w-5 h-5" />
              </button>
              <h1 className="text-lg font-semibold text-white">Dashboard</h1>
              <div className="w-10" />
            </div>
          </div>

          {/* Content */}
          <div className="p-6 lg:p-8">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === "overview" && (
                <div className="space-y-8">
                  <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {user.firstName}!</h1>
                    <p className="text-slate-400">Here's what's happening with your account</p>
                  </div>
                  <DashboardStats stats={user.stats} />
                  <div className="grid lg:grid-cols-2 gap-8">
                    <div>
                      <h2 className="text-xl font-bold text-white mb-4">Recent Orders</h2>
                      <OrderHistory orders={orders.slice(0, 3)} />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-white mb-4">Wishlist Items</h2>
                      <WishlistManager
                        wishlistItems={wishlistItems.slice(0, 3)}
                        onRemoveFromWishlist={handleRemoveFromWishlist}
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "orders" && <OrderHistory orders={orders} />}

              {activeTab === "wishlist" && (
                <WishlistManager wishlistItems={wishlistItems} onRemoveFromWishlist={handleRemoveFromWishlist} />
              )}

              {activeTab === "settings" && <ProfileSettings user={user} onUpdateProfile={handleUpdateProfile} />}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
