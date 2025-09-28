"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"
import type { Game } from "../types"
import { gameService } from "../services/gameService"
import { GameHero } from "../components/product/GameHero"
import { ScreenshotGallery } from "../components/product/ScreenshotGallery"
import { GameDetails } from "../components/product/GameDetails"
import { ReviewsSection } from "../components/product/ReviewsSection"
import { RelatedGames } from "../components/product/RelatedGames"
import { Button } from "../components/common/Button"
import { Breadcrumb } from "../components/common/Breadcrumb"

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const [game, setGame] = useState<Game | null>(null)
  const [relatedGames, setRelatedGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadGameData = async () => {
      if (!id) return

      try {
        setLoading(true)
        const [gameData, allGames] = await Promise.all([
          gameService.getGameById(id),
          gameService.getGames({ limit: 8 }),
        ])

        setGame(gameData)
        setRelatedGames(allGames.games)
      } catch (error) {
        console.error("Failed to load game data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadGameData()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400">Loading game details...</p>
        </div>
      </div>
    )
  }

  if (!game) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Game Not Found</h1>
          <p className="text-slate-400 mb-6">The game you're looking for doesn't exist.</p>
          <Button onClick={() => window.history.back()}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </div>
      </div>
    )
  }

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Games", href: "/games" },
    { label: game.title, href: `/games/${game.id}` },
  ]

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Hero Section */}
      <GameHero game={game} />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 space-y-16">
        {/* Breadcrumb */}
        <Breadcrumb items={breadcrumbItems} />

        {/* Screenshot Gallery */}
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <ScreenshotGallery images={game.images} title={game.title} />
        </motion.div>

        {/* Game Details */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <GameDetails game={game} />
        </motion.div>

        {/* Reviews Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <ReviewsSection gameId={game.id} averageRating={game.rating} totalReviews={game.reviewCount} />
        </motion.div>

        {/* Related Games */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <RelatedGames currentGameId={game.id} games={relatedGames} />
        </motion.div>
      </div>
    </div>
  )
}
