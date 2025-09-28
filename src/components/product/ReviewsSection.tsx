"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Star, ThumbsUp, ThumbsDown, Flag, User } from "lucide-react"
import { Button } from "../common/Button"

interface Review {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  rating: number
  title: string
  content: string
  date: string
  helpful: number
  notHelpful: number
  verified: boolean
}

interface ReviewsSectionProps {
  gameId: string
  averageRating: number
  totalReviews: number
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ gameId, averageRating, totalReviews }) => {
  const [sortBy, setSortBy] = useState("helpful")
  const [filterRating, setFilterRating] = useState("all")

  // Mock reviews data
  const reviews: Review[] = [
    {
      id: "1",
      userId: "1",
      userName: "GamerPro2024",
      rating: 5,
      title: "Absolutely Amazing!",
      content:
        "This game exceeded all my expectations. The graphics are stunning, the gameplay is smooth, and the story is captivating. I've been playing for hours and can't put it down!",
      date: "2024-01-15",
      helpful: 24,
      notHelpful: 2,
      verified: true,
    },
    {
      id: "2",
      userId: "2",
      userName: "CasualPlayer",
      rating: 4,
      title: "Great game with minor issues",
      content:
        "Really enjoying this game overall. The mechanics are solid and the world is immersive. Had a few minor bugs but nothing game-breaking. Definitely worth the price.",
      date: "2024-01-12",
      helpful: 18,
      notHelpful: 1,
      verified: true,
    },
    {
      id: "3",
      userId: "3",
      userName: "HardcoreGamer",
      rating: 3,
      title: "Good but not great",
      content:
        "The game has potential but feels a bit repetitive after a while. The graphics are nice but the AI could be better. It's decent for the price point.",
      date: "2024-01-10",
      helpful: 12,
      notHelpful: 8,
      verified: false,
    },
  ]

  const ratingDistribution = [
    { stars: 5, count: 156, percentage: 62 },
    { stars: 4, count: 78, percentage: 31 },
    { stars: 3, count: 12, percentage: 5 },
    { stars: 2, count: 3, percentage: 1 },
    { stars: 1, count: 2, percentage: 1 },
  ]

  const renderStars = (rating: number, size = "w-4 h-4") => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${size} ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-slate-600"}`}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Reviews & Ratings</h2>
        <Button
          variant="outline"
          className="border-purple-500/50 text-purple-300 hover:bg-purple-500/10 bg-transparent"
        >
          Write a Review
        </Button>
      </div>

      {/* Rating Overview */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Overall Rating */}
        <div className="bg-slate-800/30 rounded-lg p-6 border border-slate-700/50">
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">{averageRating}</div>
            {renderStars(averageRating, "w-6 h-6")}
            <div className="text-slate-400 text-sm mt-2">Based on {totalReviews.toLocaleString()} reviews</div>
          </div>
        </div>

        {/* Rating Distribution */}
        <div className="md:col-span-2 bg-slate-800/30 rounded-lg p-6 border border-slate-700/50">
          <h3 className="text-lg font-semibold text-white mb-4">Rating Breakdown</h3>
          <div className="space-y-3">
            {ratingDistribution.map((item) => (
              <div key={item.stars} className="flex items-center gap-3">
                <div className="flex items-center gap-1 w-16">
                  <span className="text-sm text-slate-400">{item.stars}</span>
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                </div>
                <div className="flex-1 bg-slate-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <span className="text-sm text-slate-400 w-12 text-right">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters and Sorting */}
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <div className="flex gap-4">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="helpful">Most Helpful</option>
            <option value="recent">Most Recent</option>
            <option value="rating-high">Highest Rating</option>
            <option value="rating-low">Lowest Rating</option>
          </select>
          <select
            value={filterRating}
            onChange={(e) => setFilterRating(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="all">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {reviews.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-slate-800/30 rounded-lg p-6 border border-slate-700/50"
          >
            <div className="flex items-start gap-4">
              {/* User Avatar */}
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                {review.userAvatar ? (
                  <img
                    src={review.userAvatar || "/placeholder.svg"}
                    alt={review.userName}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <User className="w-6 h-6 text-white" />
                )}
              </div>

              <div className="flex-1">
                {/* Review Header */}
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-semibold text-white">{review.userName}</span>
                  {review.verified && (
                    <span className="px-2 py-1 text-xs bg-green-500/20 text-green-400 rounded border border-green-500/30">
                      Verified Purchase
                    </span>
                  )}
                  <span className="text-slate-400 text-sm">{new Date(review.date).toLocaleDateString()}</span>
                </div>

                {/* Rating and Title */}
                <div className="flex items-center gap-3 mb-3">
                  {renderStars(review.rating)}
                  <h4 className="font-semibold text-white">{review.title}</h4>
                </div>

                {/* Review Content */}
                <p className="text-slate-300 leading-relaxed mb-4">{review.content}</p>

                {/* Review Actions */}
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-2 text-slate-400 hover:text-green-400 transition-colors">
                    <ThumbsUp className="w-4 h-4" />
                    <span className="text-sm">Helpful ({review.helpful})</span>
                  </button>
                  <button className="flex items-center gap-2 text-slate-400 hover:text-red-400 transition-colors">
                    <ThumbsDown className="w-4 h-4" />
                    <span className="text-sm">Not Helpful ({review.notHelpful})</span>
                  </button>
                  <button className="flex items-center gap-2 text-slate-400 hover:text-yellow-400 transition-colors">
                    <Flag className="w-4 h-4" />
                    <span className="text-sm">Report</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <Button
          variant="outline"
          className="border-purple-500/50 text-purple-300 hover:bg-purple-500/10 bg-transparent"
        >
          Load More Reviews
        </Button>
      </div>
    </div>
  )
}
