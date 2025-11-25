"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, ExternalLink, Eye } from "lucide-react"
import Link from "next/link"

const virtualTours = [
  {
    id: 1,
    name: "Museo Alcázar de Colón",
    location: "Alcázar de Colón, Ciudad Colonial, Santo Domingo",
    image: "https://museosrd.gob.do/wp-content/uploads/2017/09/IMG_7406-HDR-scaled-e1724276149688-768x768.jpg",
    tag: "Historia Colonial",
    tourUrl: "https://museosrd.gob.do/recorridos-virtuales/recorrido-virtual-museo-alcazar-de-colon/",
    museumUrl: "https://museosrd.gob.do/museos/museo-alcazar-de-colon/",
  },
  {
    id: 2,
    name: "Museo de las Casas Reales",
    location: "Calle Las Damas, Ciudad Colonial, Santo Domingo",
    image: "https://museosrd.gob.do/wp-content/uploads/2017/11/IMG_7448-768x490.jpg",
    tag: "Historia Colonial",
    tourUrl: "https://museosrd.gob.do/recorridos-virtuales/recorrido-virtual-museo-de-las-casas-reales/",
    museumUrl: "https://museosrd.gob.do/museos/museo-de-las-casas-reales/",
  },
  {
    id: 3,
    name: "Museo Fortaleza de Santo Domingo (Ozama)",
    location: "Fortaleza de Santo Domingo, Ciudad Colonial, Santo Domingo",
    image: "https://museosrd.gob.do/wp-content/uploads/2017/11/IMG_7457-e1724277885861.jpg",
    tag: "Fortaleza Militar",
    tourUrl: "https://museosrd.gob.do/recorridos-virtuales/recorrido-virtual-museo-fortaleza-de-santo-domingo/",
    museumUrl: "https://museosrd.gob.do/museos/museo-fortaleza-de-santo-domingo/",
  },
  {
    id: 4,
    name: "Museo de la Familia Dominicana del Siglo XIX",
    location: "Casa de Tostado, Ciudad Colonial, Santo Domingo",
    image: "https://museosrd.gob.do/wp-content/uploads/2017/11/IMG_7100-HDR-LQ-e1724276673964.jpg",
    tag: "Vida Cotidiana",
    tourUrl: "https://museosrd.gob.do/recorridos-virtuales/recorrido-virtual-museo-de-la-familia-dominicana-del-siglo-xix/",
    museumUrl: "https://museosrd.gob.do/museos/museo-de-la-familia-dominicana/",
  },
  {
    id: 5,
    name: "Museo Faro a Colón",
    location: "Santo Domingo Este, República Dominicana",
    image: "https://museosrd.gob.do/wp-content/uploads/2017/11/1400-Faro-a-Col%C3%B3n-1.jpg",
    tag: "Monumento Histórico",
    tourUrl: "https://museosrd.gob.do/recorridos-virtuales/recorrido-virtual-museo-faro-a-colon/",
    museumUrl: "https://museosrd.gob.do/museos/museo-faro-a-colon/",
  },
  {
    id: 6,
    name: "Museo Fortaleza San Felipe",
    location: "Puerto Plata, República Dominicana",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyRsH0RZsbZ0dC_okhkLvNeP-EX1b8MaBU1Q&s",
    tag: "Fortaleza Costera",
    tourUrl: "https://museosrd.gob.do/recorridos-virtuales/recorrido-virtual-museo-fortaleza-san-felipe/",
    museumUrl: "https://museosrd.gob.do/museos/museo-fortaleza-san-felipe/",
  },
  {
    id: 7,
    name: "Museo Casa Fuerte Juan Ponce de León",
    location: "San Rafael del Yuma, República Dominicana",
    image: "https://museosrd.gob.do/wp-content/uploads/2017/11/JPL_9.jpg",
    tag: "Casa Colonial",
    tourUrl: "https://museosrd.gob.do/recorridos-virtuales/recorrido-virtual-museo-casa-fuerte-juan-ponce-de-leon/",
    museumUrl: "https://museosrd.gob.do/museos/museo-casa-fuerte-juan-ponce-de-leon/",
  },
  {
    id: 8,
    name: "Museo del Monumento a los Héroes de la Restauración",
    location: "Santiago de los Caballeros, República Dominicana",
    image: "https://museosrd.gob.do/wp-content/uploads/2017/11/MHR_1.jpg",
    tag: "Historia Nacional",
    tourUrl: "https://museosrd.gob.do/recorridos-virtuales/museo-del-monumento-a-los-heroes-de-la-restauracion/",
    museumUrl: "https://museosrd.gob.do/museos/monumentos-a-los-heroes-de-la-restauracion/",
  },
  {
    id: 9,
    name: "Museo 26 de Julio",
    location: "Moca, Provincia Espaillat, República Dominicana",
    image: "https://museosrd.gob.do/wp-content/uploads/2017/11/image_content_5300558_20150726195909.jpg",
    tag: "Memoria Histórica",
    tourUrl: "https://museosrd.gob.do/recorridos-virtuales/recorrido-virtual-museo-26-de-julio/",
    museumUrl: "https://museosrd.gob.do/museos/museo-26-de-julio/",
  },
  {
    id: 10,
    name: "Museo de Arte Moderno",
    location: "Plaza de la Cultura, Santo Domingo",
    image: "https://museosrd.gob.do/wp-content/uploads/2017/11/20210312_0914130-1.jpg",
    tag: "Arte Contemporáneo",
    tourUrl: "https://museosrd.gob.do/recorridos-virtuales/recorrido-virtual-museo-de-arte-moderno/",
    museumUrl: "https://museosrd.gob.do/museos/museo-de-arte-moderno/",
  },
]

export default function VirtualToursListPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Recorridos Virtuales 360°
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explora los museos de República Dominicana que cuentan con experiencia de recorrido virtual
            oficial en MuseosRD.
          </p>
          <div className="mt-4">
            <Button variant="outline" asChild>
              <Link href="/tour-virtual">Volver al Tour principal</Link>
            </Button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {virtualTours.map((tour) => (
            <Card key={tour.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="md:flex">
                <div className="md:w-1/3">
                  <img
                    src={tour.image}
                    alt={tour.name}
                    className="w-full h-40 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-2/3">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant="outline">{tour.tag}</Badge>
                      <Badge>Recorrido Virtual</Badge>
                    </div>
                    <CardTitle className="text-xl">{tour.name}</CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-1">
                      <MapPin className="w-4 h-4" />
                      <span>{tour.location}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0 pb-4 px-5">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Button className="flex-1" size="sm" asChild>
                        <a href={tour.tourUrl} target="_blank" rel="noopener noreferrer">
                          <Eye className="w-4 h-4 mr-1" />
                          Ver recorrido virtual
                        </a>
                      </Button>
                      <Button variant="outline" className="flex-1" size="sm" asChild>
                        <a href={tour.museumUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-1" />
                          Ver ficha del museo
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
