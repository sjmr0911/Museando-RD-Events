import Link from "next/link"
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="font-bold text-xl">MuseandoRD</span>
            </div>
            <p className="text-gray-400">
              Conectando a los entusiastas de la cultura dominicana con experiencias museísticas extraordinarias a
              través de tecnología innovadora y eventos curados.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
              <Instagram className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/eventos" className="text-gray-400 hover:text-white">
                  Explorar Eventos
                </Link>
              </li>
              <li>
                <Link href="/tour-virtual" className="text-gray-400 hover:text-white">
                  Tour Virtual
                </Link>
              </li>
              <li>
                <Link href="/museos" className="text-gray-400 hover:text-white">
                  Museos Asociados
                </Link>
              </li>
              <li>
                <Link href="/acerca" className="text-gray-400 hover:text-white">
                  Acerca de Nosotros
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Soporte</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/ayuda" className="text-gray-400 hover:text-white">
                  Centro de Ayuda
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-gray-400 hover:text-white">
                  Contáctanos
                </Link>
              </li>
              <li>
                <Link href="/politica-reservas" className="text-gray-400 hover:text-white">
                  Política de Reservas
                </Link>
              </li>
              <li>
                <Link href="/reembolsos" className="text-gray-400 hover:text-white">
                  Reembolsos
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-gray-400">info@museandord.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-gray-400">+1 (809) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-gray-400">Av. Máximo Gómez, Santo Domingo</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 MuseandoRD. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
