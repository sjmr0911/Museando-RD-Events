import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, Clock, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";

// Updated events data with Dominican cultural events
const featuredEvents = [
  {
    id: 1,
    name: "Exposición Cemíes, Dúhos y Rituales Aborígenes",
    description:
      "Una celebración cultural única en la Ciudad Colonial de Santo Domingo, donde más de 20 museos y centros culturales abren sus puertas hasta la noche sin costo, con una programación dirigida a toda la familia.",
    date: "2025-05-17",
    time: "10:00",
    location: "Zona Colonial",
    museum: "Múltiples Museos - Ciudad Colonial",
    capacity: 1000,
    booked: 456,
    price: 0,
    image:
      "https://museosrd.gob.do/wp-content/uploads/2024/04/Cemies-Duhos-y-Rituales-Aborigenes.jpg",
    category: "Evento Cultural",
    featured: true,
  },
  {
    id: 2,
    name: "Acto Inaugural - Noche Larga de los Museos",
    description:
      "Acto inaugural encabezado por el Ministro de Cultura Roberto Ángel Salcedo, promoviendo el vínculo de las nuevas generaciones con el patrimonio nacional bajo el lema 'Ahora por la equidad'.",
    date: "2025-05-17",
    time: "18:00",
    location: "Auditorio Carlos Esteban Deive",
    museum: "Museo del Hombre Dominicano",
    capacity: 200,
    booked: 156,
    price: 0,
    image:
      "https://rdedigital.com/wp-content/uploads/2025/05/noche-larga-de-museos.jpg",
    category: "Acto Inaugural",
    featured: true,
  },
  {
    id: 3,
    name: "Coloquio: 6 Artistas Dominicanos en el Pompidou",
    description:
      "Panel con expertos analizando la participación de seis artistas dominicanos en la exposición 'París noir' del Pompidou, enfocada en arte anticolonial 1950–2000.",
    date: "2025-06-18",
    time: "11:00",
    location: "Auditorio del Museo",
    museum: "Museo de Arte Moderno",
    capacity: 150,
    booked: 89,
    price: 0,
    image:
      "https://museosrd.gob.do/wp-content/uploads/2025/06/6-Artistas-Dominicanos-en-el-Pompidou.jpg",
    category: "Coloquio",
    featured: true,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section with Banner */}
      <section className="relative bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        {/* Banner Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: "url('/images/banner.png')",
          }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Explora la historia y cultura de Santo Domingo
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Sumérgete en la rica herencia cultural dominicana a través de
              eventos exclusivos en nuestros museos históricos
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-blue-900 hover:bg-blue-50"
                asChild
              >
                <Link href="/eventos">Explorar Eventos</Link>
              </Button>
              <Button
                size="lg"
                className="bg-white text-blue-900 hover:bg-blue-50"
                asChild
              >
                <Link href="/tour-virtual">Tour Virtual</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input placeholder="Buscar eventos..." className="pl-10 h-12" />
            </div>
            <Select>
              <SelectTrigger className="w-full md:w-48 h-12">
                <SelectValue placeholder="Seleccionar Museo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los Museos</SelectItem>
                <SelectItem value="nacional">
                  Museo Nacional de Historia y Geografía
                </SelectItem>
                <SelectItem value="moderno">Museo de Arte Moderno</SelectItem>
                <SelectItem value="natural">
                  Museo Nacional de Historia Natural
                </SelectItem>
                <SelectItem value="hombre">
                  Museo del Hombre Dominicano
                </SelectItem>
                <SelectItem value="casas">Museo de las Casas Reales</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-full md:w-48 h-12">
                <SelectValue placeholder="Rango de Fechas" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Hoy</SelectItem>
                <SelectItem value="week">Esta Semana</SelectItem>
                <SelectItem value="month">Este Mes</SelectItem>
                <SelectItem value="all">Todas las Fechas</SelectItem>
              </SelectContent>
            </Select>
            <Button className="w-full md:w-auto h-12 px-8">
              <Filter className="w-4 h-4 mr-2" />
              Filtrar
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Eventos Destacados
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              No te pierdas estos eventos culturales exclusivos en la histórica
              Ciudad Colonial de Santo Domingo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredEvents.map((event) => (
              <Card
                key={event.id}
                className="overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="aspect-video relative">
                  <img
                    src={event.image || "/placeholder.svg"}
                    alt={event.name}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-4 right-4 bg-green-500">
                    {event.price === 0 ? "GRATIS" : `RD$${event.price}`}
                  </Badge>
                  {event.featured && (
                    <Badge className="absolute top-4 left-4 bg-blue-600">
                      Destacado
                    </Badge>
                  )}
                </div>
                <CardHeader>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <MapPin className="w-4 h-4" />
                    {event.museum}
                  </div>
                  <CardTitle className="line-clamp-2">{event.name}</CardTitle>
                  <CardDescription className="line-clamp-3">
                    {event.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(event.date).toLocaleDateString("es-DO", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {event.time}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Users className="w-4 h-4" />
                      <span>
                        {event.booked}/{event.capacity} registrados
                      </span>
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{
                            width: `${(event.booked / event.capacity) * 100}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button className="flex-1" asChild>
                        <Link href={`/eventos?id=${event.id}`}>
                          Ver Detalles
                        </Link>
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1 bg-transparent"
                        asChild
                      >
                        <Link href={`/eventos?id=${event.id}`}>
                          {event.price === 0 ? "Registrarse" : "Reservar"}
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Tour CTA */}
      <section className="py-16 bg-gradient-to-r from-purple-900 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Experimenta Nuestro Tour Virtual 3D
          </h2>
          <p className="text-xl mb-8 text-purple-100 max-w-3xl mx-auto">
            Obtén una vista previa exclusiva de nuestros museos históricos con
            nuestro tour virtual inmersivo. ¡Disponible para todos los
            portadores de boletos con un descuento especial del 30% para visitas
            presenciales!
          </p>
          <div className="flex justify-center">
            <Button
              size="lg"
              className="bg-white text-purple-900 hover:bg-purple-50"
              asChild
            >
              <Link href="/tour-virtual">Iniciar Tour Virtual</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Cultural Heritage Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Patrimonio Cultural Dominicano
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Descubre la riqueza histórica de Santo Domingo, la primera ciudad
              del Nuevo Mundo, a través de nuestros museos y centros culturales
              ubicados en la Zona Colonial, declarada Patrimonio de la Humanidad
              por la UNESCO.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                500+ Años de Historia
              </h3>
              <p className="text-gray-600">
                Explora más de cinco siglos de historia dominicana desde la
                época precolombina hasta la actualidad.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                Zona Colonial UNESCO
              </h3>
              <p className="text-gray-600">
                Visita museos ubicados en la primera ciudad europea del
                continente americano.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Cultura Viva</h3>
              <p className="text-gray-600">
                Participa en eventos que celebran la diversidad cultural y el
                arte dominicano contemporáneo.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Featured Museums Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Museos Destacados
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Explora algunos de los museos más emblemáticos de República
              Dominicana, cada uno con su propia historia y tesoros únicos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Museo de las Casas Reales */}
            <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src="https://museosrd.gob.do/wp-content/uploads/2017/11/IMG_7448-768x490.jpg"
                  alt="Museo de las Casas Reales"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <Badge className="absolute top-4 right-4 bg-blue-600">
                  Historia Colonial
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">
                  Museo de las Casas Reales
                </CardTitle>
                <CardDescription>
                  Palacio de la Real Audencia de Santo Domingo, ubicado en el
                  corazón de la Zona Colonial con una impresionante colección de
                  arte colonial.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>Calle Las Damas, Zona Colonial</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>150,000+ visitantes anuales</span>
                </div>
              </CardContent>
            </Card>

            {/* Centro León */}
            <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src="https://museosrd.gob.do/wp-content/uploads/2023/11/CentroLeon3-768x429.png"
                  alt="Centro León"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <Badge className="absolute top-4 right-4 bg-purple-600">
                  Arte Contemporáneo
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">Centro León</CardTitle>
                <CardDescription>
                  Museo y centro cultural concebido para la creatividad, la
                  investigación y el encuentro cultural en Santiago de los
                  Caballeros.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>Av. 27 de Febrero, Santiago</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>120,000+ visitantes anuales</span>
                </div>
              </CardContent>
            </Card>

            {/* Amber Museum Experience */}
            <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src="https://museosrd.gob.do/wp-content/uploads/2025/04/Amber-Museum-Experience-Galeria-4-768x768.jpg"
                  alt="Amber Museum Experience"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <Badge className="absolute top-4 right-4 bg-green-600">
                  Ciencias Naturales
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">
                  Amber Museum Experience
                </CardTitle>
                <CardDescription>
                  Donde el mítico ámbar se encuentra con la realidad. Descubre
                  fósiles prehistóricos únicos en Puerto Plata.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>Puerto Plata</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>60,000+ visitantes anuales</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8"
              asChild
            >
              <Link href="/museos">Ver Todos los Museos</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
