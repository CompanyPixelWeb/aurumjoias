"use client"

import Link from "next/link"
import { ShoppingCart, Heart, Menu, X } from "lucide-react"
import { useState } from "react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur-md border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground text-sm font-light">A</span>
            </div>
            <span className="font-light text-lg tracking-widest text-foreground">AURUM</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/collections"
              className="text-foreground hover:text-primary transition-colors text-sm font-light tracking-wide"
            >
              COLEÇÕES
            </Link>
            <Link
              href="/about"
              className="text-foreground hover:text-primary transition-colors text-sm font-light tracking-wide"
            >
              SOBRE
            </Link>
            <Link
              href="/contact"
              className="text-foreground hover:text-primary transition-colors text-sm font-light tracking-wide"
            >
              CONTATO
            </Link>
            <Link
              href="/vip"
              className="text-foreground hover:text-primary transition-colors text-sm font-light tracking-wide"
            >
              VIP
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button className="hidden md:flex p-2 hover:bg-muted rounded-lg transition-colors">
              <Heart className="w-5 h-5 text-foreground" />
            </button>
            <button className="hidden md:flex p-2 hover:bg-muted rounded-lg transition-colors relative">
              <ShoppingCart className="w-5 h-5 text-foreground" />
              <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground w-5 h-5 rounded-full text-xs flex items-center justify-center">
                0
              </span>
            </button>
            <button className="hidden md:block px-6 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-light tracking-wide hover:opacity-90 transition-opacity">
              Agendar
            </button>

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-border pt-4 space-y-3">
            <Link
              href="/collections"
              className="block text-foreground hover:text-primary transition-colors text-sm font-light tracking-wide py-2"
            >
              COLEÇÕES
            </Link>
            <Link
              href="/about"
              className="block text-foreground hover:text-primary transition-colors text-sm font-light tracking-wide py-2"
            >
              SOBRE
            </Link>
            <Link
              href="/contact"
              className="block text-foreground hover:text-primary transition-colors text-sm font-light tracking-wide py-2"
            >
              CONTATO
            </Link>
            <Link
              href="/vip"
              className="block text-foreground hover:text-primary transition-colors text-sm font-light tracking-wide py-2"
            >
              VIP
            </Link>
            <div className="flex gap-3 pt-4">
              <button className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-light tracking-wide">
                Carrinho
              </button>
              <button className="flex-1 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-light tracking-wide">
                Agendar
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
