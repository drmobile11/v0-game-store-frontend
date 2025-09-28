"use client"

import type React from "react"
import { useState, useEffect, useCallback } from "react"
import { Grid3X3, List, SortAsc, Search, Loader2 } from "lucide-react"
import type { Game, SearchFilters, SortOption } from "../../types"
import { debounce } from "../../lib/utils"
import Button from "../common/Button"
import GameCard from "./GameCard"
import gameService from "../../services/gameService"

interface GameGridProps {
  initialFilters?: SearchFilters
}

const GameGrid: React.FC<GameGridProps> = ({ initialFilters = {} }) => {
  const [games, setGames] = useState<Game[]>([])
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [searchQuery, setSearchQuery] = useState(initialFilters.query || "")
  const [filters, setFilters] = useState<SearchFilters>({
    page: 1,
    limit: 12,
    sortBy: "title",
    sortOrder: "asc",
    ...initialFilters,
  })
  const [pagination, setPagination] = useState({
    total: 0,
    totalPages: 0,
    currentPage: 1,
  })

  const sortOptions: SortOption[] = [
    { value: "title", label: "Name A-Z" },
    { value: "title-desc", label: "Name Z-A" },
    { value: "price", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "rating-desc", label: "Rating: High to Low" },
    { value: "releaseDate-desc", label: "Release Date: Newest" },
    { value: "releaseDate", label: "Release Date: Oldest" },
  ]

  const fetchGames = useCallback(async (searchFilters: SearchFilters, append = false) => {
    if (append) {
      setIsLoadingMore(true)
    } else {
      setIsLoading(true)
    }

    try {
      const response = await gameService.getGames(searchFilters)

      if (response.success && response.data) {
        const newGames = response.data.data

        if (append) {
          setGames((prev) => [...prev, ...newGames])
        } else {
          setGames(newGames)
        }

        setPagination({
          total: response.data.total,
          totalPages: response.data.totalPages,
          currentPage: response.data.page,
        })
      }
    } catch (error) {
      console.error("Failed to fetch games:", error)
    } finally {
      setIsLoading(false)
      setIsLoadingMore(false)
    }
  }, [])

  // Debounced search
  const debouncedSearch = useCallback(
    debounce((query: string) => {
      const newFilters = { ...filters, query, page: 1 }
      setFilters(newFilters)
      fetchGames(newFilters)
    }, 300),
    [filters, fetchGames],
  )

  useEffect(() => {
    debouncedSearch(searchQuery)
  }, [searchQuery, debouncedSearch])

  useEffect(() => {
    fetchGames(filters)
  }, [])

  const handleSortChange = (sortValue: string) => {
    const [sortBy, sortOrder] = sortValue.includes("-desc")
      ? [sortValue.replace("-desc", ""), "desc"]
      : [sortValue, "asc"]

    const newFilters = { ...filters, sortBy, sortOrder: sortOrder as "asc" | "desc", page: 1 }
    setFilters(newFilters)
    fetchGames(newFilters)
  }

  const handleLoadMore = () => {
    if (pagination.currentPage < pagination.totalPages) {
      const newFilters = { ...filters, page: pagination.currentPage + 1 }
      setFilters(newFilters)
      fetchGames(newFilters, true)
    }
  }

  const handleFiltersChange = (newFilters: SearchFilters) => {
    const updatedFilters = { ...newFilters, page: 1 }
    setFilters(updatedFilters)
    fetchGames(updatedFilters)
  }

  return (
    <div className="space-y-6">
      {/* Search and Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <input
            type="text"
            placeholder="Search games..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">
          {/* Sort */}
          <div className="flex items-center gap-2">
            <SortAsc className="w-4 h-4 text-muted-foreground" />
            <select
              value={`${filters.sortBy}${filters.sortOrder === "desc" ? "-desc" : ""}`}
              onChange={(e) => handleSortChange(e.target.value)}
              className="bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center bg-muted rounded-lg p-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded transition-colors ${
                viewMode === "grid"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded transition-colors ${
                viewMode === "list"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Results Info */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{isLoading ? "Loading..." : `Showing ${games.length} of ${pagination.total} games`}</span>
        {searchQuery && <span>Search results for "{searchQuery}"</span>}
      </div>

      {/* Games Grid/List */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : games.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-muted-foreground mb-4">No games found matching your criteria</div>
          <Button
            variant="outline"
            onClick={() => {
              setSearchQuery("")
              setFilters({ page: 1, limit: 12, sortBy: "title", sortOrder: "asc" })
              fetchGames({ page: 1, limit: 12, sortBy: "title", sortOrder: "asc" })
            }}
          >
            Clear Filters
          </Button>
        </div>
      ) : (
        <div
          className={
            viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "space-y-4"
          }
        >
          {games.map((game, index) => (
            <GameCard key={game.id} game={game} viewMode={viewMode} index={index} />
          ))}
        </div>
      )}

      {/* Load More */}
      {!isLoading && pagination.currentPage < pagination.totalPages && (
        <div className="text-center pt-8">
          <Button onClick={handleLoadMore} isLoading={isLoadingMore} variant="outline" size="lg">
            {isLoadingMore ? "Loading..." : "Load More Games"}
          </Button>
        </div>
      )}
    </div>
  )
}

export default GameGrid
