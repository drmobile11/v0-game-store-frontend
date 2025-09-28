"use client"

import type React from "react"
import { motion } from "framer-motion"
import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import HeroSection from "../components/home/HeroSection"
import FeaturedGamesCarousel from "../components/home/FeaturedGamesCarousel"
import PromotionalBanners from "../components/home/PromotionalBanners"
import TrendingGames from "../components/home/TrendingGames"
import NewsletterSignup from "../components/home/NewsletterSignup"

const HomePage: React.FC = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-background">
      <Header />

      <main>
        <HeroSection />
        <FeaturedGamesCarousel />
        <PromotionalBanners />
        <TrendingGames />
        <NewsletterSignup />
      </main>

      <Footer />
    </motion.div>
  )
}

export default HomePage
export { HomePage }
