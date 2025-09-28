"use client"

import type React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Filter, ChevronDown, Star, DollarSign, Gamepad2 } from "lucide-react"
import type { SearchFilters } from "../../types"
import Button from "../common/Button"
import { Card, CardContent, CardHeader, CardTitle } from "../common/Card"

interface GameFiltersProps {
  filters: SearchFilters
  onFiltersChange: (filters: SearchFilters) => void
  onClearFilters: () => void
  isOpen: boolean
  onToggle: () => void
}

const GameFilters: React.FC<GameFiltersProps> = ({ filters, onFiltersChange, onClearFilters, isOpen, onToggle }) => {
  const [priceRange, setPriceRange] = useState<[number, number]>([filters.minPrice || 0, filters.maxPrice || 100])

  const genres = [
    "Action",
    "Adventure",
    "RPG",
    "Strategy",
    "Simulation",
    "Sports",
    "Racing",
    "Puzzle",
    "Platformer",
    "Fighting",
    "Shooter",
    "Horror",
    "Indie",
    "Casual",
    "MMO",
    "Battle Royale",
    "Survival",
    "Sandbox",
  ]

  const platforms = [
    { id: "pc", name: "PC", icon: "monitor" },
    { id: "ps5", name: "PlayStation 5", icon: "gamepad-2" },
    { id: "xbox", name: "Xbox Series X/S", icon: "gamepad-2" },
    { id: "switch", name: "Nintendo Switch", icon: "gamepad-2" },
    { id: "mobile", name: "Mobile", icon: "smartphone" },
  ]

  const features = [
    "Single-player",
    "Multiplayer",
    "Co-op",
    "Online PvP",
    "Cross-platform",
    "Steam Achievements",
    "Cloud Saves",
    "Controller Support",
    "VR Support",
    "Mod Support",
    "Early Access",
    "Free-to-Play",
  ]

  const handleGenreChange = (genre: string) => {
    onFiltersChange({
      ...filters,
      genre: filters.genre === genre ? undefined : genre,
    })
  }

  const handlePlatformChange = (platform: string) => {
    onFiltersChange({
      ...filters,
      platform: filters.platform === platform ? undefined : platform,
    })
  }

  const handlePriceRangeChange = (min: number, max: number) => {
    setPriceRange([min, max])
    onFiltersChange({
      ...filters,
      minPrice: min,
      maxPrice: max,
    })
  }

  const handleRatingChange = (rating: number) => {
    onFiltersChange({
      ...filters,
      minRating: filters.minRating === rating ? undefined : rating,
    })
  }

  const activeFiltersCount = [
    filters.genre,
    filters.platform,
    filters.minPrice,
    filters.maxPrice,
    filters.minRating,
  ].filter(Boolean).length

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <Button variant="outline" onClick={onToggle} className="w-full justify-between bg-transparent">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            <span>Filters</span>
            {activeFiltersCount > 0 && (
              <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                {activeFiltersCount}
              </span>
            )}
          </div>
          <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </Button>
      </div>

      {/* Filter Panel */}
      <AnimatePresence>
        {(isOpen || window.innerWidth >= 1024) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:opacity-100 lg:h-auto"
          >
            <Card className="sticky top-20">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Filter className="w-5 h-5" />
                    Filters
                    {activeFiltersCount > 0 && (
                      <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                        {activeFiltersCount}
                      </span>
                    )}
                  </CardTitle>
                  {activeFiltersCount > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={onClearFilters}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      Clear All
                    </Button>
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Genre Filter */}
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Gamepad2 className="w-4 h-4" />
                    Genre
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {genres.map((genre) => (
                      <button
                        key={genre}
                        onClick={() => handleGenreChange(genre)}
                        className={`text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          filters.genre === genre
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {genre}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Platform Filter */}
                <div>
                  <h3 className="font-semibold mb-3">Platform</h3>
                  <div className="space-y-2">
                    {platforms.map((platform) => (
                      <button
                        key={platform.id}
                        onClick={() => handlePlatformChange(platform.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                          filters.platform === platform.id
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <Gamepad2 className="w-4 h-4" />
                        {platform.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    Price Range
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <label className="text-xs text-muted-foreground">Min</label>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={priceRange[0]}
                          onChange={(e) => handlePriceRangeChange(Number(e.target.value), priceRange[1])}
                          className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                        />
                        <div className="text-sm font-medium">${priceRange[0]}</div>
                      </div>
                      <div className="flex-1">
                        <label className="text-xs text-muted-foreground">Max</label>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={priceRange[1]}
                          onChange={(e) => handlePriceRangeChange(priceRange[0], Number(e.target.value))}
                          className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                        />
                        <div className="text-sm font-medium">${priceRange[1]}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Rating Filter */}
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Star className="w-4 h-4" />
                    Minimum Rating
                  </h3>
                  <div className="space-y-2">
                    {[4.5, 4.0, 3.5, 3.0].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => handleRatingChange(rating)}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                          filters.minRating === rating
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-muted-foreground"
                              }`}
                            />
                          ))}
                        </div>
                        <span>{rating}+ Stars</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Features Filter */}
                <div>
                  <h3 className="font-semibold mb-3">Features</h3>
                  <div className="grid grid-cols-1 gap-2">
                    {features.slice(0, 8).map((feature) => (
                      <label key={feature} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
                        />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default GameFilters
