"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Monitor, HardDrive, Cpu, MemoryStick, Gamepad2, Globe, Shield, Award } from "lucide-react"
import type { Game } from "../../types"

interface GameDetailsProps {
  game: Game
}

export const GameDetails: React.FC<GameDetailsProps> = ({ game }) => {
  const [activeTab, setActiveTab] = useState("overview")

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "requirements", label: "System Requirements" },
    { id: "features", label: "Features" },
  ]

  const systemRequirements = {
    minimum: {
      os: "Windows 10 64-bit",
      processor: "Intel Core i5-8400 / AMD Ryzen 5 2600",
      memory: "8 GB RAM",
      graphics: "NVIDIA GTX 1060 6GB / AMD RX 580 8GB",
      directx: "Version 12",
      storage: "50 GB available space",
    },
    recommended: {
      os: "Windows 11 64-bit",
      processor: "Intel Core i7-10700K / AMD Ryzen 7 3700X",
      memory: "16 GB RAM",
      graphics: "NVIDIA RTX 3070 / AMD RX 6700 XT",
      directx: "Version 12",
      storage: "50 GB available space (SSD recommended)",
    },
  }

  const getRequirementIcon = (key: string) => {
    switch (key) {
      case "os":
        return Monitor
      case "processor":
        return Cpu
      case "memory":
        return MemoryStick
      case "graphics":
        return Monitor
      case "storage":
        return HardDrive
      default:
        return Monitor
    }
  }

  return (
    <div className="space-y-8">
      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-slate-800/50 p-1 rounded-lg">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
              activeTab === tab.id
                ? "bg-purple-600 text-white shadow-lg"
                : "text-slate-400 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">About This Game</h3>
              <div className="prose prose-invert max-w-none">
                <p className="text-slate-300 leading-relaxed">{game.description}</p>
                <p className="text-slate-300 leading-relaxed mt-4">
                  Experience cutting-edge gameplay with stunning visuals and immersive storytelling. This game pushes
                  the boundaries of what's possible in modern gaming, featuring advanced AI, realistic physics, and a
                  dynamic world that responds to your choices.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-800/30 rounded-lg p-6 border border-slate-700/50">
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-purple-400" />
                  Game Info
                </h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Developer</span>
                    <span className="text-white">{game.developer}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Publisher</span>
                    <span className="text-white">{game.publisher}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Release Date</span>
                    <span className="text-white">{new Date(game.releaseDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Platforms</span>
                    <span className="text-white">{game.platforms.join(", ")}</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800/30 rounded-lg p-6 border border-slate-700/50">
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-400" />
                  Ratings & Reviews
                </h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Overall Rating</span>
                    <span className="text-white">{game.rating}/5.0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Reviews</span>
                    <span className="text-white">{game.reviewCount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Positive</span>
                    <span className="text-green-400">89%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">ESRB Rating</span>
                    <span className="text-white">M - Mature 17+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "requirements" && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Minimum Requirements */}
              <div className="bg-slate-800/30 rounded-lg p-6 border border-slate-700/50">
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-yellow-400" />
                  Minimum Requirements
                </h4>
                <div className="space-y-4">
                  {Object.entries(systemRequirements.minimum).map(([key, value]) => {
                    const Icon = getRequirementIcon(key)
                    return (
                      <div key={key} className="flex items-start gap-3">
                        <Icon className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                        <div className="flex-1">
                          <div className="text-sm text-slate-400 capitalize">{key.replace(/([A-Z])/g, " $1")}</div>
                          <div className="text-white text-sm">{value}</div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Recommended Requirements */}
              <div className="bg-slate-800/30 rounded-lg p-6 border border-slate-700/50">
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-green-400" />
                  Recommended Requirements
                </h4>
                <div className="space-y-4">
                  {Object.entries(systemRequirements.recommended).map(([key, value]) => {
                    const Icon = getRequirementIcon(key)
                    return (
                      <div key={key} className="flex items-start gap-3">
                        <Icon className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                        <div className="flex-1">
                          <div className="text-sm text-slate-400 capitalize">{key.replace(/([A-Z])/g, " $1")}</div>
                          <div className="text-white text-sm">{value}</div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "features" && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              {game.features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 p-4 bg-slate-800/30 rounded-lg border border-slate-700/50"
                >
                  <Gamepad2 className="w-5 h-5 text-purple-400 flex-shrink-0" />
                  <span className="text-white">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}
