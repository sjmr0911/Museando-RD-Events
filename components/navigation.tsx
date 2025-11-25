"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Calendar, Settings, LogIn, UserPlus, LogOut, User } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    // Check for logged in user in localStorage
    const userData = localStorage.getItem("museumUser")
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("museumUser")
    localStorage.removeItem("museumToken")
    setUser(null)
    window.location.href = "/"
  }

  const navItems = [
    { href: "/", label: "Inicio", icon: null },
    { href: "/eventos", label: "Eventos", icon: Calendar },
    { href: "/tour-virtual", label: "Tour Virtual", icon: null },
    { href: "/museos", label: "Museos", icon: null },
    { href: "/acerca", label: "Acerca de", icon: null },
  ]

  return (
    <nav className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">M</span>
            </div>
            <span className="font-bold text-xl text-gray-900">MuseandoRD</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-600 hover:text-gray-900 transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-sm text-gray-600">Hola, {user.firstName}</span>
                {user.role === "admin" ? (
                  <Button variant="ghost" asChild>
                    <Link href="/admin" className="flex items-center gap-2">
                      <Settings className="w-4 h-4" />
                      Admin
                    </Link>
                  </Button>
                ) : null}
                <Button variant="ghost" asChild>
                  <Link href="/perfil" className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Perfil
                  </Link>
                </Button>
                <Button variant="ghost" onClick={handleLogout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Cerrar Sesión
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/iniciar-sesion" className="flex items-center gap-2">
                    <LogIn className="w-4 h-4" />
                    Iniciar Sesión
                  </Link>
                </Button>
                <Button asChild>
                  <Link href="/registrarse" className="flex items-center gap-2">
                    <UserPlus className="w-4 h-4" />
                    Registrarse
                  </Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex flex-col space-y-4 mt-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-gray-600 hover:text-gray-900 transition-colors font-medium py-2"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="border-t pt-4 space-y-2">
                  {user ? (
                    <>
                      <div className="text-sm text-gray-600 mb-4">Hola, {user.firstName}</div>
                      {user.role === "admin" ? (
                        <Button variant="ghost" className="w-full justify-start" asChild>
                          <Link href="/admin" onClick={() => setIsOpen(false)}>
                            <Settings className="w-4 h-4 mr-2" />
                            Admin
                          </Link>
                        </Button>
                      ) : null}
                      <Button variant="ghost" className="w-full justify-start" asChild>
                        <Link href="/perfil" onClick={() => setIsOpen(false)}>
                          <User className="w-4 h-4 mr-2" />
                          Perfil
                        </Link>
                      </Button>
                      <Button variant="ghost" className="w-full justify-start" onClick={handleLogout}>
                        <LogOut className="w-4 h-4 mr-2" />
                        Cerrar Sesión
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button variant="ghost" className="w-full justify-start" asChild>
                        <Link href="/iniciar-sesion" onClick={() => setIsOpen(false)}>
                          <LogIn className="w-4 h-4 mr-2" />
                          Iniciar Sesión
                        </Link>
                      </Button>
                      <Button className="w-full" asChild>
                        <Link href="/registrarse" onClick={() => setIsOpen(false)}>
                          <UserPlus className="w-4 h-4 mr-2" />
                          Registrarse
                        </Link>
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
