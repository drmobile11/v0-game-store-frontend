"use client"

import type React from "react"
import { motion } from "framer-motion"
import { Star, ShoppingCart } from "lucide-react"
import type { Game } from "../../types"
import { Button } from "../common/Button"
import { useCart } from "../../contexts/CartContext"
import { toast } from "react-hot-toast"

interface RelatedGamesProps {
  currentGameId: string
  games: Game[]
}

export const RelatedGames: React.FC<RelatedGamesProps> = ({ currentGameId, games }) => {
  const { addToCart } = useCart()

  // Filter out current game and get related games
  const relatedGames = games.filter((game) => game.id !== currentGameId).slice(0, 4)

  const handleAddToCart = (game: Game) => {
    addToCart(game)
    toast.success(`${game.title} added to cart!`, {
      style: {
        background: "rgba(15, 23, 42, 0.9)",
        color: "#e2e8f0",
        border: "1px solid rgba(139, 92, 246, 0.3)",
      },
    })
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">You Might Also Like</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {relatedGames.map((game, index) => (
          <motion.div
            key={game.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group bg-slate-800/30 rounded-lg overflow-hidden border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300"
          >
            {/* Game Image */}
            <div className="relative overflow-hidden">
              <img
                src={game.images[0] || "/placeholder.svg"}
                alt={game.title}
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

              {/* Quick Actions Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Button
                  onClick={() => handleAddToCart(game)}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transform scale-90 group-hover:scale-100 transition-transform duration-300"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </div>

              {/* Price Badge */}
              <div className="absolute top-3 right-3">
                <div className="bg-black/70 backdrop-blur-sm px-2 py-1 rounded text-white text-sm font-semibold">
                  ${game.price}
                </div>
              </div>

              {/* Discount Badge */}
              {game.originalPrice && game.originalPrice > game.price && (
                <div className="absolute top-3 left-3">
                  <div className="bg-green-500 px-2 py-1 rounded text-white text-xs font-bold">
                    -{Math.round(((game.originalPrice - game.price) / game.originalPrice) * 100)}%
                  </div>
                </div>
              )}
            </div>

            {/* Game Info */}
            <div className="p-4 space-y-3">
              <h3 className="font-semibold text-white group-hover:text-purple-300 transition-colors duration-200 line-clamp-1">
                {game.title}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm text-white font-medium">{game.rating}</span>
                </div>
                <span className="text-xs text-slate-400">({game.reviewCount})</span>
              </div>

              {/* Genres */}
              <div className="flex flex-wrap gap-1">
                {game.genres.slice(0, 2).map((genre) => (
                  <span
                    key={genre}
                    className="px-2 py-1 text-xs bg-purple-500/20 text-purple-300 rounded border border-purple-500/30"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              {/* Price */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {game.originalPrice && game.originalPrice > game.price && (
                    <span className="text-sm text-slate-500 line-through">${game.originalPrice}</span>
                  )}
                  <span className="text-lg font-bold text-white">${game.price}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
