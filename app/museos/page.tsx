import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Phone, Globe, Star, Users } from "lucide-react"
import Link from "next/link"

const museums = [
  {
    id: 1,
    name: "Museo Arqueológico Regional de Altos de Chavón",
    description: "Documentar el importante legado de la indígena en la isla de Santo Domingo",
    address: "Museo Arqueológico Altos de Chavón, La Romana, República Dominicana",
    phone: "+1 (809) 523-8554",
    website: "www.museosrd.gob.do",
    hours: "Lunes a Viernes: 9:00 AM - 5:00 PM",
    image:
      "https://museosrd.gob.do/wp-content/uploads/2025/04/Museo-Arqueologico-Regional-Altos-de-Chavon-Galeria-7-768x432.jpg",
    rating: 4.7,
    visitors: "45,000+ anuales",
    highlights: [
      "Colección arqueológica taína",
      "Artefactos precolombinos únicos",
      "Exposiciones de cultura indígena",
      "Ubicación en Altos de Chavón",
    ],
    category: "Arqueología",
    infoUrl: "https://museosrd.gob.do/museos/museo-arqueologico-regional-de-altos-de-chavon/",
  },
  {
    id: 2,
    name: "Amber Museum Experience",
    description: "Donde el mítico ámbar se encuentra con la realidad",
    address: "Museo del Ámbar Dominicano, Calle Emilio Prud'Homme, Puerto Plata, República Dominicana",
    phone: "+1 (829) 520-9118",
    website: "www.museosrd.gob.do",
    hours: "Martes a Domingo: 9:00 AM - 5:00 PM",
    image: "https://museosrd.gob.do/wp-content/uploads/2025/04/Amber-Museum-Experience-Galeria-4-768x768.jpg",
    rating: 4.8,
    visitors: "60,000+ anuales",
    highlights: [
      "Colección de ámbar dominicano",
      "Fósiles prehistóricos en ámbar",
      "Experiencias interactivas",
      "Joyería de ámbar auténtico",
    ],
    category: "Ciencias Naturales",
    infoUrl: "https://museosrd.gob.do/museos/amber-museum-experience/",
  },
  {
    id: 3,
    name: "Museo Cultural Fortaleza San Luis",
    description:
      "El Museo Cultural Fortaleza San Luis se encuentra ubicado en un promontorio natural en las márgenes del río",
    address: "Fortaleza San Luís, Calle Vicente Estrella, Santiago de los Caballeros, República Dominicana",
    phone: "(809) 226-2029",
    website: "www.museosrd.gob.do",
    hours: "Martes a Domingo: 8:00 AM - 4:00 PM",
    image: "https://museosrd.gob.do/wp-content/uploads/2025/03/Museo-Fortaleza-San-Luis-4-768x512.jpg",
    rating: 4.5,
    visitors: "35,000+ anuales",
    highlights: [
      "Fortaleza histórica del siglo XIX",
      "Vistas panorámicas del río",
      "Arquitectura militar colonial",
      "Exposiciones de historia local",
    ],
    category: "Historia Militar",
    infoUrl: "https://museosrd.gob.do/museos/museo-cultural-fortaleza-san-luis/",
  },
  {
    id: 4,
    name: "Museo Maguá",
    description: "Una expresión de nuestra cultura taína",
    address: "Museo Taino Maguá, Carretera de Ojo de Agua, Salcedo, República Dominicana",
    phone: "849-751-3171",
    website: "www.museosrd.gob.do",
    hours: "Lunes a Viernes: 9:00 AM - 4:00 PM",
    image: "https://museosrd.gob.do/wp-content/uploads/2025/03/Museo-Magua-Galeria-5-768x432.jpeg",
    rating: 4.6,
    visitors: "25,000+ anuales",
    highlights: [
      "Cultura taína auténtica",
      "Artefactos ceremoniales",
      "Recreaciones históricas",
      "Talleres culturales",
    ],
    category: "Cultura Indígena",
    infoUrl: "https://museosrd.gob.do/museos/museo-magua/",
  },
  {
    id: 5,
    name: "La Confluencia Galería Etnográfica",
    description: "La Confluencia Galería Etnográfica está localizada en el casco histórico de Puerto Plata",
    address: "La Confluencia Galería Etnográfica, Calle 12 de Julio, Puerto Plata, República Dominicana",
    phone: "(809) 381-5745 / (829) 340-1493",
    website: "www.museosrd.gob.do",
    hours: "Martes a Sábado: 10:00 AM - 6:00 PM",
    image: "https://museosrd.gob.do/wp-content/uploads/2025/02/La-Confluencia-Galeria-Etnografica-15-768x512.jpg",
    rating: 4.4,
    visitors: "30,000+ anuales",
    highlights: [
      "Arte etnográfico dominicano",
      "Exposiciones temporales",
      "Casco histórico de Puerto Plata",
      "Galería de arte contemporáneo",
    ],
    category: "Etnografía",
    infoUrl: "https://museosrd.gob.do/museos/la-confluencia-galeria-etnografica/",
  },
  {
    id: 6,
    name: "Quinta Dominica",
    description: "Promover y transmitir la cultura, las artes y la historia",
    address: "Quinta Dominica, Calle Padre Billini, Santo Domingo, República Dominicana",
    phone: "809.399.7850",
    website: "www.museosrd.gob.do",
    hours: "Martes a Domingo: 9:00 AM - 5:00 PM",
    image: "https://museosrd.gob.do/wp-content/uploads/2025/01/Quinta-Dominica-2-768x513.jpg",
    rating: 4.3,
    visitors: "40,000+ anuales",
    highlights: [
      "Centro cultural multidisciplinario",
      "Exposiciones de arte",
      "Eventos culturales",
      "Arquitectura colonial restaurada",
    ],
    category: "Arte y Cultura",
    infoUrl: "https://museosrd.gob.do/museos/quinta-dominica/",
  },
  {
    id: 7,
    name: "Museo Infantil Trampolín",
    description:
      "El Museo Infantil Trampolín es una organización sin fines de lucro, al servicio de la niñez y la familia",
    address: "Museo Infantil Trampolín, Las Damas, Santo Domingo, República Dominicana",
    phone: "809-685-5551 / 809 689-0661",
    website: "www.museosrd.gob.do",
    hours: "Martes a Domingo: 9:00 AM - 5:00 PM",
    image: "https://museosrd.gob.do/wp-content/uploads/2025/01/Museo-Ifantil-Trampolin-6.jpg",
    rating: 4.9,
    visitors: "80,000+ anuales",
    highlights: [
      "Experiencias interactivas para niños",
      "Educación lúdica",
      "Talleres familiares",
      "Zona Colonial de Santo Domingo",
    ],
    category: "Educativo Infantil",
    infoUrl: "https://museosrd.gob.do/museos/museo-infantil-trampolin/",
  },
  {
    id: 8,
    name: "Casa Museo Hermanas Mirabal",
    description:
      "La Casa Museo Hermanas Mirabal es un espacio que tiene como misión el rescate de la memoria de Patria, Minerva y María Teresa",
    address: "Casa Museo Hermanas Mirabal, Tenares, República Dominicana",
    phone: "809-587-8530 / 809-587-7075",
    website: "www.museosrd.gob.do",
    hours: "Lunes a Viernes: 8:00 AM - 4:00 PM",
    image: "https://museosrd.gob.do/wp-content/uploads/2025/01/Casa-Museo-Hermanas-Mirabal-5-768x509.jpg",
    rating: 4.8,
    visitors: "50,000+ anuales",
    highlights: [
      "Historia de las Hermanas Mirabal",
      "Lucha por la democracia",
      "Objetos personales históricos",
      "Memorial de la resistencia",
    ],
    category: "Historia Nacional",
    infoUrl: "https://museosrd.gob.do/museos/casa-museo-hermanas-mirabal/",
  },
  {
    id: 9,
    name: "Centro León",
    description:
      "El Centro León es museo y centro cultural concebido para la creatividad, la investigación, el encuentro y el diálogo",
    address: "Centro León, Avenida 27 de Febrero, Santiago de los Caballeros, República Dominicana",
    phone: "+18095822315",
    website: "www.centroleon.org.do",
    hours: "Martes a Domingo: 10:00 AM - 7:00 PM",
    image: "https://museosrd.gob.do/wp-content/uploads/2023/11/CentroLeon3-768x429.png",
    rating: 4.9,
    visitors: "120,000+ anuales",
    highlights: [
      "Arte contemporáneo dominicano",
      "Exposiciones internacionales",
      "Centro de investigación",
      "Programas educativos",
    ],
    category: "Arte Contemporáneo",
    infoUrl: "https://museosrd.gob.do/museos/centro-leon/",
  },
  {
    id: 10,
    name: "Museo de las Casas Reales",
    description: "Palacio de la Real Audencia de Santo Domingo",
    address: "Museo de las Casas Reales, Calle Las Damas, Santo Domingo, República Dominicana",
    phone: "(809)-685-0279",
    website: "www.casasreales.gob.do",
    hours: "Martes a Domingo: 9:00 AM - 5:00 PM",
    image: "https://museosrd.gob.do/wp-content/uploads/2017/11/IMG_7448-768x490.jpg",
    rating: 4.8,
    visitors: "150,000+ anuales",
    highlights: [
      "Palacio de los Gobernadores del siglo XVI",
      "Colección de armas medievales",
      "Sala de navegación y cartografía",
      "Arquitectura colonial original",
    ],
    category: "Historia Colonial",
    infoUrl: "https://museosrd.gob.do/museos/museo-de-las-casas-reales/",
  },
  {
    id: 11,
    name: "Museo del Hombre Dominicano",
    description:
      "El Museo del Hombre Dominicano es un museo situado en Santo Domingo, República Dominicana, está constituido por diversas salas",
    address: "Museo del Hombre Dominicano, Avenida Pedro Henríquez Ureña, Santo Domingo, República Dominicana",
    phone: "1 (809) 687-3622",
    website: "www.museodelhombredominicano.gob.do",
    hours: "Martes a Domingo: 10:00 AM - 5:00 PM",
    image: "https://museosrd.gob.do/wp-content/uploads/2017/11/MHD.jpg",
    rating: 4.7,
    visitors: "120,000+ anuales",
    highlights: [
      "Colección arqueológica taína",
      "Sala de arte popular dominicano",
      "Exposiciones temporales",
      "Biblioteca especializada",
    ],
    category: "Antropología",
    infoUrl: "https://museosrd.gob.do/museos/museo-del-hombre-dominicano/",
  },
  {
    id: 12,
    name: "Museo Alcázar de Colón",
    description: "Palacio Virreinal de Don Diego Colón",
    address: "Alcázar de Colón, Calle La Atarazana, Santo Domingo, República Dominicana",
    phone: "(809)960-9371",
    website: "www.alcazardecolon.gob.do",
    hours: "Martes a Sábado: 9:00 AM - 5:00 PM",
    image: "https://museosrd.gob.do/wp-content/uploads/2017/09/IMG_7406-HDR-scaled-e1724276149688-768x768.jpg",
    rating: 4.7,
    visitors: "180,000+ anuales",
    highlights: [
      "Arquitectura renacentista única",
      "Mobiliario original del siglo XVI",
      "Vistas panorámicas del río Ozama",
      "Jardines coloniales restaurados",
    ],
    category: "Historia Colonial",
    infoUrl: "https://museosrd.gob.do/museos/museo-alcazar-de-colon/",
  },
  {
  id: 13,
  name: "Museo Casa Fuerte Juan Ponce de León",
  description:
    "La Casa Fuerte Juan Ponce de León, fue construida en el 1500 como fortaleza defensiva.",
  address: "San Rafael del Yuma, Provincia La Altagracia, República Dominicana",
  phone: "(809) 523-XXXX",
  website: "www.museosrd.gob.do",
  hours: "Martes a Domingo: 9:00 AM - 4:00 PM",
  image: "https://museosrd.gob.do/wp-content/uploads/2017/11/JPL_2.jpg",
  rating: 4.6,
  visitors: "25,000+ anuales",
  highlights: [
    "Casa histórica del siglo XVI",
    "Arquitectura colonial en piedra",
    "Área museográfica restaurada",
    "Importancia en la historia temprana",
  ],
  category: "Historia Colonial",
  infoUrl: "https://museosrd.gob.do/museos/museo-casa-fuerte-juan-ponce-de-leon/",
},
{
  id: 14,
  name: "Museo del Monumento a los Héroes de la Restauración",
  description:
    "Museo ubicado dentro del Monumento de Santiago, dedicado a los héroes de la Restauración.",
  address:
    "Monumento a los Héroes de la Restauración, Santiago de los Caballeros, República Dominicana",
  phone: "(809) 241-1391",
  website: "www.museosrd.gob.do",
  hours: "Martes a Domingo: 9:00 AM - 6:00 PM",
  image: "https://museosrd.gob.do/wp-content/uploads/2017/11/269908790_1587387241621052_965009872317065546_n.jpg",
  rating: 4.8,
  visitors: "90,000+ anuales",
  highlights: [
    "Historia de la Restauración",
    "Miradores panorámicos",
    "Piezas históricas y documentos",
    "Icono arquitectónico del Cibao",
  ],
  category: "Historia Nacional",
  infoUrl:
    "https://museosrd.gob.do/museos/monumentos-a-los-heroes-de-la-restauracion/",
},
{
  id: 15,
  name: "Museo de Arte Moderno",
  description:
    "La institución principal del Estado dedicada al arte moderno y contemporáneo.",
  address:
    "Plaza de la Cultura, Santo Domingo, República Dominicana",
  phone: "(809) 685-2153",
  website: "www.museosrd.gob.do",
  hours: "Martes a Domingo: 10:00 AM - 6:00 PM",
  image: "https://museosrd.gob.do/wp-content/uploads/2017/11/20210312_0914130-1-scaled-e1724277369965.jpg",
  rating: 4.8,
  visitors: "130,000+ anuales",
  highlights: [
    "Arte moderno dominicano",
    "Exposiciones temporales",
    "Galerías de grandes maestros",
    "Programas educativos",
  ],
  category: "Arte Contemporáneo",
  infoUrl: "https://museosrd.gob.do/museos/museo-de-arte-moderno/",
},
{
  id: 16,
  name: "Museo Fortaleza San Felipe",
  description:
    "Único monumento colonial conservado en Puerto Plata, construido en 1577.",
  address:
    "Fortaleza San Felipe, Malecón, Puerto Plata, República Dominicana",
  phone: "(809) 261-1911",
  website: "www.museosrd.gob.do",
  hours: "Martes a Domingo: 9:00 AM - 5:00 PM",
  image: "https://museosrd.gob.do/wp-content/uploads/2017/11/SANFELIPE-e1724277422355.jpeg",
  rating: 4.7,
  visitors: "70,000+ anuales",
  highlights: [
    "Fortaleza militar colonial",
    "Cañones originales",
    "Vistas al mar",
    "Historia defensiva del Caribe",
  ],
  category: "Historia Militar",
  infoUrl: "https://museosrd.gob.do/museos/museo-fortaleza-san-felipe/",
},
{
  id: 17,
  name: "Museo 26 de Julio",
  description:
    "Espacio dedicado a recordar los hechos del 26 de julio de 1899 en Moca.",
  address: "Moca, Provincia Espaillat, República Dominicana",
  phone: "(809) 578-1994",
  website: "www.museosrd.gob.do",
  hours: "Martes a Domingo: 10:00 AM - 6:00 PM",
  image: "https://museosrd.gob.do/wp-content/uploads/2017/11/image_content_5300558_20150726195909.jpg",
  rating: 4.6,
  visitors: "35,000+ anuales",
  highlights: [
    "Sala histórica principal",
    "Material documental original",
    "Sala audiovisual",
    "Plazoleta conmemorativa",
  ],
  category: "Historia Nacional",
  infoUrl: "https://museosrd.gob.do/museos/museo-26-de-julio/",
},
{
  id: 18,
  name: "Museo Faro a Colón",
  description:
    "Monumento-museo dedicado al almirante Cristóbal Colón.",
  address: "Avenida España, Santo Domingo Este, República Dominicana",
  phone: "(809) 592-XXXX",
  website: "www.museosrd.gob.do",
  hours: "Lunes a Domingo: 9:00 AM - 5:00 PM",
  image: "https://museosrd.gob.do/wp-content/uploads/2017/11/1400-Faro-a-Col%C3%B3n-1.jpg",
  rating: 4.5,
  visitors: "200,000+ anuales",
  highlights: [
    "Estructura monumental única",
    "Salas internacionales",
    "Historia del descubrimiento",
    "Iluminación en cruz",
  ],
  category: "Historia y Patrimonio",
  infoUrl: "https://museosrd.gob.do/museos/museo-faro-a-colon/",
},
{
  id: 19,
  name: "Museo Fortaleza de Santo Domingo",
  description:
    "El primer gran complejo militar europeo en América, levantado en 1502.",
  address:
    "Fortaleza Ozama, Ciudad Colonial, Santo Domingo, República Dominicana",
  phone: "(809) 687-4095",
  website: "www.museosrd.gob.do",
  hours: "Martes a Domingo: 9:00 AM - 5:00 PM",
  image:"https://museosrd.gob.do/wp-content/uploads/2017/11/IMG_7457-e1724277885861.jpg",
  rating: 4.8,
  visitors: "160,000+ anuales",
  highlights: [
    "Murallas del siglo XVI",
    "Vistas al río Ozama",
    "Historia militar temprana",
    "Arquitectura colonial original",
  ],
  category: "Historia Colonial",
  infoUrl:
    "https://museosrd.gob.do/museos/museo-fortaleza-de-santo-domingo/",
},


]

export default function MuseumsPage() {
  const categories = [...new Set(museums.map((museum) => museum.category))]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Galería de Museos</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubre los principales museos de República Dominicana, desde la histórica Zona Colonial hasta la moderna
            Plaza de la Cultura en Santo Domingo.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <Badge variant="outline" className="text-sm px-4 py-2">
            Todos los Museos
          </Badge>
          {categories.map((category) => (
            <Badge key={category} variant="outline" className="text-sm px-4 py-2">
              {category}
            </Badge>
          ))}
        </div>

        {/* Museums Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {museums.map((museum) => (
            <Card key={museum.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="md:flex">
                <div className="md:w-1/3">
                  <img
                    src={museum.image || "/placeholder.svg"}
                    alt={museum.name}
                    className="w-full h-48 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-2/3">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant="outline">{museum.category}</Badge>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{museum.rating}</span>
                      </div>
                    </div>
                    <CardTitle className="text-xl">{museum.name}</CardTitle>
                    <CardDescription className="text-sm">{museum.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-start gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span>{museum.address}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{museum.hours}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Users className="w-4 h-4" />
                        <span>{museum.visitors}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone className="w-4 h-4" />
                        <span>{museum.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-blue-600">
                        <Globe className="w-4 h-4" />
                        <a href={`https://${museum.website}`} className="hover:underline">
                          {museum.website}
                        </a>
                      </div>
                    </div>

                    <div className="mt-4">
                      <h4 className="font-semibold text-sm mb-2">Aspectos Destacados:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {museum.highlights.slice(0, 3).map((highlight, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>

                  <div className="flex gap-2 mt-4">
                    <Button size="sm" className="flex-1" asChild>
                      <Link href="/eventos">Ver Eventos</Link>
                    </Button>

                    {museum.infoUrl ? (
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 bg-transparent"
                        asChild
                      >
                        <a
                          href={museum.infoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Más Info
                        </a>
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 bg-transparent"
                      >
                        Más Info
                      </Button>
                    )}
                  </div>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardContent className="py-12">
              <h2 className="text-3xl font-bold mb-4">¿Eres un Museo?</h2>
              <p className="text-xl mb-8 text-blue-100">
                Únete a nuestra red de museos asociados y llega a más visitantes
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50" asChild>
                  <Link href="/contacto">Contactar</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
                >
                  Más Información
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
