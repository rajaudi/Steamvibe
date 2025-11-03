"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import type { Movie } from "@/lib/movies"

interface AdminFormProps {
  onSubmit: (data: Omit<Movie, "id">) => Promise<void>
  loading?: boolean
  submitLabel?: string
}

export default function AdminForm({ onSubmit, loading = false, submitLabel = "Add Movie" }: AdminFormProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    genre: "",
    releaseYear: new Date().getFullYear(),
    rating: 7.5,
    duration: 120,
    languages: "",
    featured: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await onSubmit({
      ...formData,
      genre: formData.genre.split(",").map((g) => g.trim()),
      languages: formData.languages.split(",").map((l) => l.trim()),
    })
    setFormData({
      title: "",
      description: "",
      image: "",
      genre: "",
      releaseYear: new Date().getFullYear(),
      rating: 7.5,
      duration: 120,
      languages: "",
      featured: false,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="title">Movie Title</Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="Enter movie title"
          required
        />
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Enter movie description"
          required
        />
      </div>

      <div>
        <Label htmlFor="image">Image URL</Label>
        <Input
          id="image"
          value={formData.image}
          onChange={(e) => setFormData({ ...formData, image: e.target.value })}
          placeholder="Enter image URL"
          required
        />
      </div>

      <div>
        <Label htmlFor="genre">Genres (comma-separated)</Label>
        <Input
          id="genre"
          value={formData.genre}
          onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
          placeholder="Sci-Fi, Action, Drama"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="duration">Duration (minutes)</Label>
          <Input
            id="duration"
            type="number"
            value={formData.duration}
            onChange={(e) => setFormData({ ...formData, duration: Number.parseInt(e.target.value) })}
            placeholder="120"
            min="1"
            required
          />
        </div>

        <div>
          <Label htmlFor="languages">Languages (comma-separated)</Label>
          <Input
            id="languages"
            value={formData.languages}
            onChange={(e) => setFormData({ ...formData, languages: e.target.value })}
            placeholder="English, Spanish, French"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="releaseYear">Release Year</Label>
          <Input
            id="releaseYear"
            type="number"
            value={formData.releaseYear}
            onChange={(e) => setFormData({ ...formData, releaseYear: Number.parseInt(e.target.value) })}
            required
          />
        </div>

        <div>
          <Label htmlFor="rating">Rating (0-10)</Label>
          <Input
            id="rating"
            type="number"
            step="0.1"
            min="0"
            max="10"
            value={formData.rating}
            onChange={(e) => setFormData({ ...formData, rating: Number.parseFloat(e.target.value) })}
            required
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input
          id="featured"
          type="checkbox"
          checked={formData.featured}
          onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
          className="w-4 h-4"
        />
        <Label htmlFor="featured" className="mb-0">
          Mark as featured
        </Label>
      </div>

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Submitting..." : submitLabel}
      </Button>
    </form>
  )
}
