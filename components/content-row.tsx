"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { useRef, useEffect, useState } from "react"
import type { Movie } from "@/lib/movies"
import MovieDetailModal from "./movie-detail-modal"

interface ContentRowProps {
  title: string
}

export default function ContentRow({ title }: ContentRowProps) {
  const [items, setItems] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch("/api/movies")
        const movies = await response.json()
        setItems(movies)
      } catch (error) {
        console.error("Failed to fetch movies:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchMovies()
  }, [])

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 400
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  if (loading) {
    return (
      <div className="group relative">
        <h3 className="text-xl md:text-2xl font-bold mb-4">{title}</h3>
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <>
      <div className="group relative">
        <h3 className="text-xl md:text-2xl font-bold mb-4">{title}</h3>

        <div className="relative">
          <button
            onClick={() => scroll("left")}
            className="absolute -left-6 top-20 z-10 opacity-0 group-hover:opacity-100 bg-black/50 hover:bg-black/75 p-2 rounded-full transition hidden md:block"
          >
            <ChevronLeft size={24} />
          </button>

          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide"
            style={{ scrollBehavior: "smooth" }}
          >
            {items.map((item) => {
              const hours = Math.floor(item.duration / 60)
              const minutes = item.duration % 60

              return (
                <div
                  key={item.id}
                  className="flex-none w-40 md:w-48 group/item cursor-pointer hover:scale-105 transition duration-200"
                  onClick={() => setSelectedMovie(item)}
                >
                  <div className="bg-card rounded overflow-hidden aspect-[2/3] relative mb-2 group/image">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/image:opacity-100 transition flex flex-col items-center justify-center gap-2">
                      <span className="text-xs text-center px-2">★ {item.rating.toFixed(1)}</span>
                      <span className="text-xs bg-red-600 px-2 py-1 rounded">
                        {hours}h {minutes}m
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 truncate font-semibold">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.releaseYear}</p>
                </div>
              )
            })}
          </div>

          <button
            onClick={() => scroll("right")}
            className="absolute -right-6 top-20 z-10 opacity-0 group-hover:opacity-100 bg-black/50 hover:bg-black/75 p-2 rounded-full transition hidden md:block"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      <MovieDetailModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
    </>
  )
}
