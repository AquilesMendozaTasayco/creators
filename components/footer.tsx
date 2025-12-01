import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-5 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#9b1d1e] flex items-center justify-center font-bold">CC</div>
              <span className="font-bold">Connect Creators</span>
            </div>
            <p className="text-gray-400 text-sm">La plataforma que conecta creadores con marcas.</p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-bold mb-4">Producto</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link href="#" className="hover:text-white transition">
                  Características
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Precios
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Seguridad
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold mb-4">Empresa</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link href="#" className="hover:text-white transition">
                  Acerca de
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Contacto
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Carreras
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Prensa
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link href="#" className="hover:text-white transition">
                  Privacidad
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Términos
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Cookies
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Compliance
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold mb-4">Síguenos</h4>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-[#9b1d1e] transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#9b1d1e] transition">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#9b1d1e] transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#9b1d1e] transition">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>&copy; 2025 Connect Creators. Todos los derechos reservados.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition">
              Privacidad
            </Link>
            <Link href="#" className="hover:text-white transition">
              Términos
            </Link>
            <Link href="#" className="hover:text-white transition">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
