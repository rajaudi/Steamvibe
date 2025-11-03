"use client"

import { Play, Info } from "lucide-react"
import { useEffect, useState } from "react"
import type { Movie } from "@/lib/movies"

export default function Hero() {
  const [featuredMovie, setFeaturedMovie] = useState<Movie | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFeaturedMovie = async () => {
      try {
        const response = await fetch("/api/movies")
        const movies = await response.json()
        const featured = movies.find((m: Movie) => m.featured) || movies[0]
        setFeaturedMovie(featured)
      } catch (error) {
        console.error("Failed to fetch featured movie:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedMovie()
  }, [])

  if (loading || !featuredMovie) {
    return <div className="relative h-96 md:h-[500px] w-full overflow-hidden pt-16 bg-card" />
  }

  return (
    <div className="relative h-96 md:h-[500px] w-full overflow-hidden pt-16">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('${featuredMovie.image}')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
      </div>

      <div className="relative h-full flex items-center px-4 md:px-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">{featuredMovie.title}</h2>
          <p className="text-sm md:text-lg text-gray-300 mb-2">
            {featuredMovie.genre.join(", ")} • {featuredMovie.releaseYear}
          </p>
          <p className="text-sm md:text-lg text-gray-300 mb-6 max-w-lg">{featuredMovie.description}</p>

          <div className="flex gap-4">
            <button className="flex items-center gap-2 bg-primary hover:bg-primary/80 text-primary-foreground px-6 py-3 rounded font-semibold transition">
              <Play size={20} className="fill-current" />
              Play
            </button>
            <button className="flex items-center gap-2 border border-gray-400 hover:border-primary hover:text-primary text-gray-300 px-6 py-3 rounded font-semibold transition">
              <Info size={20} />
              More Info
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
