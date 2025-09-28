"use client"

import type React from "react"
import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, Users, ShoppingCart, DollarSign, Package } from "lucide-react"
import { Line, Bar } from "react-chartjs-2"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js"
import type { AdminAnalytics } from "../../types"

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend)

interface AnalyticsDashboardProps {
  analytics: AdminAnalytics
}

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ analytics }) => {
  const statCards = [
    {
      title: "Total Revenue",
      value: `$${analytics.revenue.total.toLocaleString()}`,
      change: analytics.revenue.growth,
      icon: DollarSign,
      color: "text-green-500",
    },
    {
      title: "Total Sales",
      value: analytics.sales.total.toLocaleString(),
      change: analytics.sales.growth,
      icon: ShoppingCart,
      color: "text-blue-500",
    },
    {
      title: "Total Users",
      value: analytics.users.total.toLocaleString(),
      change: analytics.users.growth,
      icon: Users,
      color: "text-purple-500",
    },
    {
      title: "Pending Orders",
      value: analytics.orders.pending.toString(),
      change: 0,
      icon: Package,
      color: "text-orange-500",
    },
  ]

  const revenueChartData = {
    labels: analytics.revenueChart.map((item) => item.month),
    datasets: [
      {
        label: "Revenue",
        data: analytics.revenueChart.map((item) => item.revenue),
        borderColor: "rgb(139, 92, 246)",
        backgroundColor: "rgba(139, 92, 246, 0.1)",
        tension: 0.4,
      },
    ],
  }

  const salesChartData = {
    labels: analytics.revenueChart.map((item) => item.month),
    datasets: [
      {
        label: "Sales",
        data: analytics.revenueChart.map((item) => item.sales),
        backgroundColor: "rgba(59, 130, 246, 0.8)",
        borderColor: "rgb(59, 130, 246)",
        borderWidth: 1,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          color: "rgb(156, 163, 175)",
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: "rgb(156, 163, 175)",
        },
        grid: {
          color: "rgba(156, 163, 175, 0.1)",
        },
      },
      y: {
        ticks: {
          color: "rgb(156, 163, 175)",
        },
        grid: {
          color: "rgba(156, 163, 175, 0.1)",
        },
      },
    },
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass p-6 rounded-lg border border-border"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                {stat.change !== 0 && (
                  <div className="flex items-center mt-2">
                    {stat.change > 0 ? (
                      <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                    )}
                    <span className={`text-sm ${stat.change > 0 ? "text-green-500" : "text-red-500"}`}>
                      {stat.change > 0 ? "+" : ""}
                      {stat.change}%
                    </span>
                  </div>
                )}
              </div>
              <div className={`p-3 rounded-lg bg-muted ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="glass p-6 rounded-lg border border-border"
        >
          <h3 className="text-lg font-semibold text-foreground mb-4">Revenue Trend</h3>
          <Line data={revenueChartData} options={chartOptions} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="glass p-6 rounded-lg border border-border"
        >
          <h3 className="text-lg font-semibold text-foreground mb-4">Sales Volume</h3>
          <Bar data={salesChartData} options={chartOptions} />
        </motion.div>
      </div>

      {/* Top Games */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass p-6 rounded-lg border border-border"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4">Top Performing Games</h3>
        <div className="space-y-4">
          {analytics.topGames.map((game, index) => (
            <div key={game.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                  {index + 1}
                </div>
                <div>
                  <p className="font-medium text-foreground">{game.title}</p>
                  <p className="text-sm text-muted-foreground">{game.sales} sales</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-foreground">${game.revenue.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Revenue</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default AnalyticsDashboard
export { AnalyticsDashboard }
