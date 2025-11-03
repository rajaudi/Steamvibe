"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import AdminForm from "@/components/admin-form"
import Footer from "@/components/footer"
import type { Movie } from "@/lib/movies"
import { Trash2, Edit2, Plus } from "lucide-react"

export default function AdminPage() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchMovies()
  }, [])

  const fetchMovies = async () => {
    try {
      const response = await fetch("/api/movies")
      const data = await response.json()
      setMovies(data)
    } catch (error) {
      console.error("Failed to fetch movies:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddMovie = async (movieData: Omit<Movie, "id">) => {
    setSubmitting(true)
    try {
      const response = await fetch("/api/movies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(movieData),
      })
      if (response.ok) {
        await fetchMovies()
      }
    } catch (error) {
      console.error("Failed to add movie:", error)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteMovie = async (id: string) => {
    if (confirm("Are you sure you want to delete this movie?")) {
      try {
        const response = await fetch(`/api/movies/${id}`, {
          method: "DELETE",
        })
        if (response.ok) {
          await fetchMovies()
        }
      } catch (error) {
        console.error("Failed to delete movie:", error)
      }
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex-1">
        <main className="bg-background">
          <div className="bg-zinc-900 border-b border-zinc-800 py-8">
            <div className="max-w-6xl mx-auto px-4 md:px-8">
              <h1 className="text-4xl font-bold text-white">Admin Dashboard</h1>
              <p className="text-zinc-400 mt-2">Manage your StreamVibe movie catalog</p>
            </div>
          </div>

          <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold">All Movies</h2>
                <p className="text-muted-foreground text-sm">Total: {movies.length} movies</p>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" className="gap-2">
                    <Plus size={20} />
                    Add New Movie
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Movie</DialogTitle>
                    <DialogDescription>Add a new movie to your catalog</DialogDescription>
                  </DialogHeader>
                  <AdminForm onSubmit={handleAddMovie} loading={submitting} submitLabel="Add Movie" />
                </DialogContent>
              </Dialog>
            </div>

            {loading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading movies...</p>
              </div>
            ) : movies.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <p className="text-muted-foreground">No movies yet. Add your first movie!</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {movies.map((movie) => (
                  <Card key={movie.id} className="overflow-hidden hover:shadow-lg transition flex flex-col">
                    <div className="aspect-[2/3] overflow-hidden bg-card">
                      <img
                        src={movie.image || "/placeholder.svg"}
                        alt={movie.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardHeader className="p-4 flex-1">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex-1">
                          <CardTitle className="text-lg line-clamp-2">{movie.title}</CardTitle>
                          <CardDescription className="text-xs">{movie.releaseYear}</CardDescription>
                        </div>
                        {movie.featured && (
                          <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded whitespace-nowrap">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">{movie.description}</p>
                    </CardHeader>
                    <CardContent className="px-4 pb-4">
                      <div className="flex items-center justify-between mb-4 text-sm">
                        <span className="font-semibold">★ {movie.rating.toFixed(1)}</span>
                        <span className="text-xs text-muted-foreground">{movie.genre.join(", ")}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                          <Edit2 size={16} className="mr-2" />
                          Edit
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          className="flex-1"
                          onClick={() => handleDeleteMovie(movie.id)}
                        >
                          <Trash2 size={16} className="mr-2" />
                          Delete
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
      <Footer />
    </div>
  )
}
