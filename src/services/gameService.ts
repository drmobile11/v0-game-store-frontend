import type { Game, PaginatedResponse, SearchFilters, ApiResponse } from "../types"

// Mock data for games
const mockGames: Game[] = [
  {
    id: "1",
    title: "Cyber Nexus 2077",
    description:
      "An immersive cyberpunk RPG set in a dystopian future where technology and humanity collide. Navigate through neon-lit streets, make choices that matter, and uncover the truth behind the corporate conspiracy.",
    shortDescription: "Cyberpunk RPG with deep narrative choices",
    price: 59.99,
    originalPrice: 79.99,
    discount: 25,
    rating: 4.8,
    reviewCount: 15420,
    releaseDate: "2024-03-15",
    developer: "Neon Studios",
    publisher: "Future Games",
    genre: ["RPG", "Action", "Cyberpunk"],
    platforms: [
      { id: "pc", name: "PC", icon: "monitor" },
      { id: "ps5", name: "PlayStation 5", icon: "gamepad-2" },
      { id: "xbox", name: "Xbox Series X/S", icon: "gamepad-2" },
    ],
    tags: ["Open World", "Character Customization", "Choices Matter", "Futuristic"],
    images: [
      {
        id: "1",
        url: "/cyberpunk-city-neon.png",
        type: "hero",
        alt: "Cyber Nexus 2077 Hero Image",
      },
      {
        id: "2",
        url: "/cyberpunk-character-customization.jpg",
        type: "screenshot",
        alt: "Character Customization",
      },
      {
        id: "3",
        url: "/cyberpunk-combat-scene.jpg",
        type: "screenshot",
        alt: "Combat Scene",
      },
    ],
    systemRequirements: {
      minimum: {
        os: "Windows 10 64-bit",
        processor: "Intel Core i5-8400 / AMD Ryzen 5 2600",
        memory: "8 GB RAM",
        graphics: "NVIDIA GTX 1060 6GB / AMD RX 580 8GB",
        storage: "70 GB available space",
      },
      recommended: {
        os: "Windows 11 64-bit",
        processor: "Intel Core i7-10700K / AMD Ryzen 7 3700X",
        memory: "16 GB RAM",
        graphics: "NVIDIA RTX 3070 / AMD RX 6700 XT",
        storage: "70 GB SSD space",
      },
    },
    features: ["Single-player", "Steam Achievements", "Full controller support", "Cloud saves"],
    ageRating: "M",
    languages: ["English", "Spanish", "French", "German", "Japanese"],
    size: "68.5 GB",
    isFeatured: true,
    isTrending: true,
    isNew: false,
    isOnSale: true,
  },
  {
    id: "2",
    title: "Quantum Realms",
    description:
      "Explore infinite dimensions in this mind-bending puzzle-platformer. Master quantum mechanics to solve complex puzzles and navigate through parallel realities.",
    shortDescription: "Quantum physics puzzle-platformer",
    price: 29.99,
    rating: 4.6,
    reviewCount: 8750,
    releaseDate: "2024-01-20",
    developer: "Paradox Interactive",
    publisher: "Indie Collective",
    genre: ["Puzzle", "Platformer", "Indie"],
    platforms: [
      { id: "pc", name: "PC", icon: "monitor" },
      { id: "switch", name: "Nintendo Switch", icon: "gamepad-2" },
    ],
    tags: ["Physics", "Mind-bending", "Atmospheric", "Challenging"],
    images: [
      {
        id: "1",
        url: "/quantum-physics-abstract-dimensions.jpg",
        type: "hero",
        alt: "Quantum Realms Hero",
      },
    ],
    systemRequirements: {
      minimum: {
        os: "Windows 10 64-bit",
        processor: "Intel Core i3-6100 / AMD FX-6300",
        memory: "4 GB RAM",
        graphics: "NVIDIA GTX 750 Ti / AMD R7 260X",
        storage: "15 GB available space",
      },
      recommended: {
        os: "Windows 10 64-bit",
        processor: "Intel Core i5-8400 / AMD Ryzen 5 2600",
        memory: "8 GB RAM",
        graphics: "NVIDIA GTX 1060 / AMD RX 580",
        storage: "15 GB SSD space",
      },
    },
    features: ["Single-player", "Steam Achievements", "Partial controller support"],
    ageRating: "E10+",
    languages: ["English", "Spanish", "French"],
    size: "12.8 GB",
    isFeatured: false,
    isTrending: true,
    isNew: true,
    isOnSale: false,
  },
  {
    id: "3",
    title: "Stellar Conquest",
    description:
      "Command vast fleets across the galaxy in this epic space strategy game. Build your empire, forge alliances, and engage in massive battles among the stars.",
    shortDescription: "Epic space strategy and empire building",
    price: 49.99,
    rating: 4.7,
    reviewCount: 12300,
    releaseDate: "2023-11-10",
    developer: "Cosmic Games",
    publisher: "Strategy First",
    genre: ["Strategy", "Simulation", "Space"],
    platforms: [{ id: "pc", name: "PC", icon: "monitor" }],
    tags: ["4X", "Turn-Based", "Multiplayer", "Moddable"],
    images: [
      {
        id: "1",
        url: "/space-fleet-battle-stars.jpg",
        type: "hero",
        alt: "Stellar Conquest Space Battle",
      },
    ],
    systemRequirements: {
      minimum: {
        os: "Windows 10 64-bit",
        processor: "Intel Core i5-6600K / AMD Ryzen 5 1600",
        memory: "8 GB RAM",
        graphics: "NVIDIA GTX 1050 / AMD RX 560",
        storage: "25 GB available space",
      },
      recommended: {
        os: "Windows 11 64-bit",
        processor: "Intel Core i7-8700K / AMD Ryzen 7 2700X",
        memory: "16 GB RAM",
        graphics: "NVIDIA GTX 1660 / AMD RX 6600",
        storage: "25 GB SSD space",
      },
    },
    features: ["Single-player", "Multiplayer", "Steam Workshop", "Achievements"],
    ageRating: "T",
    languages: ["English", "Spanish", "French", "German", "Russian", "Chinese"],
    size: "22.1 GB",
    isFeatured: true,
    isTrending: false,
    isNew: false,
    isOnSale: false,
  },
]

class GameService {
  private static instance: GameService
  private games: Game[] = mockGames

  static getInstance(): GameService {
    if (!GameService.instance) {
      GameService.instance = new GameService()
    }
    return GameService.instance
  }

  async getGames(filters?: SearchFilters): Promise<ApiResponse<PaginatedResponse<Game>>> {
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      let filteredGames = [...this.games]

      // Apply filters
      if (filters) {
        if (filters.query) {
          const query = filters.query.toLowerCase()
          filteredGames = filteredGames.filter(
            (game) =>
              game.title.toLowerCase().includes(query) ||
              game.description.toLowerCase().includes(query) ||
              game.genre.some((g) => g.toLowerCase().includes(query)) ||
              game.tags.some((t) => t.toLowerCase().includes(query)),
          )
        }

        if (filters.genre) {
          filteredGames = filteredGames.filter((game) => game.genre.includes(filters.genre!))
        }

        if (filters.platform) {
          filteredGames = filteredGames.filter((game) => game.platforms.some((p) => p.id === filters.platform))
        }

        if (filters.minPrice !== undefined) {
          filteredGames = filteredGames.filter((game) => game.price >= filters.minPrice!)
        }

        if (filters.maxPrice !== undefined) {
          filteredGames = filteredGames.filter((game) => game.price <= filters.maxPrice!)
        }

        if (filters.minRating !== undefined) {
          filteredGames = filteredGames.filter((game) => game.rating >= filters.minRating!)
        }

        // Apply sorting
        if (filters.sortBy) {
          filteredGames.sort((a, b) => {
            let aValue: any, bValue: any

            switch (filters.sortBy) {
              case "title":
                aValue = a.title
                bValue = b.title
                break
              case "price":
                aValue = a.price
                bValue = b.price
                break
              case "rating":
                aValue = a.rating
                bValue = b.rating
                break
              case "releaseDate":
                aValue = new Date(a.releaseDate)
                bValue = new Date(b.releaseDate)
                break
              default:
                return 0
            }

            if (typeof aValue === "string") {
              return filters.sortOrder === "desc" ? bValue.localeCompare(aValue) : aValue.localeCompare(bValue)
            } else {
              return filters.sortOrder === "desc" ? bValue - aValue : aValue - bValue
            }
          })
        }
      }

      // Apply pagination
      const page = filters?.page || 1
      const limit = filters?.limit || 12
      const startIndex = (page - 1) * limit
      const endIndex = startIndex + limit
      const paginatedGames = filteredGames.slice(startIndex, endIndex)

      return {
        success: true,
        data: {
          data: paginatedGames,
          total: filteredGames.length,
          page,
          limit,
          totalPages: Math.ceil(filteredGames.length / limit),
        },
      }
    } catch (error) {
      return {
        success: false,
        error: "Failed to fetch games",
      }
    }
  }

  async getGameById(id: string): Promise<ApiResponse<Game>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 300))

      const game = this.games.find((g) => g.id === id)

      if (!game) {
        return {
          success: false,
          error: "Game not found",
        }
      }

      return {
        success: true,
        data: game,
      }
    } catch (error) {
      return {
        success: false,
        error: "Failed to fetch game",
      }
    }
  }

  async getFeaturedGames(): Promise<ApiResponse<Game[]>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 200))

      const featuredGames = this.games.filter((game) => game.isFeatured)

      return {
        success: true,
        data: featuredGames,
      }
    } catch (error) {
      return {
        success: false,
        error: "Failed to fetch featured games",
      }
    }
  }

  async getTrendingGames(): Promise<ApiResponse<Game[]>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 200))

      const trendingGames = this.games.filter((game) => game.isTrending)

      return {
        success: true,
        data: trendingGames,
      }
    } catch (error) {
      return {
        success: false,
        error: "Failed to fetch trending games",
      }
    }
  }

  async getNewReleases(): Promise<ApiResponse<Game[]>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 200))

      const newGames = this.games.filter((game) => game.isNew)

      return {
        success: true,
        data: newGames,
      }
    } catch (error) {
      return {
        success: false,
        error: "Failed to fetch new releases",
      }
    }
  }

  async getOnSaleGames(): Promise<ApiResponse<Game[]>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 200))

      const saleGames = this.games.filter((game) => game.isOnSale)

      return {
        success: true,
        data: saleGames,
      }
    } catch (error) {
      return {
        success: false,
        error: "Failed to fetch games on sale",
      }
    }
  }

  async searchGames(query: string): Promise<ApiResponse<Game[]>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 300))

      const searchResults = this.games.filter(
        (game) =>
          game.title.toLowerCase().includes(query.toLowerCase()) ||
          game.description.toLowerCase().includes(query.toLowerCase()) ||
          game.genre.some((g) => g.toLowerCase().includes(query.toLowerCase())) ||
          game.tags.some((t) => t.toLowerCase().includes(query.toLowerCase())),
      )

      return {
        success: true,
        data: searchResults,
      }
    } catch (error) {
      return {
        success: false,
        error: "Failed to search games",
      }
    }
  }

  // Admin methods
  async createGame(gameData: Omit<Game, "id">): Promise<ApiResponse<Game>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))

      const newGame: Game = {
        ...gameData,
        id: Date.now().toString(),
      }

      this.games.push(newGame)

      return {
        success: true,
        data: newGame,
      }
    } catch (error) {
      return {
        success: false,
        error: "Failed to create game",
      }
    }
  }

  async updateGame(id: string, gameData: Partial<Game>): Promise<ApiResponse<Game>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))

      const gameIndex = this.games.findIndex((g) => g.id === id)

      if (gameIndex === -1) {
        return {
          success: false,
          error: "Game not found",
        }
      }

      this.games[gameIndex] = { ...this.games[gameIndex], ...gameData }

      return {
        success: true,
        data: this.games[gameIndex],
      }
    } catch (error) {
      return {
        success: false,
        error: "Failed to update game",
      }
    }
  }

  async deleteGame(id: string): Promise<ApiResponse<boolean>> {
    try {
      await new Promise((resolve) => setTimeout(resolve, 300))

      const gameIndex = this.games.findIndex((g) => g.id === id)

      if (gameIndex === -1) {
        return {
          success: false,
          error: "Game not found",
        }
      }

      this.games.splice(gameIndex, 1)

      return {
        success: true,
        data: true,
      }
    } catch (error) {
      return {
        success: false,
        error: "Failed to delete game",
      }
    }
  }
}

const gameService = GameService.getInstance()
export default gameService
export { gameService }
