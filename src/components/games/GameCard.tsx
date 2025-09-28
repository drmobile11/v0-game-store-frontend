"use client"

import type React from "react"
import { motion } from "framer-motion"
import { Star, ShoppingCart, Heart, Eye, Calendar, Users } from "lucide-react"
import type { Game } from "../../types"
import { formatPrice, formatDate } from "../../lib/utils"
import { useCart } from "../../contexts/CartContext"
import Button from "../common/Button"
import { Card, CardContent } from "../common/Card"

interface GameCardProps {
  game: Game
  viewMode: "grid" | "list"
  index: number
}

const GameCard: React.FC<GameCardProps> = ({ game, viewMode, index }) => {
  const { addToCart } = useCart()

  if (viewMode === "list") {
    return (
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }}>
        <Card hover className="group overflow-hidden">
          <div className="flex">
            {/* Image */}
            <div className="relative w-48 h-32 flex-shrink-0">
              <img
                src={game.images[0]?.url || "/placeholder.svg?height=128&width=192"}
                alt={game.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />

              {/* Badges */}
              <div className="absolute top-2 left-2 flex gap-1">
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
                className="absolute top-2 right-2 w-8 h-8 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Heart className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Content */}
            <div className="flex-1 p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors line-clamp-1">
                    {game.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-2">{game.developer}</p>
                </div>

                <div className="flex items-center gap-1 text-sm">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span>{game.rating}</span>
                  <span className="text-muted-foreground">({game.reviewCount.toLocaleString()})</span>
                </div>
              </div>

              <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{game.description}</p>

              <div className="flex items-center gap-2 mb-3">
                {game.genre.slice(0, 3).map((genre) => (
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
                  <span className="text-xl font-bold text-primary">{formatPrice(game.price)}</span>
                  {game.discount && (
                    <span className="px-2 py-1 bg-accent text-accent-foreground text-xs rounded">
                      -{game.discount}%
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-1" />
                    View
                  </Button>
                  <Button size="sm" onClick={() => addToCart(game)}>
                    <ShoppingCart className="w-4 h-4 mr-1" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    )
  }

  // Grid view
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
      <Card hover glass className="group overflow-hidden h-full">
        <div className="relative">
          <img
            src={game.images[0]?.url || "/placeholder.svg?height=200&width=300"}
            alt={game.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {game.isNew && <span className="px-2 py-1 bg-accent text-accent-foreground text-xs rounded-full">New</span>}
            {game.isOnSale && (
              <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full">Sale</span>
            )}
            {game.isTrending && (
              <span className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-full">Trending</span>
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
                <Eye className="w-4 h-4" />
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

          <p className="text-muted-foreground text-sm mb-2">{game.developer}</p>
          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{game.shortDescription}</p>

          <div className="flex items-center gap-2 mb-3">
            {game.genre.slice(0, 2).map((genre) => (
              <span key={genre} className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
                {genre}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>{formatDate(game.releaseDate)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              <span>{game.reviewCount.toLocaleString()}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {game.originalPrice && (
                <span className="text-muted-foreground line-through text-sm">{formatPrice(game.originalPrice)}</span>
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
  )
}

export default GameCard
