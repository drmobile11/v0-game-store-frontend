"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Star, ShoppingCart } from "lucide-react"
import type { Game } from "../../types"
import { formatPrice } from "../../lib/utils"
import { useCart } from "../../contexts/CartContext"
import Button from "../common/Button"
import gameService from "../../services/gameService"

const FeaturedGamesCarousel: React.FC = () => {
  const [games, setGames] = useState<Game[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const { addToCart } = useCart()

  useEffect(() => {
    const fetchFeaturedGames = async () => {
      const response = await gameService.getFeaturedGames()
      if (response.success && response.data) {
        setGames(response.data)
      }
      setIsLoading(false)
    }

    fetchFeaturedGames()
  }, [])

  // Auto-rotation
  useEffect(() => {
    if (games.length === 0) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % games.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [games.length])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % games.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + games.length) % games.length)
  }

  if (isLoading) {
    return (
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-64 mb-8" />
            <div className="h-96 bg-muted rounded-2xl" />
          </div>
        </div>
      </section>
    )
  }

  if (games.length === 0) return null

  const currentGame = games[currentIndex]

  return (
    <section className="py-16 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="neon-text">Featured</span> Games
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our handpicked selection of the most exciting games
          </p>
        </motion.div>

        <div className="relative">
          {/* Main Carousel */}
          <div className="relative h-96 sm:h-[500px] rounded-2xl overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 300 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -300 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <img
                  src={currentGame.images[0]?.url || "/placeholder.svg?height=500&width=800"}
                  alt={currentGame.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />

                {/* Game Info Overlay */}
                <div className="absolute inset-0 flex items-center">
                  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-2xl">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center gap-2 mb-4"
                      >
                        {currentGame.genre.slice(0, 3).map((genre) => (
                          <span
                            key={genre}
                            className="px-3 py-1 bg-primary/20 border border-primary/30 rounded-full text-primary text-sm"
                          >
                            {genre}
                          </span>
                        ))}
                      </motion.div>

                      <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-3xl sm:text-4xl font-bold mb-4 text-balance"
                      >
                        {currentGame.title}
                      </motion.h3>

                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-muted-foreground text-lg mb-6 text-pretty"
                      >
                        {currentGame.shortDescription}
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="flex items-center gap-4 mb-6"
                      >
                        <div className="flex items-center gap-1">
                          <Star className="w-5 h-5 text-yellow-400 fill-current" />
                          <span className="font-semibold">{currentGame.rating}</span>
                          <span className="text-muted-foreground">({currentGame.reviewCount.toLocaleString()})</span>
                        </div>

                        <div className="flex items-center gap-2">
                          {currentGame.originalPrice && (
                            <span className="text-muted-foreground line-through">
                              {formatPrice(currentGame.originalPrice)}
                            </span>
                          )}
                          <span className="text-2xl font-bold text-primary">{formatPrice(currentGame.price)}</span>
                          {currentGame.discount && (
                            <span className="px-2 py-1 bg-accent text-accent-foreground text-sm rounded">
                              -{currentGame.discount}%
                            </span>
                          )}
                        </div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="flex gap-4"
                      >
                        <Button onClick={() => addToCart(currentGame)} className="group">
                          <ShoppingCart className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                          Add to Cart
                        </Button>
                        <Button variant="outline">View Details</Button>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-background/80 backdrop-blur-sm border border-border rounded-full flex items-center justify-center hover:bg-background transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-background/80 backdrop-blur-sm border border-border rounded-full flex items-center justify-center hover:bg-background transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-6 gap-2">
            {games.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-primary neon-glow"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedGamesCarousel
