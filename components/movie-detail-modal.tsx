"use client"

import { X } from "lucide-react"
import type { Movie } from "@/lib/movies"

interface MovieDetailModalProps {
  movie: Movie | null
  onClose: () => void
}

export default function MovieDetailModal({ movie, onClose }: MovieDetailModalProps) {
  if (!movie) return null

  const hours = Math.floor(movie.duration / 60)
  const minutes = movie.duration % 60

  return (
    <div
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div className="bg-card rounded-lg w-full max-w-2xl my-auto" onClick={(e) => e.stopPropagation()}>
        {/* Header with close button */}
        <div className="relative">
          <img
            src={movie.image || "/placeholder.svg"}
            alt={movie.title}
            className="w-full h-64 object-cover rounded-t-lg"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/50 hover:bg-black/75 p-2 rounded-full transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Title and Rating */}
          <div>
            <h2 className="text-3xl font-bold mb-2">{movie.title}</h2>
            <div className="flex items-center gap-4 mb-3">
              <div className="flex items-center gap-1">
                <span className="text-yellow-500 text-lg">★</span>
                <span className="font-semibold">{movie.rating.toFixed(1)}/10</span>
              </div>
              <span className="text-muted-foreground">{movie.releaseYear}</span>
              <span className="px-3 py-1 bg-red-600/20 text-red-500 rounded text-sm">
                {hours}h {minutes}m
              </span>
            </div>
          </div>

          {/* Genres */}
          <div className="flex gap-2 flex-wrap">
            {movie.genre.map((g) => (
              <span key={g} className="px-3 py-1 bg-foreground/10 rounded-full text-sm">
                {g}
              </span>
            ))}
          </div>

          {/* Description */}
          <div>
            <h3 className="font-semibold text-sm text-muted-foreground mb-1">Description</h3>
            <p className="text-foreground/80 leading-relaxed">{movie.description}</p>
          </div>

          {/* Languages */}
          <div>
            <h3 className="font-semibold text-sm text-muted-foreground mb-2">Available Languages</h3>
            <div className="flex gap-2 flex-wrap">
              {movie.languages.map((lang) => (
                <span key={lang} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-full text-sm transition">
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6">
            <button className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded transition">
              Play
            </button>
            <button className="flex-1 bg-foreground/10 hover:bg-foreground/20 text-foreground font-semibold py-2 rounded transition">
              Add to List
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
