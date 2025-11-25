import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, MapPin, Calendar, Award, Heart, Globe } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Francisco Franjul",
      role: "Director Ejecutivo",
      description:
        "Lidera la visión estratégica de la organización, coordinando equipos multidisciplinarios y asegurando el cumplimiento de objetivos clave.",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      name: "Daine Jaquez",
      role: "Directora de Operaciones",
      description:
        "Encargada de supervisar procesos internos, optimizar recursos y garantizar una ejecución eficiente de los proyectos y servicios.",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      name: "Héctor Reyes",
      role: "Director de Tecnología",
      description:
        "Responsable del desarrollo e implementación de soluciones tecnológicas, asegurando la innovación y la eficiencia en los sistemas digitales.",
      image: "/placeholder.svg?height=200&width=200",
    },
  ];

  const achievements = [
    {
      icon: Users,
      number: "50,000+",
      label: "Visitantes Anuales",
      description: "Personas que han disfrutado de nuestros eventos culturales",
    },
    {
      icon: MapPin,
      number: "25+",
      label: "Museos Asociados",
      description: "Instituciones culturales en toda República Dominicana",
    },
    {
      icon: Calendar,
      number: "200+",
      label: "Eventos Realizados",
      description: "Actividades culturales organizadas desde nuestro inicio",
    },
    {
      icon: Award,
      number: "5",
      label: "Premios Recibidos",
      description: "Reconocimientos por nuestra labor en preservación cultural",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Acerca de MuseandoRD
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Somos una plataforma digital dedicada a conectar a los amantes de la
            cultura con el rico patrimonio histórico de República Dominicana,
            facilitando el acceso a experiencias museísticas únicas e
            inmersivas.
          </p>
          <div className="flex justify-center">
            <Badge className="bg-blue-600 text-lg px-6 py-2">
              Preservando la cultura desde 2025
            </Badge>
          </div>
        </div>

        {/* Mission and Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <Card className="border-l-4 border-l-blue-600">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Heart className="w-8 h-8 text-blue-600" />
                <CardTitle className="text-2xl">Nuestra Misión</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                Democratizar el acceso a la cultura dominicana mediante
                tecnología innovadora, creando puentes entre el patrimonio
                histórico y las nuevas generaciones. Facilitamos experiencias
                culturales memorables que fortalecen la identidad nacional y
                promueven el turismo cultural sostenible.
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-600">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Globe className="w-8 h-8 text-purple-600" />
                <CardTitle className="text-2xl">Nuestra Visión</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                Ser la plataforma líder en América Latina para la promoción y
                preservación del patrimonio cultural, utilizando tecnologías
                emergentes como realidad virtual y experiencias inmersivas para
                hacer la historia accesible a audiencias globales.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Achievements */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Nuestros Logros
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow"
              >
                <CardContent className="pt-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <achievement.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">
                    {achievement.number}
                  </h3>
                  <h4 className="text-lg font-semibold text-gray-700 mb-2">
                    {achievement.label}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {achievement.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Our Story */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Nuestra Historia
          </h2>
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-6">
                    MuseandoRD nació en 2025 con la visión de transformar la
                    manera en que los dominicanos y visitantes internacionales
                    experimentan nuestro rico patrimonio cultural. Fundada por
                    un equipo multidisciplinario de historiadores, tecnólogos y
                    gestores culturales, nuestra plataforma surge de la
                    necesidad de modernizar el acceso a los museos y centros
                    culturales del país.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    Aceleramos el desarrollo de nuestras herramientas digitales,
                    incluyendo tours virtuales 3D y sistemas de reservas en
                    línea, permitiendo que la cultura continuara llegando a las
                    personas desde la seguridad de sus hogares.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Hoy, trabajamos en estrecha colaboración con el Ministerio
                    de Cultura, museos nacionales y organizaciones culturales
                    para ofrecer experiencias que combinan tradición e
                    innovación, preservando nuestro legado para las futuras
                    generaciones.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Nuestro Equipo
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow"
              >
                <CardContent className="pt-6">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <Badge variant="outline" className="mb-3">
                    {member.role}
                  </Badge>
                  <p className="text-gray-600 text-sm">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Nuestros Valores
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-t-4 border-t-blue-500">
              <CardHeader>
                <CardTitle className="text-xl">Preservación Cultural</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Comprometidos con la conservación y difusión del patrimonio
                  cultural dominicano para las futuras generaciones.
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-green-500">
              <CardHeader>
                <CardTitle className="text-xl">
                  Innovación Tecnológica
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Utilizamos las últimas tecnologías para crear experiencias
                  culturales inmersivas y accesibles.
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-purple-500">
              <CardHeader>
                <CardTitle className="text-xl">Accesibilidad</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Creemos que la cultura debe ser accesible para todos, sin
                  barreras económicas, físicas o tecnológicas.
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-orange-500">
              <CardHeader>
                <CardTitle className="text-xl">Educación</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Promovemos el aprendizaje continuo y la educación cultural
                  como pilares del desarrollo social.
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-red-500">
              <CardHeader>
                <CardTitle className="text-xl">Colaboración</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Trabajamos en alianza con instituciones culturales, educativas
                  y gubernamentales para maximizar nuestro impacto.
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-indigo-500">
              <CardHeader>
                <CardTitle className="text-xl">Sostenibilidad</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Promovemos un turismo cultural responsable que beneficie a las
                  comunidades locales y preserve el medio ambiente.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardContent className="py-12">
              <h2 className="text-3xl font-bold mb-4">
                Únete a Nuestra Misión Cultural
              </h2>
              <p className="text-xl mb-8 text-blue-100">
                Descubre, aprende y conecta con el patrimonio cultural
                dominicano
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-blue-50"
                  asChild
                >
                  <Link href="/eventos">Explorar Eventos</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-blue-600"
                  asChild
                >
                  <Link href="/contacto">Contáctanos</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
