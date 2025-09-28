"use client"

import type React from "react"
import { motion } from "framer-motion"
import { ShoppingBag, Trophy, Star, TrendingUp, Calendar } from "lucide-react"
import type { UserStats } from "../../types"

interface DashboardStatsProps {
  stats: UserStats
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({ stats }) => {
  const statCards = [
    {
      title: "Games Owned",
      value: stats.gamesOwned,
      icon: ShoppingBag,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/30",
    },
    {
      title: "Total Spent",
      value: `$${stats.totalSpent.toFixed(2)}`,
      icon: TrendingUp,
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/30",
    },
    {
      title: "Account Level",
      value: stats.accountLevel,
      icon: Trophy,
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/30",
    },
    {
      title: "Achievement Points",
      value: stats.achievementPoints.toLocaleString(),
      icon: Star,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statCards.map((card, index) => {
        const Icon = card.icon
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`${card.bgColor} ${card.borderColor} border rounded-lg p-6 backdrop-blur-sm`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${card.color} flex items-center justify-center`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-white">{card.value}</p>
                <p className="text-sm text-slate-400">{card.title}</p>
              </div>
            </div>
            <div className="flex items-center text-sm text-slate-300">
              <Calendar className="w-4 h-4 mr-1" />
              <span>Updated today</span>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
