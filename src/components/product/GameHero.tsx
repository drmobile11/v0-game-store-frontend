"use client"

import type React from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Star, Calendar, Users, Trophy, ShoppingCart, Heart } from "lucide-react"
import type { Game } from "../../types"
import { Button } from "../common/Button"
import { useCart } from "../../contexts/CartContext"
import { toast } from "react-hot-toast"

interface GameHeroProps {
  game: Game
}

export const GameHero: React.FC<GameHeroProps> = ({ game }) => {
  const { addToCart } = useCart()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])

  const handleAddToCart = () => {
    addToCart(game)
    toast.success(`${game.title} added to cart!`, {
      style: {
        background: "rgba(15, 23, 42, 0.9)",
        color: "#e2e8f0",
        border: "1px solid rgba(139, 92, 246, 0.3)",
      },
    })
  }

  const handleWishlist = () => {
    toast.success(`${game.title} added to wishlist!`, {
      style: {
        background: "rgba(15, 23, 42, 0.9)",
        color: "#e2e8f0",
        border: "1px solid rgba(139, 92, 246, 0.3)",
      },
    })
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
      {/* Parallax Background */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{ backgroundImage: `url(${game.images[0]})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
      </motion.div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-purple-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-32 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Game Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Genre Tags */}
            <div className="flex flex-wrap gap-2">
              {game.genres.map((genre) => (
                <span
                  key={genre}
                  className="px-3 py-1 text-xs font-medium bg-purple-500/20 text-purple-300 rounded-full border border-purple-500/30"
                >
                  {genre}
                </span>
              ))}
            </div>

            {/* Title */}
            <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight">{game.title}</h1>

            {/* Rating and Stats */}
            <div className="flex items-center gap-6 text-sm text-slate-300">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium text-white">{game.rating}</span>
                <span>({game.reviewCount} reviews)</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{new Date(game.releaseDate).getFullYear()}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{game.players}</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">{game.description}</p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              {game.features.slice(0, 4).map((feature, index) => (
                <div key={index} className="flex items-center gap-2 text-slate-300">
                  <Trophy className="w-4 h-4 text-purple-400" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>

            {/* Price and Actions */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex items-center gap-2">
                {game.originalPrice && game.originalPrice > game.price && (
                  <span className="text-2xl text-slate-500 line-through">${game.originalPrice}</span>
                )}
                <span className="text-3xl font-bold text-white">${game.price}</span>
                {game.originalPrice && game.originalPrice > game.price && (
                  <span className="px-2 py-1 text-xs font-bold bg-green-500 text-white rounded">
                    -{Math.round(((game.originalPrice - game.price) / game.originalPrice) * 100)}%
                  </span>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <Button
                onClick={handleAddToCart}
                className="flex-1 lg:flex-none lg:px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              <Button
                onClick={handleWishlist}
                variant="outline"
                className="px-6 py-3 border-purple-500/50 text-purple-300 hover:bg-purple-500/10 rounded-lg transition-all duration-300 bg-transparent"
              >
                <Heart className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>

          {/* Game Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
              <img
                src={game.images[0] || "/placeholder.svg"}
                alt={game.title}
                className="relative w-full h-auto rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
