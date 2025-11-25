import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Search, HelpCircle, MessageCircle, Phone, Mail, Clock } from "lucide-react"
import Link from "next/link"

const faqCategories = [
  {
    title: "Reservas y Boletos",
    icon: "🎫",
    faqs: [
      {
        question: "¿Cómo puedo reservar boletos para un evento?",
        answer:
          "Puedes reservar boletos directamente desde nuestra plataforma. Navega a la sección de eventos, selecciona el evento de tu interés, elige la cantidad de boletos y completa el proceso de pago. Recibirás una confirmación por email con tu código de reserva.",
      },
      {
        question: "¿Puedo cancelar mi reserva?",
        answer:
          "Sí, puedes cancelar tu reserva hasta 24 horas antes del evento sin costo adicional. Para cancelar, ve a tu perfil, selecciona 'Mis Reservas' y haz clic en 'Cancelar' junto a la reserva correspondiente. El reembolso se procesará en 3-5 días hábiles.",
      },
      {
        question: "¿Qué pasa si llego tarde al evento?",
        answer:
          "Recomendamos llegar 15 minutos antes del inicio del evento. Si llegas tarde, podrás ingresar durante las pausas naturales del evento para no interrumpir a otros visitantes. Algunos eventos tienen horarios estrictos y no permiten entrada tardía.",
      },
      {
        question: "¿Los eventos gratuitos requieren reserva?",
        answer:
          "Sí, aunque los eventos sean gratuitos, requieren registro previo para controlar la capacidad y garantizar tu lugar. El proceso es el mismo que para eventos pagados, pero sin costo.",
      },
    ],
  },
  {
    title: "Tour Virtual",
    icon: "🥽",
    faqs: [
      {
        question: "¿Necesito equipo especial para el tour virtual?",
        answer:
          "No necesitas equipo especial. El tour virtual funciona en cualquier navegador web moderno en computadora, tablet o móvil. Para una mejor experiencia, recomendamos usar auriculares y una conexión estable a internet.",
      },
      {
        question: "¿Cómo obtengo un código de tour virtual?",
        answer:
          "Los códigos de tour virtual se incluyen automáticamente con la compra de boletos para eventos. También puedes comprar acceso independiente al tour virtual desde nuestra tienda en línea. Alternativamente, puedes probar el modo demo gratuito.",
      },
      {
        question: "¿Por cuánto tiempo es válido mi código de tour?",
        answer:
          "Los códigos de tour virtual son válidos por 30 días desde la fecha de compra. Durante este período puedes acceder al tour las veces que desees. Después de 30 días, necesitarás adquirir un nuevo código.",
      },
      {
        question: "¿El tour virtual está disponible en otros idiomas?",
        answer:
          "Actualmente el tour virtual está disponible en español. Estamos trabajando en versiones en inglés y francés que estarán disponibles próximamente.",
      },
    ],
  },
  {
    title: "Cuenta y Perfil",
    icon: "👤",
    faqs: [
      {
        question: "¿Cómo creo una cuenta?",
        answer:
          "Haz clic en 'Registrarse' en la parte superior de la página, completa el formulario con tu información personal y verifica tu email. Una vez verificado, podrás acceder a todas las funciones de la plataforma.",
      },
      {
        question: "Olvidé mi contraseña, ¿qué hago?",
        answer:
          "En la página de inicio de sesión, haz clic en '¿Olvidaste tu contraseña?' e ingresa tu email. Te enviaremos un enlace para restablecer tu contraseña. Si no recibes el email, revisa tu carpeta de spam.",
      },
      {
        question: "¿Puedo cambiar mi información personal?",
        answer:
          "Sí, puedes actualizar tu información personal en cualquier momento desde tu perfil. Ve a 'Mi Cuenta' > 'Editar Perfil' para modificar tu nombre, email, teléfono y preferencias de notificaciones.",
      },
      {
        question: "¿Cómo elimino mi cuenta?",
        answer:
          "Para eliminar tu cuenta, contacta nuestro servicio al cliente. Ten en cuenta que esta acción es irreversible y perderás acceso a todas tus reservas y historial de eventos.",
      },
    ],
  },
  {
    title: "Pagos y Facturación",
    icon: "💳",
    faqs: [
      {
        question: "¿Qué métodos de pago aceptan?",
        answer:
          "Aceptamos tarjetas de crédito y débito Visa, MasterCard y American Express. También procesamos pagos a través de PayPal y transferencias bancarias para grupos grandes.",
      },
      {
        question: "¿Es seguro pagar en línea?",
        answer:
          "Sí, utilizamos encriptación SSL de 256 bits y cumplimos con los estándares PCI DSS para proteger tu información financiera. Nunca almacenamos datos completos de tarjetas de crédito en nuestros servidores.",
      },
      {
        question: "¿Puedo obtener una factura?",
        answer:
          "Sí, todas las compras incluyen una factura digital que se envía automáticamente a tu email. También puedes descargar facturas desde tu perfil en la sección 'Historial de Compras'.",
      },
      {
        question: "¿Hay descuentos disponibles?",
        answer:
          "Ofrecemos descuentos para estudiantes (20%), adultos mayores (15%) y grupos de 10+ personas (25%). También tenemos promociones especiales durante fechas importantes como el Día del Patrimonio Cultural.",
      },
    ],
  },
]

const contactOptions = [
  {
    icon: MessageCircle,
    title: "Chat en Vivo",
    description: "Habla con nuestro equipo de soporte",
    availability: "Lun-Vie 9:00 AM - 6:00 PM",
    action: "Iniciar Chat",
    color: "bg-blue-500",
  },
  {
    icon: Phone,
    title: "Teléfono",
    description: "(809) 123-4567",
    availability: "Lun-Vie 8:00 AM - 5:00 PM",
    action: "Llamar Ahora",
    color: "bg-green-500",
  },
  {
    icon: Mail,
    title: "Email",
    description: "soporte@MuseandoRD.com",
    availability: "Respuesta en 24 horas",
    action: "Enviar Email",
    color: "bg-purple-500",
  },
]

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Centro de Ayuda</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Encuentra respuestas a las preguntas más frecuentes o contacta nuestro equipo de soporte para ayuda
            personalizada.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input placeholder="Buscar en el centro de ayuda..." className="pl-12 h-14 text-lg" />
          </div>
        </div>

        {/* Quick Contact Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {contactOptions.map((option, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className={`w-16 h-16 ${option.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <option.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{option.title}</h3>
                <p className="text-gray-600 mb-2">{option.description}</p>
                <div className="flex items-center justify-center gap-1 text-sm text-gray-500 mb-4">
                  <Clock className="w-4 h-4" />
                  {option.availability}
                </div>
                <Button className="w-full">{option.action}</Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ Categories */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Preguntas Frecuentes</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {faqCategories.map((category, categoryIndex) => (
              <Card key={categoryIndex} className="h-fit">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <span className="text-2xl">{category.icon}</span>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {category.faqs.map((faq, faqIndex) => (
                      <AccordionItem key={faqIndex} value={`item-${categoryIndex}-${faqIndex}`}>
                        <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                        <AccordionContent className="text-gray-600">{faq.answer}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Popular Articles */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Artículos Populares</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Guía completa para tu primera visita",
                description: "Todo lo que necesitas saber antes de visitar nuestros museos asociados.",
                readTime: "5 min",
                category: "Guías",
              },
              {
                title: "Cómo aprovechar al máximo el tour virtual",
                description: "Tips y trucos para una experiencia inmersiva en nuestro tour 3D.",
                readTime: "3 min",
                category: "Tour Virtual",
              },
              {
                title: "Política de cancelación y reembolsos",
                description: "Información detallada sobre nuestras políticas de cancelación.",
                readTime: "4 min",
                category: "Políticas",
              },
              {
                title: "Descuentos y promociones disponibles",
                description: "Conoce todos los descuentos y ofertas especiales que ofrecemos.",
                readTime: "2 min",
                category: "Promociones",
              },
              {
                title: "Accesibilidad en nuestros museos",
                description: "Información sobre facilidades para personas con discapacidades.",
                readTime: "6 min",
                category: "Accesibilidad",
              },
              {
                title: "Eventos especiales y temporadas",
                description: "Calendario de eventos especiales y exposiciones temporales.",
                readTime: "4 min",
                category: "Eventos",
              },
            ].map((article, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{article.category}</Badge>
                    <span className="text-sm text-gray-500">{article.readTime}</span>
                  </div>
                  <CardTitle className="text-lg">{article.title}</CardTitle>
                  <CardDescription>{article.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Still Need Help */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardContent className="py-12">
              <HelpCircle className="w-16 h-16 mx-auto mb-6 text-blue-100" />
              <h2 className="text-3xl font-bold mb-4">¿Aún necesitas ayuda?</h2>
              <p className="text-xl mb-8 text-blue-100">
                Nuestro equipo de soporte está aquí para ayudarte con cualquier pregunta
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50" asChild>
                  <Link href="/contacto">Contactar Soporte</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-blue-600"
                >
                  Programar Llamada
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
