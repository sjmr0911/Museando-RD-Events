import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ThemeProvider } from "@/components/theme-provider"
import { ClientInitializer } from "@/components/client-initializer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "MuseandoRD - Descubre Cultura e Historia Dominicana",
  description: "Reserva boletos para eventos exclusivos de museos y explora nuestros tours virtuales 3D",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // add suppressHydrationWarning to avoid html class/style hydration mismatches from next-themes
    <html lang="es" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <ClientInitializer />
          <Navigation />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
