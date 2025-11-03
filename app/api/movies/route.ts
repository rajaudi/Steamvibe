import { type NextRequest, NextResponse } from "next/server"
import { getMovies, addMovie } from "@/lib/movies"

export async function GET() {
  try {
    const movies = getMovies()
    return NextResponse.json(movies)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch movies" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const newMovie = addMovie(body)
    return NextResponse.json(newMovie, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create movie" }, { status: 400 })
  }
}
