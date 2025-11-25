"use client";

export const dynamic = "force-dynamic";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  Search,
  Star,
  ArrowLeft,
  Share2,
  Heart,
  CreditCard,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

// Event details with specific images and information
const eventDetails = {
  "1": {
    images: [
      "https://museosrd.gob.do/wp-content/uploads/2024/04/Cemies-Duhos-y-Rituales-Aborigenes.jpg",
      "https://rdedigital.com/wp-content/uploads/2025/05/noche-larga-de-museos.jpg",
      "/placeholder.svg?height=400&width=600",
    ],
    longDescription: `Exposición Cemíes, Dúhos y Rituales Aborígenes`,
    highlights: [
      "Acceso gratuito a más de 20 museos",
      "Programación especial hasta la noche",
      "Actividades para toda la familia",
      "Recorridos por la Zona Colonial UNESCO",
      "Exposiciones y talleres interactivos",
      "Presentaciones artísticas en vivo",
    ],
    requirements: [
      "Evento completamente gratuito",
      "Apto para todas las edades",
      "Se recomienda calzado cómodo para caminar",
      "Horario: 10:00 AM - 11:00 PM",
      "Punto de encuentro: Plaza de Armas",
      "Mapa de recorrido disponible en el lugar",
    ],
  },
  "2": {
    images: [
      "https://rdedigital.com/wp-content/uploads/2025/05/noche-larga-de-museos.jpg",
      "https://museos.gob.do/wp-content/uploads/2025/06/acto-inaugural.jpg",
      "/placeholder.svg?height=400&width=600",
    ],
    longDescription: `El Acto Inaugural de la Noche Larga de los Museos 2025 marca el inicio oficial de esta celebración cultural. Encabezado por el Ministro de Cultura Roberto Ángel Salcedo, este evento especial se realiza bajo el lema "Ahora por la equidad", enfatizando la importancia de hacer la cultura accesible para todos.

El acto inaugural incluye palabras de bienvenida de autoridades culturales, la presentación oficial de la programación de la noche, y una reflexión sobre el papel de los museos en la construcción de una sociedad más equitativa e inclusiva.

Este evento busca promover el vínculo de las nuevas generaciones con el patrimonio nacional, destacando la importancia de preservar y transmitir nuestra rica herencia cultural dominicana.`,
    highlights: [
      "Palabras del Ministro de Cultura",
      "Presentación oficial de la programación",
      "Reflexión sobre equidad cultural",
      "Inauguración de exposiciones especiales",
      "Reconocimiento a colaboradores culturales",
      "Apertura oficial de todos los museos",
    ],
    requirements: [
      "Evento gratuito con registro previo",
      "Capacidad limitada del auditorio",
      "Puntualidad requerida (18:00 PM)",
      "Vestimenta semi-formal sugerida",
      "Duración aproximada: 1 hora",
      "Transmisión en vivo disponible",
    ],
  },
  "3": {
    images: [
      "https://museosrd.gob.do/wp-content/uploads/2025/06/6-Artistas-Dominicanos-en-el-Pompidou.jpg",
      "https://www.centrepompidou.fr/media/picture/7c/d8/7cd8c0c8c0c8c0c8c0c8c0c8c0c8c0c8.jpg",
      "/placeholder.svg?height=400&width=600",
    ],
    longDescription: `Este coloquio especial analiza la histórica participación de seis destacados artistas dominicanos en la prestigiosa exposición "París noir" del Centro Pompidou de París. La muestra, enfocada en arte anticolonial del período 1950-2000, representa un hito importante para el arte dominicano en el escenario internacional.

El panel reunirá a expertos en arte contemporáneo, curadores y críticos culturales para discutir el impacto y significado de esta participación. Se analizará cómo el arte dominicano contribuye al diálogo global sobre descolonización, identidad cultural y resistencia artística.

Los artistas dominicanos incluidos en esta exposición internacional han sido seleccionados por su contribución significativa al movimiento artístico anticolonial, representando la voz y perspectiva caribeña en este importante contexto cultural.`,
    highlights: [
      "Panel con expertos internacionales",
      "Análisis de arte anticolonial dominicano",
      "Contexto de la exposición del Pompidou",
      "Discusión sobre identidad cultural",
      "Presentación de obras seleccionadas",
      "Sesión de preguntas y respuestas",
    ],
    requirements: [
      "Evento académico gratuito",
      "Dirigido a estudiantes y profesionales del arte",
      "Conocimientos básicos de arte contemporáneo recomendados",
      "Duración: 2 horas con intermedio",
      "Material de apoyo incluido",
      "Certificado de participación disponible",
    ],
  },
};

export default function EventsPage() {
  const searchParams = useSearchParams();
  const eventId = searchParams.get("id");
  const [events, setEvents] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMuseum, setSelectedMuseum] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [event, setEvent] = useState<any>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [bookingForm, setBookingForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequirements: "",
  });

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem("museumUser");
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);

      // Pre-fill form with user data
      setBookingForm({
        firstName: parsedUser.firstName || "",
        lastName: parsedUser.lastName || "",
        email: parsedUser.email || "",
        phone: parsedUser.phone || "",
        specialRequirements: "",
      });
    }

    // Load events from localStorage
    const savedEvents = JSON.parse(
      localStorage.getItem("museumEvents") || "[]"
    );
    // Add some default events if none exist
    if (savedEvents.length === 0) {
      const defaultEvents = [
        {
          id: "1",
          name: "Noche Larga de los Museos",
          description:
            "Una celebración cultural única en la Ciudad Colonial de Santo Domingo, donde más de 20 museos y centros culturales abren sus puertas hasta la noche sin costo, con una programación dirigida a toda la familia.",
          date: "2025-05-17",
          time: "10:00",
          location: "Zona Colonial",
          museum: "Múltiples Museos - Ciudad Colonial",
          capacity: 1000,
          booked: 456,
          price: 0,
          rating: 4.8,
          category: "Evento Cultural",
          featured: true,
          status: "active",
        },
        {
          id: "2",
          name: "Acto Inaugural - Noche Larga de los Museos 2025",
          description:
            "Acto inaugural encabezado por el Ministro de Cultura Roberto Ángel Salcedo, promoviendo el vínculo de las nuevas generaciones con el patrimonio nacional bajo el lema 'Ahora por la equidad'.",
          date: "2025-05-17",
          time: "18:00",
          location: "Auditorio Carlos Esteban Deive",
          museum: "Museo del Hombre Dominicano",
          capacity: 200,
          booked: 156,
          price: 0,
          rating: 4.9,
          category: "Acto Inaugural",
          featured: true,
          status: "active",
        },
        {
          id: "3",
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
          rating: 4.7,
          category: "Coloquio",
          featured: true,
          status: "active",
        },
      ];
      localStorage.setItem("museumEvents", JSON.stringify(defaultEvents));
      setEvents(defaultEvents);
    } else {
      setEvents(savedEvents);
    }

    if (eventId) {
      // Load event from localStorage
      const foundEvent = savedEvents.find((e: any) => e.id === eventId);

      if (foundEvent) {
        // Add specific details for this event
        const specificDetails =
          eventDetails[eventId as keyof typeof eventDetails];
        const eventWithDetails = {
          ...foundEvent,
          ...specificDetails,
          reviewCount: 127,
        };
        setEvent(eventWithDetails);
      }
    }
  }, [eventId]);

  const handleBookingSubmit = () => {
    if (!user) {
      alert("Debes iniciar sesión para hacer una reserva");
      window.location.href = "/iniciar-sesion";
      return;
    }

    // Create booking
    const booking = {
      id: Date.now().toString(),
      userId: user.id,
      eventId: event.id,
      quantity: quantity,
      totalAmount: event.price === 0 ? 0 : event.price * quantity + 75, // No service fee for free events
      bookingStatus: "confirmed",
      paymentStatus: event.price === 0 ? "completed" : "completed", // Auto-complete for free events
      bookingReference: `RES-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...bookingForm,
    };

    // Save booking to localStorage
    const existingBookings = JSON.parse(
      localStorage.getItem("museumBookings") || "[]"
    );
    existingBookings.push(booking);
    localStorage.setItem("museumBookings", JSON.stringify(existingBookings));

    // Update event booked count
    const updatedEvents = events.map((e: any) =>
      e.id === event.id ? { ...e, booked: (e.booked || 0) + quantity } : e
    );
    localStorage.setItem("museumEvents", JSON.stringify(updatedEvents));

    const message =
      event.price === 0
        ? `¡Registro confirmado! Tu referencia es: ${booking.bookingReference}. El evento es gratuito.`
        : `¡Reserva confirmada! Tu referencia es: ${booking.bookingReference}`;

    alert(message);
    setIsBookingOpen(false);

    // Reset only special requirements
    setBookingForm((prev) => ({
      ...prev,
      specialRequirements: "",
    }));
  };

  // Filter and sort events
  const filteredEvents = events
    .filter((event) => {
      const matchesSearch =
        event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesMuseum =
        selectedMuseum === "all" || event.museum === selectedMuseum;
      const matchesCategory =
        selectedCategory === "all" || event.category === selectedCategory;
      return (
        matchesSearch &&
        matchesMuseum &&
        matchesCategory &&
        event.status === "active"
      );
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "date":
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case "price":
          return a.price - b.price;
        case "rating":
          return (b.rating || 0) - (a.rating || 0);
        case "popularity":
          return b.booked / b.capacity - a.booked / a.capacity;
        default:
          return 0;
      }
    });

  const featuredEvents = filteredEvents.filter((event) => event.featured);
  const regularEvents = filteredEvents.filter((event) => !event.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Eventos de Museos
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubre eventos fascinantes en nuestros museos asociados. Desde
            exposiciones hasta talleres, encuentra tu próxima aventura cultural
            dominicana.
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="md:col-span-2 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Buscar eventos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedMuseum} onValueChange={setSelectedMuseum}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos los Museos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los Museos</SelectItem>
                  <SelectItem value="Múltiples Museos - Ciudad Colonial">
                    Múltiples Museos - Ciudad Colonial
                  </SelectItem>
                  <SelectItem value="Museo del Hombre Dominicano">
                    Museo del Hombre Dominicano
                  </SelectItem>
                  <SelectItem value="Museo de Arte Moderno">
                    Museo de Arte Moderno
                  </SelectItem>
                  <SelectItem value="Museo Nacional de Historia Natural">
                    Museo Nacional de Historia Natural
                  </SelectItem>
                </SelectContent>
              </Select>
              <Select
                value={selectedCategory}
                onValueChange={setSelectedCategory}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Todas las Categorías" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las Categorías</SelectItem>
                  <SelectItem value="Evento Cultural">
                    Eventos Culturales
                  </SelectItem>
                  <SelectItem value="Acto Inaugural">
                    Actos Inaugurales
                  </SelectItem>
                  <SelectItem value="Coloquio">Coloquios</SelectItem>
                  <SelectItem value="Taller">Talleres</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Ordenar por" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date">Fecha</SelectItem>
                  <SelectItem value="price">Precio</SelectItem>
                  <SelectItem value="rating">Calificación</SelectItem>
                  <SelectItem value="popularity">Popularidad</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {event ? (
          <>
            {/* Back Button */}
            <div className="mb-6">
              <Button variant="ghost" asChild className="mb-4">
                <Link href="/eventos" className="flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Volver a Eventos
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Image Gallery */}
                <Card className="overflow-hidden">
                  <div className="aspect-video relative">
                    <img
                      src={event.images?.[selectedImage] || "/placeholder.svg"}
                      alt={event.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      {event.featured && (
                        <Badge className="bg-blue-600">Destacado</Badge>
                      )}
                      <Badge variant="outline" className="bg-white/90">
                        {event.category}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4 flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="bg-white/90"
                      >
                        <Share2 className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="bg-white/90"
                      >
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  {event.images && event.images.length > 1 && (
                    <div className="p-4 flex gap-2 overflow-x-auto">
                      {event.images.map((image: string, index: number) => (
                        <button
                          key={index}
                          onClick={() => setSelectedImage(index)}
                          className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 ${
                            selectedImage === index
                              ? "border-blue-500"
                              : "border-gray-200"
                          }`}
                        >
                          <img
                            src={image || "/placeholder.svg"}
                            alt={`${event.name} ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </Card>

                {/* Event Details */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <MapPin className="w-4 h-4" />
                        {event.museum} • {event.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">
                          {event.rating || 4.5}
                        </span>
                        <span className="text-sm text-gray-500">
                          ({event.reviewCount || 127} reseñas)
                        </span>
                      </div>
                    </div>
                    <CardTitle className="text-2xl md:text-3xl">
                      {event.name}
                    </CardTitle>
                    <CardDescription className="text-lg">
                      {event.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-blue-500" />
                        <div>
                          <div className="font-medium">
                            {new Date(event.date).toLocaleDateString("es-DO", {
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-blue-500" />
                        <div>
                          <div className="font-medium">{event.time}</div>
                          <div className="text-gray-500">2.5 horas</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="w-4 h-4 text-blue-500" />
                        <div>
                          <div className="font-medium">
                            {event.capacity - (event.booked || 0)} espacios
                            disponibles
                          </div>
                          <div className="text-gray-500">
                            de {event.capacity}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CreditCard className="w-4 h-4 text-blue-500" />
                        <div>
                          <div className="font-medium">
                            {event.price === 0 ? "GRATIS" : `RD$${event.price}`}
                          </div>
                          <div className="text-gray-500">
                            {event.price === 0 ? "Sin costo" : "por persona"}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h3 className="font-semibold text-lg mb-3">
                          Acerca de Este Evento
                        </h3>
                        <div className="prose prose-gray max-w-none">
                          {event.longDescription
                            ?.split("\n")
                            .map((paragraph: string, index: number) => (
                              <p
                                key={index}
                                className="mb-4 text-gray-700 leading-relaxed"
                              >
                                {paragraph}
                              </p>
                            ))}
                        </div>
                      </div>

                      {event.highlights && (
                        <div>
                          <h3 className="font-semibold text-lg mb-3">
                            Aspectos Destacados del Evento
                          </h3>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {event.highlights.map(
                              (highlight: string, index: number) => (
                                <li
                                  key={index}
                                  className="flex items-center gap-2 text-gray-700"
                                >
                                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                  {highlight}
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                      )}

                      {event.requirements && (
                        <div>
                          <h3 className="font-semibold text-lg mb-3">
                            Información Importante
                          </h3>
                          <ul className="space-y-2">
                            {event.requirements.map(
                              (requirement: string, index: number) => (
                                <li
                                  key={index}
                                  className="flex items-start gap-2 text-gray-700"
                                >
                                  <div className="w-2 h-2 bg-gray-400 rounded-full mt-2"></div>
                                  {requirement}
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Booking Sidebar */}
              <div className="lg:col-span-1">
                <Card className="sticky top-8">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>
                        {event.price === 0 ? "GRATIS" : `RD$${event.price}`}
                      </span>
                      <Badge
                        variant={
                          event.capacity - (event.booked || 0) > 10
                            ? "default"
                            : "destructive"
                        }
                      >
                        {event.capacity - (event.booked || 0) > 10
                          ? "Disponible"
                          : `Solo ${
                              event.capacity - (event.booked || 0)
                            } disponibles`}
                      </Badge>
                    </CardTitle>
                    <CardDescription>
                      {event.price === 0 ? "Evento gratuito" : "por persona"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="quantity">
                        Número de {event.price === 0 ? "Registros" : "Boletos"}
                      </Label>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          disabled={quantity <= 1}
                        >
                          -
                        </Button>
                        <Input
                          id="quantity"
                          type="number"
                          value={quantity}
                          onChange={(e) =>
                            setQuantity(
                              Math.max(
                                1,
                                Math.min(
                                  event.capacity - (event.booked || 0),
                                  Number.parseInt(e.target.value) || 1
                                )
                              )
                            )
                          }
                          className="text-center"
                          min="1"
                          max={event.capacity - (event.booked || 0)}
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            setQuantity(
                              Math.min(
                                event.capacity - (event.booked || 0),
                                quantity + 1
                              )
                            )
                          }
                          disabled={
                            quantity >= event.capacity - (event.booked || 0)
                          }
                        >
                          +
                        </Button>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex justify-between items-center mb-2">
                        <span>
                          Subtotal ({quantity}{" "}
                          {event.price === 0 ? "registro" : "boleto"}
                          {quantity > 1 ? "s" : ""})
                        </span>
                        <span>
                          {event.price === 0
                            ? "GRATIS"
                            : `RD$${event.price * quantity}`}
                        </span>
                      </div>
                      {event.price > 0 && (
                        <div className="flex justify-between items-center mb-2 text-sm text-gray-600">
                          <span>Tarifa de servicio</span>
                          <span>RD$75</span>
                        </div>
                      )}
                      <div className="flex justify-between items-center font-semibold text-lg border-t pt-2">
                        <span>Total</span>
                        <span>
                          {event.price === 0
                            ? "GRATIS"
                            : `RD$${event.price * quantity + 75}`}
                        </span>
                      </div>
                    </div>

                    <Dialog
                      open={isBookingOpen}
                      onOpenChange={setIsBookingOpen}
                    >
                      <DialogTrigger asChild>
                        <Button
                          className="w-full"
                          size="lg"
                          disabled={event.capacity - (event.booked || 0) === 0}
                        >
                          {event.capacity - (event.booked || 0) === 0
                            ? "Agotado"
                            : event.price === 0
                            ? "Registrarse Gratis"
                            : "Reservar Ahora"}
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>
                            {event.price === 0
                              ? "Completar tu Registro"
                              : "Completar tu Reserva"}
                          </DialogTitle>
                          <DialogDescription>
                            {user
                              ? `Confirma tu ${
                                  event.price === 0 ? "registro" : "reserva"
                                } para ${event.name}.`
                              : `Por favor proporciona tus datos para completar el ${
                                  event.price === 0 ? "registro" : "reserva"
                                } de ${event.name}.`}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          {user && (
                            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                              <p className="text-sm text-green-800">
                                ✓ Usando datos de tu cuenta: {user.firstName}{" "}
                                {user.lastName}
                              </p>
                            </div>
                          )}

                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="firstName">Nombre</Label>
                              <Input
                                id="firstName"
                                value={bookingForm.firstName}
                                onChange={(e) =>
                                  setBookingForm((prev) => ({
                                    ...prev,
                                    firstName: e.target.value,
                                  }))
                                }
                                placeholder="Juan"
                                disabled={!!user}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="lastName">Apellido</Label>
                              <Input
                                id="lastName"
                                value={bookingForm.lastName}
                                onChange={(e) =>
                                  setBookingForm((prev) => ({
                                    ...prev,
                                    lastName: e.target.value,
                                  }))
                                }
                                placeholder="Pérez"
                                disabled={!!user}
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email">Correo Electrónico</Label>
                            <Input
                              id="email"
                              type="email"
                              value={bookingForm.email}
                              onChange={(e) =>
                                setBookingForm((prev) => ({
                                  ...prev,
                                  email: e.target.value,
                                }))
                              }
                              placeholder="juan@ejemplo.com"
                              disabled={!!user}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone">Número de Teléfono</Label>
                            <Input
                              id="phone"
                              type="tel"
                              value={bookingForm.phone}
                              onChange={(e) =>
                                setBookingForm((prev) => ({
                                  ...prev,
                                  phone: e.target.value,
                                }))
                              }
                              placeholder="+1 (809) 123-4567"
                              disabled={!!user}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="requirements">
                              Requerimientos Especiales (Opcional)
                            </Label>
                            <Textarea
                              id="requirements"
                              value={bookingForm.specialRequirements}
                              onChange={(e) =>
                                setBookingForm((prev) => ({
                                  ...prev,
                                  specialRequirements: e.target.value,
                                }))
                              }
                              placeholder="Necesidades de accesibilidad o solicitudes especiales..."
                              rows={3}
                            />
                          </div>

                          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <h4 className="font-medium text-blue-900 mb-2">
                              {event.price === 0
                                ? "Resumen de Registro"
                                : "Resumen de Reserva"}
                            </h4>
                            <div className="text-sm text-blue-800 space-y-1">
                              <div className="flex justify-between">
                                <span>Evento:</span>
                                <span className="font-medium">
                                  {event.name}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span>Fecha:</span>
                                <span>
                                  {new Date(event.date).toLocaleDateString(
                                    "es-DO"
                                  )}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span>Hora:</span>
                                <span>{event.time}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>
                                  {event.price === 0 ? "Registros" : "Boletos"}:
                                </span>
                                <span>{quantity}</span>
                              </div>
                              <div className="flex justify-between font-medium border-t border-blue-200 pt-1">
                                <span>Total:</span>
                                <span>
                                  {event.price === 0
                                    ? "GRATIS"
                                    : `RD$${event.price * quantity + 75}`}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <DialogFooter>
                          <Button
                            variant="outline"
                            onClick={() => setIsBookingOpen(false)}
                          >
                            Cancelar
                          </Button>
                          <Button onClick={handleBookingSubmit}>
                            {event.price === 0
                              ? "Confirmar Registro"
                              : "Completar Reserva"}
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>

                    <div className="text-center text-sm text-gray-500">
                      <p>
                        {event.price === 0
                          ? "Registro gratuito - Cancelación hasta 24 horas antes del evento"
                          : "Cancelación gratuita hasta 24 horas antes del evento"}
                      </p>
                    </div>

                    {event.price === 0 && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <h4 className="font-medium text-green-900 mb-2">
                          🎉 Evento Gratuito
                        </h4>
                        <p className="text-sm text-green-800">
                          Este evento es completamente gratuito. Solo necesitas
                          registrarte para asegurar tu lugar.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Featured Events */}
            {featuredEvents.length > 0 && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Eventos Destacados
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredEvents.map((event) => (
                    <Card
                      key={event.id}
                      className="overflow-hidden hover:shadow-lg transition-shadow border-2 border-blue-200"
                    >
                      <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 relative">
                        <img
                          src={
                            eventDetails[event.id as keyof typeof eventDetails]
                              ?.images?.[0] || "/placeholder.svg"
                          }
                          alt={event.name}
                          className="w-full h-full object-cover"
                        />
                        <Badge className="absolute top-4 left-4 bg-blue-600">
                          Destacado
                        </Badge>
                        <Badge className="absolute top-4 right-4 bg-green-500">
                          {event.price === 0 ? "GRATIS" : `RD$${event.price}`}
                        </Badge>
                      </div>
                      <CardHeader>
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="outline">{event.category}</Badge>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-medium">
                              {event.rating}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                          <MapPin className="w-4 h-4" />
                          {event.museum}
                        </div>
                        <CardTitle className="line-clamp-2">
                          {event.name}
                        </CardTitle>
                        <CardDescription className="line-clamp-3">
                          {event.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(event.date).toLocaleDateString("es-DO")}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {event.time}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Users className="w-4 h-4" />
                            <span>
                              {event.booked}/{event.capacity}{" "}
                              {event.price === 0 ? "registrados" : "reservados"}
                            </span>
                            <div className="flex-1 bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-blue-500 h-2 rounded-full"
                                style={{
                                  width: `${
                                    (event.booked / event.capacity) * 100
                                  }%`,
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
                            <Button variant="outline" className="flex-1">
                              {event.price === 0 ? "Registrarse" : "Reservar"}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* All Events */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Todos los Eventos ({filteredEvents.length})
                </h2>
                <div className="text-sm text-gray-500">
                  Mostrando {filteredEvents.length} de {events.length} eventos
                </div>
              </div>

              {filteredEvents.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-12">
                    <div className="text-gray-400 mb-4">
                      <Search className="w-12 h-12 mx-auto" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      No se encontraron eventos
                    </h3>
                    <p className="text-gray-500 mb-4">
                      Intenta ajustar tus criterios de búsqueda o filtros para
                      encontrar más eventos.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSearchTerm("");
                        setSelectedMuseum("all");
                        setSelectedCategory("all");
                      }}
                    >
                      Limpiar Filtros
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {regularEvents.map((event) => (
                    <Card
                      key={event.id}
                      className="overflow-hidden hover:shadow-lg transition-shadow"
                    >
                      <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 relative">
                        <img
                          src={
                            eventDetails[event.id as keyof typeof eventDetails]
                              ?.images?.[0] || "/placeholder.svg"
                          }
                          alt={event.name}
                          className="w-full h-full object-cover"
                        />
                        <Badge className="absolute top-4 right-4 bg-green-500">
                          {event.price === 0 ? "GRATIS" : `RD$${event.price}`}
                        </Badge>
                      </div>
                      <CardHeader>
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="outline">{event.category}</Badge>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-medium">
                              {event.rating}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                          <MapPin className="w-4 h-4" />
                          {event.museum}
                        </div>
                        <CardTitle className="line-clamp-2">
                          {event.name}
                        </CardTitle>
                        <CardDescription className="line-clamp-3">
                          {event.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(event.date).toLocaleDateString("es-DO")}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {event.time}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Users className="w-4 h-4" />
                            <span>
                              {event.booked}/{event.capacity}{" "}
                              {event.price === 0 ? "registrados" : "reservados"}
                            </span>
                            <div className="flex-1 bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-blue-500 h-2 rounded-full"
                                style={{
                                  width: `${
                                    (event.booked / event.capacity) * 100
                                  }%`,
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
                            <Button variant="outline" className="flex-1">
                              {event.price === 0 ? "Registrarse" : "Reservar"}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
