import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CreditCard, Clock, CheckCircle, XCircle, AlertCircle, DollarSign, FileText } from "lucide-react"
import Link from "next/link"

export default function RefundsPage() {
  const refundTimeline = [
    {
      step: 1,
      title: "Solicitud de Reembolso",
      description: "Envía tu solicitud a través de nuestro sistema",
      timeframe: "Inmediato",
      status: "active",
    },
    {
      step: 2,
      title: "Revisión y Aprobación",
      description: "Nuestro equipo revisa tu solicitud",
      timeframe: "1-2 días hábiles",
      status: "pending",
    },
    {
      step: 3,
      title: "Procesamiento",
      description: "Se procesa el reembolso con tu banco",
      timeframe: "2-3 días hábiles",
      status: "pending",
    },
    {
      step: 4,
      title: "Reembolso Completado",
      description: "Los fondos aparecen en tu cuenta",
      timeframe: "3-5 días hábiles",
      status: "pending",
    },
  ]

  const refundScenarios = [
    {
      scenario: "Cancelación del Evento por el Museo",
      icon: XCircle,
      color: "text-red-600",
      refundAmount: "100%",
      timeframe: "3-5 días hábiles",
      description: "Reembolso completo automático si cancelamos el evento",
      conditions: [
        "Reembolso automático sin necesidad de solicitud",
        "Opción de cambio a otro evento disponible",
        "Compensación adicional por inconvenientes",
        "Notificación inmediata por email y SMS",
      ],
    },
    {
      scenario: "Cancelación del Cliente (24+ horas antes)",
      icon: CheckCircle,
      color: "text-green-600",
      refundAmount: "100%",
      timeframe: "3-5 días hábiles",
      description: "Reembolso completo si cancelas con tiempo suficiente",
      conditions: [
        "Cancelación hasta 24 horas antes del evento",
        "Sin penalizaciones ni cargos adicionales",
        "Proceso de reembolso estándar",
        "Confirmación por email de la cancelación",
      ],
    },
    {
      scenario: "Cancelación del Cliente (menos de 24 horas)",
      icon: AlertCircle,
      color: "text-orange-600",
      refundAmount: "0%",
      timeframe: "No aplica",
      description: "No hay reembolso para cancelaciones de último momento",
      conditions: [
        "No se procesan reembolsos",
        "Posible transferencia a otro evento (sujeto a disponibilidad)",
        "Crédito para futuras compras en casos especiales",
        "Política estricta para garantizar planificación",
      ],
    },
    {
      scenario: "Eventos Gratuitos",
      icon: DollarSign,
      color: "text-blue-600",
      refundAmount: "N/A",
      timeframe: "Inmediato",
      description: "Cancelación libre para eventos sin costo",
      conditions: [
        "Cancelación permitida hasta 2 horas antes",
        "Sin penalizaciones de ningún tipo",
        "Liberación automática del cupo",
        "Confirmación inmediata de cancelación",
      ],
    },
  ]

  const paymentMethods = [
    {
      method: "Tarjeta de Crédito/Débito",
      timeframe: "3-5 días hábiles",
      description: "Reembolso al método de pago original",
      icon: CreditCard,
    },
    {
      method: "PayPal",
      timeframe: "1-3 días hábiles",
      description: "Reembolso directo a tu cuenta PayPal",
      icon: DollarSign,
    },
    {
      method: "Transferencia Bancaria",
      timeframe: "5-7 días hábiles",
      description: "Para pagos grupales o corporativos",
      icon: FileText,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Política de Reembolsos</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Información completa sobre nuestros procesos de reembolso, tiempos de procesamiento y condiciones según
            diferentes escenarios de cancelación.
          </p>
          <Badge className="mt-4 bg-green-600 text-lg px-6 py-2">Política Actualizada 2025</Badge>
        </div>

        {/* Refund Timeline */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Proceso de Reembolso</h2>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-6 h-6 text-blue-600" />
                Cronograma Típico de Reembolso
              </CardTitle>
              <CardDescription>Tiempo estimado desde la solicitud hasta la recepción de fondos</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {refundTimeline.map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                        item.status === "active" ? "bg-blue-600" : "bg-gray-300"
                      }`}
                    >
                      {item.step}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                    <Badge variant="outline" className="text-sm">
                      {item.timeframe}
                    </Badge>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Progreso Total</span>
                  <span>7-10 días hábiles máximo</span>
                </div>
                <Progress value={25} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Refund Scenarios */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Escenarios de Reembolso</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {refundScenarios.map((scenario, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <scenario.icon className={`w-8 h-8 ${scenario.color}`} />
                    <div>
                      <CardTitle className="text-lg">{scenario.scenario}</CardTitle>
                      <CardDescription>{scenario.description}</CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <Badge
                      className={`text-lg px-4 py-2 ${scenario.color.replace("text-", "bg-").replace("600", "500")}`}
                    >
                      {scenario.refundAmount} Reembolso
                    </Badge>
                    <span className="text-sm text-gray-500">{scenario.timeframe}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {scenario.conditions.map((condition, conditionIndex) => (
                      <li key={conditionIndex} className="flex items-start gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{condition}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Métodos de Reembolso</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {paymentMethods.map((method, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <method.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{method.method}</h3>
                  <p className="text-gray-600 text-sm mb-3">{method.description}</p>
                  <Badge variant="outline">{method.timeframe}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Special Cases */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Casos Especiales</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-l-4 border-l-purple-500">
              <CardHeader>
                <CardTitle className="text-xl">Emergencias Médicas</CardTitle>
                <CardDescription>Consideraciones especiales para cancelaciones por motivos médicos</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Reembolso completo con documentación médica</li>
                  <li>• Proceso expedito de 1-2 días hábiles</li>
                  <li>• Transferencia gratuita a eventos futuros</li>
                  <li>• Soporte personalizado disponible</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-orange-500">
              <CardHeader>
                <CardTitle className="text-xl">Eventos Climáticos</CardTitle>
                <CardDescription>Política para cancelaciones por condiciones meteorológicas adversas</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Reembolso automático por huracanes o tormentas</li>
                  <li>• Reprogramación sin costo adicional</li>
                  <li>• Monitoreo constante de condiciones climáticas</li>
                  <li>• Notificación con 24 horas de anticipación</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-green-500">
              <CardHeader>
                <CardTitle className="text-xl">Grupos Corporativos</CardTitle>
                <CardDescription>Condiciones especiales para reservas empresariales</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Términos de cancelación flexibles</li>
                  <li>• Reembolso parcial hasta 48 horas antes</li>
                  <li>• Crédito corporativo para futuras reservas</li>
                  <li>• Gestor de cuenta dedicado</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-blue-500">
              <CardHeader>
                <CardTitle className="text-xl">Estudiantes y Educadores</CardTitle>
                <CardDescription>Políticas preferenciales para el sector educativo</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Reembolso completo hasta 12 horas antes</li>
                  <li>• Transferencia gratuita entre eventos educativos</li>
                  <li>• Descuentos adicionales en reprogramaciones</li>
                  <li>• Soporte educativo especializado</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* How to Request Refund */}
        <div className="mb-16">
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
            <CardHeader>
              <CardTitle className="text-2xl text-center">¿Cómo Solicitar un Reembolso?</CardTitle>
              <CardDescription className="text-center">
                Sigue estos pasos para procesar tu solicitud de reembolso
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-xl">1</span>
                  </div>
                  <h3 className="font-semibold mb-2">Inicia Sesión</h3>
                  <p className="text-sm text-gray-600">Accede a tu cuenta y ve a "Mis Reservas"</p>
                </div>
                <div>
                  <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-xl">2</span>
                  </div>
                  <h3 className="font-semibold mb-2">Selecciona Evento</h3>
                  <p className="text-sm text-gray-600">Encuentra el evento y haz clic en "Solicitar Reembolso"</p>
                </div>
                <div>
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-xl">3</span>
                  </div>
                  <h3 className="font-semibold mb-2">Confirma Solicitud</h3>
                  <p className="text-sm text-gray-600">Revisa los detalles y confirma tu solicitud</p>
                </div>
              </div>
              <div className="text-center mt-8">
                <Button size="lg" asChild>
                  <Link href="/perfil">Ir a Mis Reservas</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Support */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-gray-900 to-gray-700 text-white">
            <CardContent className="py-12">
              <h2 className="text-3xl font-bold mb-4">¿Necesitas Ayuda con tu Reembolso?</h2>
              <p className="text-xl mb-8 text-gray-300">
                Nuestro equipo de soporte está disponible para asistirte en todo el proceso
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100" asChild>
                  <Link href="/contacto">Contactar Soporte</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-gray-900"
                  asChild
                >
                  <Link href="/ayuda">Centro de Ayuda</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
