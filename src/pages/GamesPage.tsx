"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import Breadcrumb from "../components/common/Breadcrumb"
import GameFilters from "../components/games/GameFilters"
import GameGrid from "../components/games/GameGrid"
import type { SearchFilters } from "../types"

const GamesPage: React.FC = () => {
  const [filters, setFilters] = useState<SearchFilters>({
    page: 1,
    limit: 12,
    sortBy: "title",
    sortOrder: "asc",
  })
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)

  const breadcrumbItems = [{ label: "Games", current: true }]

  const handleFiltersChange = (newFilters: SearchFilters) => {
    setFilters(newFilters)
  }

  const handleClearFilters = () => {
    const clearedFilters: SearchFilters = {
      page: 1,
      limit: 12,
      sortBy: "title",
      sortOrder: "asc",
    }
    setFilters(clearedFilters)
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={breadcrumbItems} />

        {/* Page Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="neon-text">Game</span> Library
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Discover thousands of games across all genres and platforms. Find your next gaming adventure with our
            advanced filtering and search capabilities.
          </p>
        </motion.div>

        <div className="flex gap-8">
          {/* Sidebar Filters - Desktop */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <GameFilters
              filters={filters}
              onFiltersChange={handleFiltersChange}
              onClearFilters={handleClearFilters}
              isOpen={true}
              onToggle={() => {}}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Mobile Filters */}
            <div className="lg:hidden">
              <GameFilters
                filters={filters}
                onFiltersChange={handleFiltersChange}
                onClearFilters={handleClearFilters}
                isOpen={isFiltersOpen}
                onToggle={() => setIsFiltersOpen(!isFiltersOpen)}
              />
            </div>

            {/* Games Grid */}
            <GameGrid initialFilters={filters} />
          </div>
        </div>
      </main>

      <Footer />
    </motion.div>
  )
}

export default GamesPage
