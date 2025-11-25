"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Calendar,
  Clock,
  MapPin,
  CreditCard,
  Download,
  X,
  Edit,
  Save,
  CheckCircle,
  XCircle,
  AlertCircle,
  Users,
  DollarSign,
  Ticket,
} from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface Event {
  id: number
  title: string
  date: string
  time: string
  location: string
  museum: string
  price: number
  capacity: number
  registeredCount: number
  category: string
  description: string
}

interface Reservation {
  id: string
  eventId: number
  userId: string
  reservationDate: string
  status: "confirmed" | "pending" | "cancelled"
  paymentStatus: "completed" | "pending" | "refunded"
  attendees: number
  totalAmount: number
  reference: string
}

interface UserProfile {
  id: string
  name: string
  lastName: string
  email: string
  phone: string
  accountType: string
  registrationDate: string
}

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [events, setEvents] = useState<Event[]>([])
  const [isEditing, setIsEditing] = useState(false)
  const [editedUser, setEditedUser] = useState<UserProfile | null>(null)
  const router = useRouter()

  useEffect(() => {
    // Verificar si el usuario está logueado
    const currentUser = localStorage.getItem("currentUser")
    if (!currentUser) {
      router.push("/iniciar-sesion")
      return
    }

    const userData = JSON.parse(currentUser)
    setUser(userData)
    setEditedUser(userData)

    // Cargar reservas del usuario
    const allReservations = JSON.parse(localStorage.getItem("reservations") || "[]")
    const userReservations = allReservations.filter((r: Reservation) => r.userId === userData.id)
    setReservations(userReservations)

    // Cargar eventos
    const allEvents = JSON.parse(localStorage.getItem("events") || "[]")
    setEvents(allEvents)
  }, [router])

  const getEventDetails = (eventId: number) => {
    return events.find((event) => event.id === eventId)
  }

  const canCancelReservation = (reservation: Reservation) => {
    const event = getEventDetails(reservation.eventId)
    if (!event) return false

    const eventDateTime = new Date(`${event.date}T${event.time}`)
    const now = new Date()
    const timeDiff = eventDateTime.getTime() - now.getTime()
    const hoursDiff = timeDiff / (1000 * 3600)

    // Eventos gratuitos: hasta 2 horas antes
    // Eventos pagados: hasta 24 horas antes
    if (event.price === 0) {
      return hoursDiff >= 2
    } else {
      return hoursDiff >= 24
    }
  }

  const handleCancelReservation = (reservationId: string) => {
    const updatedReservations = reservations.map((reservation) => {
      if (reservation.id === reservationId) {
        // Actualizar capacidad del evento
        const event = getEventDetails(reservation.eventId)
        if (event) {
          const updatedEvents = events.map((e) => {
            if (e.id === reservation.eventId) {
              return { ...e, registeredCount: e.registeredCount - reservation.attendees }
            }
            return e
          })
          localStorage.setItem("events", JSON.stringify(updatedEvents))
          setEvents(updatedEvents)
        }

        return {
          ...reservation,
          status: "cancelled" as const,
          paymentStatus: reservation.paymentStatus === "completed" ? ("refunded" as const) : ("pending" as const),
        }
      }
      return reservation
    })

    setReservations(updatedReservations)

    // Actualizar localStorage
    const allReservations = JSON.parse(localStorage.getItem("reservations") || "[]")
    const updatedAllReservations = allReservations.map((r: Reservation) => {
      const updated = updatedReservations.find((ur) => ur.id === r.id)
      return updated || r
    })
    localStorage.setItem("reservations", JSON.stringify(updatedAllReservations))
  }

  const handleSaveProfile = () => {
    if (!editedUser) return

    setUser(editedUser)
    localStorage.setItem("currentUser", JSON.stringify(editedUser))

    // Actualizar en la lista de usuarios también
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const updatedUsers = users.map((u: UserProfile) => (u.id === editedUser.id ? editedUser : u))
    localStorage.setItem("users", JSON.stringify(updatedUsers))

    setIsEditing(false)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return (
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            Confirmado
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800">
            <AlertCircle className="w-3 h-3 mr-1" />
            Pendiente
          </Badge>
        )
      case "cancelled":
        return (
          <Badge className="bg-red-100 text-red-800">
            <XCircle className="w-3 h-3 mr-1" />
            Cancelado
          </Badge>
        )
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getPaymentStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            Completado
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800">
            <AlertCircle className="w-3 h-3 mr-1" />
            Pendiente
          </Badge>
        )
      case "refunded":
        return (
          <Badge className="bg-blue-100 text-blue-800">
            <CreditCard className="w-3 h-3 mr-1" />
            Reembolsado
          </Badge>
        )
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const totalReservations = reservations.length
  const confirmedReservations = reservations.filter((r) => r.status === "confirmed").length
  const totalSpent = reservations
    .filter((r) => r.paymentStatus === "completed")
    .reduce((sum, r) => sum + r.totalAmount, 0)

  const activityHistory = [
    ...reservations.map((r) => ({
      type: "reservation",
      date: r.reservationDate,
      description: `Reserva realizada para ${getEventDetails(r.eventId)?.title || "Evento"}`,
      status: r.status,
    })),
    ...reservations
      .filter((r) => r.status === "cancelled")
      .map((r) => ({
        type: "cancellation",
        date: r.reservationDate,
        description: `Reserva cancelada para ${getEventDetails(r.eventId)?.title || "Evento"}`,
        status: "cancelled",
      })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Acceso Requerido</h1>
          <p className="text-gray-600 mb-6">Debes iniciar sesión para ver tu perfil</p>
          <Button asChild>
            <Link href="/iniciar-sesion">Iniciar Sesión</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Mi Perfil</h1>
          <p className="text-gray-600">Gestiona tu información personal y reservas</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Ticket className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Reservas</p>
                  <p className="text-2xl font-bold text-gray-900">{totalReservations}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Eventos Confirmados</p>
                  <p className="text-2xl font-bold text-gray-900">{confirmedReservations}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Gastado</p>
                  <p className="text-2xl font-bold text-gray-900">RD${totalSpent.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="reservations" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="reservations">Mis Reservas</TabsTrigger>
            <TabsTrigger value="profile">Información Personal</TabsTrigger>
            <TabsTrigger value="history">Historial</TabsTrigger>
          </TabsList>

          {/* Reservations Tab */}
          <TabsContent value="reservations" className="space-y-6">
            <div className="grid gap-6">
              {reservations.length === 0 ? (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Ticket className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No tienes reservas</h3>
                    <p className="text-gray-600 mb-6">Explora nuestros eventos y haz tu primera reserva</p>
                    <Button asChild>
                      <Link href="/eventos">Ver Eventos</Link>
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                reservations.map((reservation) => {
                  const event = getEventDetails(reservation.eventId)
                  if (!event) return null

                  return (
                    <Card key={reservation.id} className="overflow-hidden">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-xl">{event.title}</CardTitle>
                            <CardDescription className="mt-1">Referencia: {reservation.reference}</CardDescription>
                          </div>
                          <div className="flex flex-col gap-2">
                            {getStatusBadge(reservation.status)}
                            {getPaymentStatusBadge(reservation.paymentStatus)}
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Calendar className="w-4 h-4" />
                              <span>
                                {new Date(event.date).toLocaleDateString("es-ES", {
                                  weekday: "long",
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                                })}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Clock className="w-4 h-4" />
                              <span>{event.time}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <MapPin className="w-4 h-4" />
                              <span>{event.location}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Users className="w-4 h-4" />
                              <span>
                                {reservation.attendees} {reservation.attendees === 1 ? "asistente" : "asistentes"}
                              </span>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="text-sm">
                              <span className="font-medium">Museo:</span> {event.museum}
                            </div>
                            <div className="text-sm">
                              <span className="font-medium">Categoría:</span> {event.category}
                            </div>
                            <div className="text-sm">
                              <span className="font-medium">Total:</span> RD${reservation.totalAmount.toLocaleString()}
                            </div>
                            <div className="text-sm">
                              <span className="font-medium">Fecha de reserva:</span>{" "}
                              {new Date(reservation.reservationDate).toLocaleDateString("es-ES")}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-3 mt-6">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                Ver Detalles
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>{event.title}</DialogTitle>
                                <DialogDescription>Detalles completos de tu reserva</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label className="text-sm font-medium">Fecha y Hora</Label>
                                    <p className="text-sm text-gray-600">
                                      {new Date(event.date).toLocaleDateString("es-ES")} a las {event.time}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-sm font-medium">Ubicación</Label>
                                    <p className="text-sm text-gray-600">{event.location}</p>
                                  </div>
                                  <div>
                                    <Label className="text-sm font-medium">Museo</Label>
                                    <p className="text-sm text-gray-600">{event.museum}</p>
                                  </div>
                                  <div>
                                    <Label className="text-sm font-medium">Referencia</Label>
                                    <p className="text-sm text-gray-600">{reservation.reference}</p>
                                  </div>
                                </div>
                                <div>
                                  <Label className="text-sm font-medium">Descripción del Evento</Label>
                                  <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label className="text-sm font-medium">Asistentes</Label>
                                    <p className="text-sm text-gray-600">{reservation.attendees}</p>
                                  </div>
                                  <div>
                                    <Label className="text-sm font-medium">Total Pagado</Label>
                                    <p className="text-sm text-gray-600">
                                      RD${reservation.totalAmount.toLocaleString()}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>

                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              // Mock download functionality
                              alert("Descargando comprobante...")
                            }}
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Descargar Comprobante
                          </Button>

                          {reservation.status === "confirmed" && canCancelReservation(reservation) && (
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="destructive" size="sm">
                                  <X className="w-4 h-4 mr-1" />
                                  Cancelar Reserva
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>¿Cancelar reserva?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Esta acción no se puede deshacer. Tu reserva será cancelada y, si corresponde, se
                                    procesará el reembolso según nuestras políticas.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>No, mantener reserva</AlertDialogCancel>
                                  <AlertDialogAction
                                    onClick={() => handleCancelReservation(reservation.id)}
                                    className="bg-red-600 hover:bg-red-700"
                                  >
                                    Sí, cancelar reserva
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          )}

                          {reservation.status === "confirmed" && !canCancelReservation(reservation) && (
                            <Button variant="outline" size="sm" disabled>
                              <X className="w-4 h-4 mr-1" />
                              No se puede cancelar
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })
              )}
            </div>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Información Personal</CardTitle>
                    <CardDescription>Actualiza tu información de contacto</CardDescription>
                  </div>
                  {!isEditing ? (
                    <Button variant="outline" onClick={() => setIsEditing(true)}>
                      <Edit className="w-4 h-4 mr-2" />
                      Editar
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        onClick={() => {
                          setIsEditing(false)
                          setEditedUser(user)
                        }}
                      >
                        Cancelar
                      </Button>
                      <Button onClick={handleSaveProfile}>
                        <Save className="w-4 h-4 mr-2" />
                        Guardar
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Nombre</Label>
                      {isEditing ? (
                        <Input
                          id="name"
                          value={editedUser?.name || ""}
                          onChange={(e) => setEditedUser((prev) => (prev ? { ...prev, name: e.target.value } : null))}
                        />
                      ) : (
                        <p className="text-sm text-gray-600 mt-1">{user.name}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="lastName">Apellido</Label>
                      {isEditing ? (
                        <Input
                          id="lastName"
                          value={editedUser?.lastName || ""}
                          onChange={(e) =>
                            setEditedUser((prev) => (prev ? { ...prev, lastName: e.target.value } : null))
                          }
                        />
                      ) : (
                        <p className="text-sm text-gray-600 mt-1">{user.lastName}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="email">Correo Electrónico</Label>
                      {isEditing ? (
                        <Input
                          id="email"
                          type="email"
                          value={editedUser?.email || ""}
                          onChange={(e) => setEditedUser((prev) => (prev ? { ...prev, email: e.target.value } : null))}
                        />
                      ) : (
                        <p className="text-sm text-gray-600 mt-1">{user.email}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="phone">Teléfono</Label>
                      {isEditing ? (
                        <Input
                          id="phone"
                          value={editedUser?.phone || ""}
                          onChange={(e) => setEditedUser((prev) => (prev ? { ...prev, phone: e.target.value } : null))}
                        />
                      ) : (
                        <p className="text-sm text-gray-600 mt-1">{user.phone}</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t">
                  <h4 className="font-medium mb-4">Información de Cuenta</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Tipo de Cuenta</Label>
                      <p className="text-sm text-gray-600 mt-1">{user.accountType}</p>
                    </div>
                    <div>
                      <Label>Fecha de Registro</Label>
                      <p className="text-sm text-gray-600 mt-1">
                        {new Date(user.registrationDate).toLocaleDateString("es-ES")}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Historial de Actividad</CardTitle>
                <CardDescription>Cronología de todas tus acciones en la plataforma</CardDescription>
              </CardHeader>
              <CardContent>
                {activityHistory.length === 0 ? (
                  <div className="text-center py-8">
                    <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Sin actividad</h3>
                    <p className="text-gray-600">Tu historial de actividad aparecerá aquí</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {activityHistory.map((activity, index) => (
                      <div key={index} className="flex items-start gap-4 p-4 border rounded-lg">
                        <div className="flex-shrink-0">
                          {activity.type === "reservation" ? (
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          ) : (
                            <XCircle className="h-5 w-5 text-red-600" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{activity.description}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(activity.date).toLocaleDateString("es-ES", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                        {getStatusBadge(activity.status)}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
