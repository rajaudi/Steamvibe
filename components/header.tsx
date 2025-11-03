"use client"

import { useState } from "react"
import { Menu, Search, Bell, User, X } from "lucide-react"
import Link from "next/link"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black via-black/70 to-transparent">
      <div className="flex items-center justify-between px-4 py-4 md:px-8">
        <div className="flex items-center gap-8">
          <Link href="/">
            <h1 className="text-3xl font-bold text-primary">StreamVibe</h1>
          </Link>
          <nav className="hidden md:flex gap-6">
            <a href="#" className="text-sm hover:text-primary transition">
              Home
            </a>
            <a href="#" className="text-sm hover:text-primary transition">
              TV Shows
            </a>
            <a href="#" className="text-sm hover:text-primary transition">
              Movies
            </a>
            <a href="#" className="text-sm hover:text-primary transition">
              New & Popular
            </a>
            <Link href="/admin" className="text-sm hover:text-primary transition font-semibold">
              Admin
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:text-primary transition">
            <Search size={20} />
          </button>
          <button className="p-2 hover:text-primary transition">
            <Bell size={20} />
          </button>
          <button className="p-2 hover:text-primary transition">
            <User size={20} />
          </button>
          <button className="md:hidden p-2 hover:text-primary transition" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="md:hidden bg-black/95 px-4 py-4 space-y-3">
          <a href="#" className="block text-sm hover:text-primary transition">
            Home
          </a>
          <a href="#" className="block text-sm hover:text-primary transition">
            TV Shows
          </a>
          <a href="#" className="block text-sm hover:text-primary transition">
            Movies
          </a>
          <a href="#" className="block text-sm hover:text-primary transition">
            New & Popular
          </a>
          <Link href="/admin" className="block text-sm hover:text-primary transition font-semibold">
            Admin
          </Link>
        </nav>
      )}
    </header>
  )
}
