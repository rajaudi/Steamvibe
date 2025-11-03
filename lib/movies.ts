export interface Movie {
  id: string
  title: string
  description: string
  image: string
  genre: string[]
  releaseYear: number
  rating: number
  duration: number // in minutes
  languages: string[]
  featured?: boolean
}

// Mock database - stored in memory (for demo purposes)
const moviesDatabase: Movie[] = [
  {
    id: "1",
    title: "Dune: Part Two",
    description:
      "Paul Atreides travels to the dangerous planet Arrakis to ensure the future of his family and people. An epic continuation of the saga.",
    image: "/dune-desert-scifi-movie-poster.jpg",
    genre: ["Sci-Fi", "Adventure"],
    releaseYear: 2024,
    rating: 8.5,
    duration: 166,
    languages: ["English", "Arabic", "Spanish"],
    featured: true,
  },
  {
    id: "2",
    title: "Inception",
    description:
      "A skilled thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea.",
    image: "/inception-movie-poster-dreams.jpg",
    genre: ["Sci-Fi", "Thriller"],
    releaseYear: 2010,
    rating: 8.8,
    duration: 148,
    languages: ["English", "French", "Japanese"],
  },
  {
    id: "3",
    title: "The Shawshank Redemption",
    description:
      "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    image: "/shawshank-redemption-poster.png",
    genre: ["Drama"],
    releaseYear: 1994,
    rating: 9.3,
    duration: 142,
    languages: ["English"],
  },
  {
    id: "4",
    title: "Interstellar",
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    image: "/interstellar-space-movie-poster.jpg",
    genre: ["Sci-Fi", "Drama"],
    releaseYear: 2014,
    rating: 8.6,
    duration: 169,
    languages: ["English", "German", "Chinese"],
  },
  {
    id: "5",
    title: "The Dark Knight",
    description:
      "Batman faces a new criminal mastermind who wants to plunge Gotham into anarchy. A stunning action-thriller.",
    image: "/dark-knight-batman-movie-poster.jpg",
    genre: ["Action", "Crime"],
    releaseYear: 2008,
    rating: 9.0,
    duration: 152,
    languages: ["English", "Spanish", "Russian"],
  },
  {
    id: "6",
    title: "Pulp Fiction",
    description:
      "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in tales of violence and redemption.",
    image: "/pulp-fiction-poster.png",
    genre: ["Crime", "Drama"],
    releaseYear: 1994,
    rating: 8.9,
    duration: 154,
    languages: ["English", "French"],
  },
  {
    id: "7",
    title: "Avatar: The Way of Water",
    description: "Jake Sully lives as a Na'vi and starts a family, but must protect his people from threats.",
    image: "/avatar-way-of-water-movie-poster.jpg",
    genre: ["Sci-Fi", "Adventure"],
    releaseYear: 2022,
    rating: 7.8,
    duration: 192,
    languages: ["English", "Na'vi", "Spanish"],
  },
  {
    id: "8",
    title: "The Matrix",
    description:
      "A computer hacker learns about the true nature of his reality and his role in the war against its controllers.",
    image: "/matrix-movie-poster.png",
    genre: ["Sci-Fi", "Action"],
    releaseYear: 1999,
    rating: 8.7,
    duration: 136,
    languages: ["English", "Japanese"],
  },
]

export function getMovies(): Movie[] {
  return moviesDatabase
}

export function getMovieById(id: string): Movie | undefined {
  return moviesDatabase.find((movie) => movie.id === id)
}

export function addMovie(movie: Omit<Movie, "id">): Movie {
  const newMovie: Movie = {
    ...movie,
    id: Date.now().toString(),
  }
  moviesDatabase.push(newMovie)
  return newMovie
}

export function updateMovie(id: string, updates: Partial<Movie>): Movie | undefined {
  const index = moviesDatabase.findIndex((m) => m.id === id)
  if (index > -1) {
    moviesDatabase[index] = { ...moviesDatabase[index], ...updates }
    return moviesDatabase[index]
  }
  return undefined
}

export function deleteMovie(id: string): boolean {
  const index = moviesDatabase.findIndex((m) => m.id === id)
  if (index > -1) {
    moviesDatabase.splice(index, 1)
    return true
  }
  return false
}
