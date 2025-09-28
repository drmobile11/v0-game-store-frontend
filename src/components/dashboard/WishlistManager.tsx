"use client"

import type React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, Star, ShoppingCart, Trash2, Search } from "lucide-react"
import type { WishlistItem } from "../../types"
import { Button } from "../common/Button"
import { useCart } from "../../contexts/CartContext"
import { toast } from "react-hot-toast"

interface WishlistManagerProps {
  wishlistItems: WishlistItem[]
  onRemoveFromWishlist: (itemId: string) => void
}

export const WishlistManager: React.FC<WishlistManagerProps> = ({ wishlistItems, onRemoveFromWishlist }) => {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("dateAdded")
  const { addToCart } = useCart()

  const filteredItems = wishlistItems
    .filter(
      (item) =>
        item.game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.game.genres.some((genre) => genre.toLowerCase().includes(searchQuery.toLowerCase())),
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.game.title.localeCompare(b.game.title)
        case "price":
          return a.game.price - b.game.price
        case "rating":
          return b.game.rating - a.game.rating
        case "dateAdded":
        default:
          return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime()
      }
    })

  const handleAddToCart = (item: WishlistItem) => {
    addToCart(item.game)
    toast.success(`${item.game.title} added to cart!`, {
      style: {
        background: "rgba(15, 23, 42, 0.9)",
        color: "#e2e8f0",
        border: "1px solid rgba(139, 92, 246, 0.3)",
      },
    })
  }

  const handleRemoveFromWishlist = (item: WishlistItem) => {
    onRemoveFromWishlist(item.id)
    toast.success(`${item.game.title} removed from wishlist`, {
      style: {
        background: "rgba(15, 23, 42, 0.9)",
        color: "#e2e8f0",
        border: "1px solid rgba(139, 92, 246, 0.3)",
      },
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">My Wishlist</h2>
          <p className="text-slate-400">{wishlistItems.length} games saved</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search wishlist..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="dateAdded">Date Added</option>
            <option value="name">Name</option>
            <option value="price">Price</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="text-center py-12">
          <Heart className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">
            {searchQuery ? "No games found" : "Your wishlist is empty"}
          </h3>
          <p className="text-slate-400 mb-6">
            {searchQuery
              ? "Try adjusting your search terms"
              : "Add games to your wishlist to keep track of what you want to buy later!"}
          </p>
          {!searchQuery && <Button onClick={() => (window.location.href = "/games")}>Browse Games</Button>}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-800/30 rounded-lg border border-slate-700/50 overflow-hidden group hover:border-purple-500/50 transition-all duration-300"
              >
                {/* Game Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={item.game.images[0] || "/placeholder.svg"}
                    alt={item.game.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  {/* Quick Actions */}
                  <div className="absolute top-3 right-3 flex gap-2">
                    <button
                      onClick={() => handleRemoveFromWishlist(item)}
                      className="w-8 h-8 bg-black/50 hover:bg-red-500/50 rounded-full flex items-center justify-center text-white transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Price Badge */}
                  <div className="absolute bottom-3 left-3">
                    <div className="bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full">
                      <div className="flex items-center gap-2">
                        {item.game.originalPrice && item.game.originalPrice > item.game.price && (
                          <span className="text-xs text-slate-400 line-through">${item.game.originalPrice}</span>
                        )}
                        <span className="text-white font-semibold">${item.game.price}</span>
                        {item.game.originalPrice && item.game.originalPrice > item.game.price && (
                          <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded">
                            -{Math.round(((item.game.originalPrice - item.game.price) / item.game.originalPrice) * 100)}
                            %
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Game Info */}
                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="font-semibold text-white group-hover:text-purple-300 transition-colors line-clamp-1">
                      {item.game.title}
                    </h3>
                    <p className="text-sm text-slate-400 line-clamp-2 mt-1">{item.game.shortDescription}</p>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-white font-medium">{item.game.rating}</span>
                    </div>
                    <span className="text-xs text-slate-400">({item.game.reviewCount})</span>
                  </div>

                  {/* Genres */}
                  <div className="flex flex-wrap gap-1">
                    {item.game.genres.slice(0, 2).map((genre) => (
                      <span
                        key={genre}
                        className="px-2 py-1 text-xs bg-purple-500/20 text-purple-300 rounded border border-purple-500/30"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>

                  {/* Added Date */}
                  <p className="text-xs text-slate-500">Added {new Date(item.addedAt).toLocaleDateString()}</p>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      onClick={() => handleAddToCart(item)}
                      className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-sm py-2"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
