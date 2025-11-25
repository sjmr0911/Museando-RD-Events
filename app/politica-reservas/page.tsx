import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, CreditCard, RefreshCw, Shield, Users, AlertTriangle, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function BookingPolicyPage() {
  const policies = [
    {
      icon: Calendar,
      title: "Reservas y Confirmación",
      color: "text-blue-600",
      content: [
        "Las reservas se confirman inmediatamente al completar el pago",
        "Recibirás un email de confirmación con tu código de reserva",
        "Es necesario presentar identificación válida el día del evento",
        "Los menores de edad deben estar acompañados por un adulto",
      ],
    },
    {
      icon: Clock,
      title: "Horarios y Puntualidad",
      color: "text-green-600",
      content: [
        "Recomendamos llegar 15 minutos antes del inicio del evento",
        "Las puertas se abren 30 minutos antes del horario programado",
        "No se permite el ingreso después de 15 minutos del inicio",
        "Los eventos inician puntualmente según el horario publicado",
      ],
    },
    {
      icon: CreditCard,
      title: "Pagos y Facturación",
      color: "text-purple-600",
      content: [
        "Aceptamos tarjetas de crédito, débito y PayPal",
        "Los precios incluyen todos los impuestos aplicables",
        "Las facturas se envían automáticamente por email",
        "Los pagos se procesan de forma segura con encriptación SSL",
      ],
    },
    {
      icon: RefreshCw,
      title: "Cancelaciones y Cambios",
      color: "text-orange-600",
      content: [
        "Cancelación gratuita hasta 24 horas antes del evento",
        "Cambios de fecha sujetos a disponibilidad sin costo adicional",
        "Reembolsos procesados en 3-5 días hábiles",
        "No se permiten cancelaciones el mismo día del evento",
      ],
    },
  ]

  const specialConditions = [
    {
      type: "Eventos Gratuitos",
      icon: "🎉",
      description: "Los eventos gratuitos requieren registro previo pero no tienen costo de cancelación.",
      conditions: [
        "Registro obligatorio para controlar capacidad",
        "Cancelación permitida hasta 2 horas antes",
        "No se requiere información de pago",
        "Confirmación por email requerida",
      ],
    },
    {
      type: "Grupos (10+ personas)",
      icon: "👥",
      description: "Condiciones especiales para reservas grupales con descuentos aplicables.",
      conditions: [
        "Descuento del 25% para grupos de 10 o más personas",
        "Pago requerido 48 horas antes del evento",
        "Coordinador de grupo debe estar presente",
        "Cancelación hasta 72 horas antes sin penalidad",
      ],
    },
    {
      type: "Eventos Premium",
      icon: "⭐",
      description: "Eventos especiales con políticas de cancelación más estrictas.",
      conditions: [
        "Cancelación hasta 7 días antes para reembolso completo",
        "50% de reembolso entre 7-3 días antes",
        "No hay reembolso dentro de 72 horas",
        "Transferencia de boletos permitida con notificación",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Política de Reservas</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conoce nuestras políticas de reserva, cancelación y reembolso para garantizar una experiencia sin
            contratiempos en todos nuestros eventos culturales.
          </p>
          <Badge className="mt-4 bg-blue-600 text-lg px-6 py-2">Actualizado: Enero 2025</Badge>
        </div>

        {/* Main Policies */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {policies.map((policy, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-lg bg-gray-100 ${policy.color}`}>
                    <policy.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl">{policy.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {policy.content.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Special Conditions */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Condiciones Especiales</h2>
          <div className="space-y-8">
            {specialConditions.map((condition, index) => (
              <Card key={index} className="border-l-4 border-l-blue-500">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{condition.icon}</span>
                    <div>
                      <CardTitle className="text-xl">{condition.type}</CardTitle>
                      <CardDescription>{condition.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {condition.conditions.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Important Notes */}
        <div className="mb-16">
          <Card className="border-l-4 border-l-orange-500 bg-orange-50">
            <CardHeader>
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-orange-600" />
                <CardTitle className="text-xl text-orange-900">Notas Importantes</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-orange-800">
                <li>• Los reembolsos se procesan al método de pago original utilizado</li>
                <li>• Las políticas pueden variar para eventos especiales o colaboraciones</li>
                <li>• En caso de cancelación por parte del museo, se ofrece reembolso completo o cambio de fecha</li>
                <li>• Los códigos de descuento no son reembolsables en efectivo</li>
                <li>• Las transferencias de boletos deben notificarse con 24 horas de anticipación</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Contact and Support */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-blue-600" />
                <CardTitle className="text-xl">Protección al Cliente</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                Estamos comprometidos con la satisfacción de nuestros clientes. Si tienes algún problema con tu reserva,
                nuestro equipo de soporte está disponible para ayudarte.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Soporte 24/7 para emergencias</li>
                <li>• Garantía de satisfacción</li>
                <li>• Proceso de quejas transparente</li>
                <li>• Mediación en caso de disputas</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Users className="w-6 h-6 text-green-600" />
                <CardTitle className="text-xl">Soporte Personalizado</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                ¿Necesitas ayuda con tu reserva? Nuestro equipo especializado está listo para asistirte con cualquier
                consulta sobre nuestras políticas.
              </p>
              <div className="space-y-3">
                <Button className="w-full" asChild>
                  <Link href="/contacto">Contactar Soporte</Link>
                </Button>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/ayuda">Centro de Ayuda</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Legal Information */}
        <Card className="bg-gray-100">
          <CardContent className="p-8">
            <h3 className="text-xl font-bold mb-4">Información Legal</h3>
            <div className="prose prose-gray max-w-none text-sm">
              <p className="mb-4">
                Estas políticas de reserva constituyen un acuerdo legal entre el usuario y MuseandoRD. Al realizar una
                reserva, el usuario acepta estar sujeto a estos términos y condiciones.
              </p>
              <p className="mb-4">
                MuseandoRD se reserva el derecho de modificar estas políticas en cualquier momento. Los cambios entrarán
                en vigor inmediatamente después de su publicación en nuestro sitio web.
              </p>
              <p>
                Para disputas legales, se aplicará la legislación de República Dominicana y los tribunales de Santo
                Domingo tendrán jurisdicción exclusiva.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
