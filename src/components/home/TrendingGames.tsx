"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Star, TrendingUp, ShoppingCart, Heart } from "lucide-react"
import type { Game } from "../../types"
import { formatPrice } from "../../lib/utils"
import { useCart } from "../../contexts/CartContext"
import Button from "../common/Button"
import { Card, CardContent } from "../common/Card"
import gameService from "../../services/gameService"

const TrendingGames: React.FC = () => {
  const [games, setGames] = useState<Game[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { addToCart } = useCart()

  useEffect(() => {
    const fetchTrendingGames = async () => {
      const response = await gameService.getTrendingGames()
      if (response.success && response.data) {
        setGames(response.data)
      }
      setIsLoading(false)
    }

    fetchTrendingGames()
  }, [])

  if (isLoading) {
    return (
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-64 mb-8" />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-80 bg-muted rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-muted/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <TrendingUp className="w-8 h-8 text-primary" />
            <h2 className="text-3xl sm:text-4xl font-bold">
              <span className="neon-text">Trending</span> Now
            </h2>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover what's hot in the gaming world right now
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card hover glass className="group overflow-hidden">
                <div className="relative">
                  <img
                    src={game.images[0]?.url || "/placeholder.svg?height=200&width=400"}
                    alt={game.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    {game.isNew && (
                      <span className="px-2 py-1 bg-accent text-accent-foreground text-xs rounded-full">New</span>
                    )}
                    {game.isOnSale && (
                      <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full">Sale</span>
                    )}
                  </div>

                  {/* Wishlist Button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute top-3 right-3 w-8 h-8 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Heart className="w-4 h-4" />
                  </motion.button>

                  {/* Quick Actions */}
                  <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => addToCart(game)} className="flex-1">
                        <ShoppingCart className="w-4 h-4 mr-1" />
                        Add to Cart
                      </Button>
                      <Button variant="outline" size="sm">
                        Details
                      </Button>
                    </div>
                  </div>
                </div>

                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg group-hover:text-primary transition-colors line-clamp-1">
                      {game.title}
                    </h3>
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span>{game.rating}</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{game.shortDescription}</p>

                  <div className="flex items-center gap-2 mb-3">
                    {game.genre.slice(0, 2).map((genre) => (
                      <span key={genre} className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
                        {genre}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {game.originalPrice && (
                        <span className="text-muted-foreground line-through text-sm">
                          {formatPrice(game.originalPrice)}
                        </span>
                      )}
                      <span className="text-lg font-bold text-primary">{formatPrice(game.price)}</span>
                      {game.discount && (
                        <span className="px-1.5 py-0.5 bg-accent text-accent-foreground text-xs rounded">
                          -{game.discount}%
                        </span>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg">
            View All Trending Games
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

export default TrendingGames
