"use client"

import { useState } from "react"
import { Menu, X, Phone } from "lucide-react"

const NAV_ITEMS = [
  { label: "Services", id: "services" },
  { label: "About", id: "about" },
  { label: "How It Works", id: "how-it-works" },
  { label: "Reviews", id: "reviews" },
  { label: "Contact", id: "contact" },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) element.scrollIntoView({ behavior: "smooth" })
    setIsMenuOpen(false)
  }

  return (
    <header className="bg-[#0f1d36] sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-[4.25rem]">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex-shrink-0 text-left hover:opacity-80 transition-opacity"
          >
            <div className="text-white font-bold text-base tracking-tight leading-tight">
              BRISON CULPEPPER
            </div>
            <div className="text-gray-400 text-[0.65rem] tracking-[0.2em] uppercase mt-0.5">
              Moving &amp; Junk Removal
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-gray-300 hover:text-white transition-colors text-sm tracking-wide"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+16782375235"
              className="text-gray-300 hover:text-white transition-colors text-sm flex items-center gap-1.5"
            >
              <Phone size={14} />
              (678) 237-5235
            </a>
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-[#c41e3a] hover:bg-red-700 text-white px-5 py-2 text-sm font-semibold tracking-wide transition-colors"
            >
              GET A QUOTE
            </button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-white p-1"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden py-5 border-t border-white/10 flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-gray-300 hover:text-white text-left text-sm tracking-wide py-1"
              >
                {item.label}
              </button>
            ))}
            <a
              href="tel:+16782375235"
              className="text-gray-300 hover:text-white text-sm flex items-center gap-1.5 py-1"
            >
              <Phone size={14} />
              (678) 237-5235
            </a>
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-[#c41e3a] hover:bg-red-700 text-white py-2.5 text-sm font-semibold tracking-wide w-full mt-1 transition-colors"
            >
              GET A QUOTE
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
