// Utility functions for localStorage operations

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  password: string;
  role: "user" | "admin"; // Simplified to only 2 roles
  createdAt: string;
  emailVerified: boolean;
  isActive: boolean;
}

export interface Event {
  id: string;
  name: string;
  description: string;
  date: string;
  time: string;
  location: string;
  museum: string;
  capacity: number;
  booked: number;
  price: number;
  category: string;
  status: "draft" | "active" | "cancelled" | "completed";
  featured: boolean;
  rating?: number;
  createdBy: string;
  createdAt: string;
}

export interface Booking {
  id: string;
  userId: string;
  eventId: string;
  quantity: number;
  totalAmount: number;
  bookingStatus: "pending" | "confirmed" | "cancelled" | "refunded";
  paymentStatus: "pending" | "completed" | "failed" | "refunded";
  bookingReference: string;
  specialRequirements?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  createdAt: string;
}

export interface TourCode {
  id: string;
  code: string;
  userId: string;
  purchaseDate: string;
  expiryDate: string;
  isActive: boolean;
  tourType: string;
}

// Initialize default data if not exists
export const initializeDefaultData = () => {
  // Initialize default admin user
  const existingUsers = JSON.parse(localStorage.getItem("museumUsers") || "[]");
  if (existingUsers.length === 0) {
    const defaultUsers: User[] = [
      {
        id: "1",
        firstName: "Admin",
        lastName: "Sistema",
        email: "admin@museumevents.com",
        password: "admin123",
        role: "admin", // Only admin role
        createdAt: new Date().toISOString(),
        emailVerified: true,
        isActive: true,
      },
      {
        id: "2",
        firstName: "Usuario",
        lastName: "Demo",
        email: "usuario@ejemplo.com",
        password: "usuario123",
        role: "user", // Only user role
        createdAt: new Date().toISOString(),
        emailVerified: true,
        isActive: true,
      },
      {
        id: "3",
        firstName: "Usuario",
        lastName: "Demo",
        email: "usuario@admin.com",
        password: "usuario123",
        role: "admin", // Only user role
        createdAt: new Date().toISOString(),
        emailVerified: true,
        isActive: true,
      },
    ];
    localStorage.setItem("museumUsers", JSON.stringify(defaultUsers));
  }

  // Initialize default events
  const existingEvents = JSON.parse(
    localStorage.getItem("museumEvents") || "[]"
  );
  if (existingEvents.length === 0) {
    const defaultEvents: Event[] = [
      {
        id: "1",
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
        category: "Evento Cultural",
        status: "active",
        featured: true,
        rating: 4.8,
        createdBy: "1",
        createdAt: new Date().toISOString(),
      },
      {
        id: "2",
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
        category: "Acto Inaugural",
        status: "active",
        featured: true,
        rating: 4.9,
        createdBy: "1",
        createdAt: new Date().toISOString(),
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
        category: "Coloquio",
        status: "active",
        featured: true,
        rating: 4.7,
        createdBy: "1",
        createdAt: new Date().toISOString(),
      },
    ];
    localStorage.setItem("museumEvents", JSON.stringify(defaultEvents));
  }

  // Initialize empty bookings array
  if (!localStorage.getItem("museumBookings")) {
    localStorage.setItem("museumBookings", JSON.stringify([]));
  }

  // Initialize tour codes
  if (!localStorage.getItem("museumTourCodes")) {
    const defaultTourCodes: TourCode[] = [
      {
        id: "1",
        code: "TOUR2025",
        userId: "2",
        purchaseDate: new Date().toISOString(),
        expiryDate: new Date(
          Date.now() + 30 * 24 * 60 * 60 * 1000
        ).toISOString(), // 30 days
        isActive: true,
        tourType: "complete",
      },
      {
        id: "2",
        code: "MUSEO3D",
        userId: "2",
        purchaseDate: new Date().toISOString(),
        expiryDate: new Date(
          Date.now() + 30 * 24 * 60 * 60 * 1000
        ).toISOString(),
        isActive: true,
        tourType: "3d",
      },
    ];
    localStorage.setItem("museumTourCodes", JSON.stringify(defaultTourCodes));
  }
};

// User management functions
export const getUsers = (): User[] => {
  return JSON.parse(localStorage.getItem("museumUsers") || "[]");
};

export const saveUsers = (users: User[]) => {
  localStorage.setItem("museumUsers", JSON.stringify(users));
};

export const getCurrentUser = (): User | null => {
  const userData = localStorage.getItem("museumUser");
  return userData ? JSON.parse(userData) : null;
};

export const setCurrentUser = (user: User) => {
  localStorage.setItem("museumUser", JSON.stringify(user));
  localStorage.setItem("museumToken", "authenticated");
};

export const logout = () => {
  localStorage.removeItem("museumUser");
  localStorage.removeItem("museumToken");
};

// Event management functions
export const getEvents = (): Event[] => {
  return JSON.parse(localStorage.getItem("museumEvents") || "[]");
};

export const saveEvents = (events: Event[]) => {
  localStorage.setItem("museumEvents", JSON.stringify(events));
};

export const getEventById = (id: string): Event | null => {
  const events = getEvents();
  return events.find((event) => event.id === id) || null;
};

// Booking management functions
export const getBookings = (): Booking[] => {
  return JSON.parse(localStorage.getItem("museumBookings") || "[]");
};

export const saveBookings = (bookings: Booking[]) => {
  localStorage.setItem("museumBookings", JSON.stringify(bookings));
};

export const getUserBookings = (userId: string): Booking[] => {
  const bookings = getBookings();
  return bookings.filter((booking) => booking.userId === userId);
};

export const createBooking = (
  bookingData: Omit<Booking, "id" | "createdAt" | "bookingReference">
) => {
  const bookings = getBookings();
  const newBooking: Booking = {
    ...bookingData,
    id: Date.now().toString(),
    bookingReference: `RES-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };

  bookings.push(newBooking);
  saveBookings(bookings);

  // Update event booked count
  const events = getEvents();
  const updatedEvents = events.map((event) =>
    event.id === newBooking.eventId
      ? { ...event, booked: event.booked + newBooking.quantity }
      : event
  );
  saveEvents(updatedEvents);

  return newBooking;
};

// Tour code management functions
export const getTourCodes = (): TourCode[] => {
  return JSON.parse(localStorage.getItem("museumTourCodes") || "[]");
};

export const saveTourCodes = (tourCodes: TourCode[]) => {
  localStorage.setItem("museumTourCodes", JSON.stringify(tourCodes));
};

export const validateTourCode = (code: string): boolean => {
  const validCodes = ["TOUR2025", "MUSEO3D", "VIRTUAL001", "CULTURA2025"];
  return validCodes.includes(code.toUpperCase());
};

export const createTourCode = (userId: string, tourType: string): string => {
  const tourCodes = getTourCodes();
  const newCode = `TOUR${Date.now().toString().slice(-6)}`;

  const newTourCode: TourCode = {
    id: Date.now().toString(),
    code: newCode,
    userId: userId,
    purchaseDate: new Date().toISOString(),
    expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    isActive: true,
    tourType: tourType,
  };

  tourCodes.push(newTourCode);
  saveTourCodes(tourCodes);

  return newCode;
};
