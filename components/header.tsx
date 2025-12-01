"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">

          {/* Logo corregido */}
          <div className="flex items-center">
            <img
              src="/logoTipo4.png"
              alt="Logo"
              className="h-16 w-auto object-contain"
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#que-es" className="text-gray-600 hover:text-[#9b1d1e] transition">¿Qué es?</Link>
            <Link href="#beneficios" className="text-gray-600 hover:text-[#9b1d1e] transition">Beneficios</Link>
            <Link href="#como-funciona" className="text-gray-600 hover:text-[#9b1d1e] transition">Cómo funciona</Link>
            <Link href="#precios" className="text-gray-600 hover:text-[#9b1d1e] transition">Precios</Link>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button className="text-[#9b1d1e] font-medium hover:text-[#6f1415] transition">Iniciar sesión</button>
            <button className="bg-[#9b1d1e] text-white px-6 py-2 rounded-full font-medium hover:bg-[#6f1415] transition">
              Registrarse
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-200 space-y-4">
            <Link href="#que-es" className="block text-gray-600 hover:text-[#9b1d1e]">¿Qué es?</Link>
            <Link href="#beneficios" className="block text-gray-600 hover:text-[#9b1d1e]">Beneficios</Link>
            <Link href="#como-funciona" className="block text-gray-600 hover:text-[#9b1d1e]">Cómo funciona</Link>
            <Link href="#precios" className="block text-gray-600 hover:text-[#9b1d1e]">Precios</Link>
            <button className="w-full bg-[#9b1d1e] text-white px-6 py-2 rounded-full font-medium hover:bg-[#6f1415]">
              Registrarse
            </button>
          </div>
        )}
      </nav>
    </header>
  )
}
