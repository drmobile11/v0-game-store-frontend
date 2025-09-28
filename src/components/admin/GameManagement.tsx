"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Plus, Edit, Trash2, Search, Filter, MoreHorizontal } from "lucide-react"
import Button from "../common/Button"
import type { Game } from "../../types"

interface GameManagementProps {
  games: Game[]
  onCreateGame: () => void
  onEditGame: (game: Game) => void
  onDeleteGame: (gameId: string) => void
}

const GameManagement: React.FC<GameManagementProps> = ({ games, onCreateGame, onEditGame, onDeleteGame }) => {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedGenre, setSelectedGenre] = useState("")
  const [sortBy, setSortBy] = useState("title")

  const filteredGames = games.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesGenre = !selectedGenre || game.genre.includes(selectedGenre)
    return matchesSearch && matchesGenre
  })

  const sortedGames = [...filteredGames].sort((a, b) => {
    switch (sortBy) {
      case "title":
        return a.title.localeCompare(b.title)
      case "price":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "releaseDate":
        return new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
      default:
        return 0
    }
  })

  const genres = Array.from(new Set(games.flatMap((game) => game.genre)))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Game Management</h2>
          <p className="text-muted-foreground">Manage your game catalog</p>
        </div>
        <Button onClick={onCreateGame} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add New Game
        </Button>
      </div>

      {/* Filters */}
      <div className="glass p-4 rounded-lg border border-border">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <input
              type="text"
              placeholder="Search games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">All Genres</option>
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="title">Sort by Title</option>
            <option value="price">Sort by Price</option>
            <option value="rating">Sort by Rating</option>
            <option value="releaseDate">Sort by Release Date</option>
          </select>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {filteredGames.length} of {games.length} games
            </span>
          </div>
        </div>
      </div>

      {/* Games Table */}
      <div className="glass rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left p-4 font-medium text-foreground">Game</th>
                <th className="text-left p-4 font-medium text-foreground">Genre</th>
                <th className="text-left p-4 font-medium text-foreground">Price</th>
                <th className="text-left p-4 font-medium text-foreground">Rating</th>
                <th className="text-left p-4 font-medium text-foreground">Status</th>
                <th className="text-left p-4 font-medium text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedGames.map((game, index) => (
                <motion.tr
                  key={game.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-t border-border hover:bg-muted/30 transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src={game.images[0]?.url || "/placeholder.svg?height=40&width=60"}
                        alt={game.title}
                        className="w-15 h-10 object-cover rounded"
                      />
                      <div>
                        <p className="font-medium text-foreground">{game.title}</p>
                        <p className="text-sm text-muted-foreground">{game.developer}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {game.genre.slice(0, 2).map((g) => (
                        <span key={g} className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full">
                          {g}
                        </span>
                      ))}
                      {game.genre.length > 2 && (
                        <span className="text-xs text-muted-foreground">+{game.genre.length - 2}</span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div>
                      <p className="font-medium text-foreground">${game.price}</p>
                      {game.originalPrice && game.originalPrice > game.price && (
                        <p className="text-sm text-muted-foreground line-through">${game.originalPrice}</p>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-1">
                      <span className="text-yellow-500">★</span>
                      <span className="font-medium text-foreground">{game.rating}</span>
                      <span className="text-sm text-muted-foreground">({game.reviewCount})</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {game.isFeatured && (
                        <span className="px-2 py-1 bg-green-500/20 text-green-500 text-xs rounded-full">Featured</span>
                      )}
                      {game.isNew && (
                        <span className="px-2 py-1 bg-blue-500/20 text-blue-500 text-xs rounded-full">New</span>
                      )}
                      {game.isOnSale && (
                        <span className="px-2 py-1 bg-red-500/20 text-red-500 text-xs rounded-full">On Sale</span>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" onClick={() => onEditGame(game)} className="p-2">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDeleteGame(game.id)}
                        className="p-2 text-red-500 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-2">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default GameManagement
export { GameManagement }
