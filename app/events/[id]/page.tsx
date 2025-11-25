"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Calendar, MapPin, Users, Clock, Star, ArrowLeft, Share2, Heart, CreditCard } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

// Mock event data - in real app, this would be fetched based on the ID
const eventData = {
  id: 1,
  name: "Ancient Civilizations Exhibition Opening",
  description:
    "Discover the mysteries of ancient civilizations through rare artifacts and interactive displays. This exclusive opening event features guided tours by our expert curators, complimentary refreshments, and special presentations on archaeological discoveries.",
  longDescription:
    "Join us for an extraordinary journey through time as we unveil our newest exhibition featuring artifacts from ancient Egypt, Greece, Rome, and Mesopotamia. This opening event offers visitors the first opportunity to explore rare treasures including a 3,000-year-old Egyptian sarcophagus, Greek pottery from the Classical period, and Roman sculptures recently acquired through international partnerships.\n\nThe evening will begin with a welcome reception featuring Mediterranean-inspired refreshments, followed by guided tours led by our expert curators who will share fascinating stories behind each artifact. Special presentations will highlight recent archaeological discoveries and the advanced techniques used to preserve these ancient treasures.\n\nThis is a unique opportunity to experience history up close and gain insights into the daily lives, beliefs, and achievements of ancient civilizations that continue to influence our world today.",
  date: "2024-02-15",
  time: "18:00",
  location: "Main Gallery",
  museum: "Metropolitan Museum",
  capacity: 150,
  booked: 89,
  price: 25,
  rating: 4.8,
  reviewCount: 127,
  category: "Exhibition",
  featured: true,
  images: [
    "/placeholder.svg?height=400&width=600",
    "/placeholder.svg?height=400&width=600",
    "/placeholder.svg?height=400&width=600",
  ],
  highlights: [
    "Exclusive curator-led tours",
    "Complimentary refreshments",
    "First access to new artifacts",
    "Special archaeological presentations",
    "Interactive displays and demonstrations",
  ],
  requirements: [
    "Valid photo ID required",
    "Recommended for ages 12+",
    "Photography permitted (no flash)",
    "Wheelchair accessible",
    "Duration: approximately 2.5 hours",
  ],
}

export default function EventDetailPage() {
  const params = useParams()
  const [selectedImage, setSelectedImage] = useState(0)
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [bookingForm, setBookingForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequirements: "",
  })

  const handleBookingSubmit = () => {
    // In real app, this would process the booking
    console.log("Booking submitted:", { quantity, ...bookingForm })
    setIsBookingOpen(false)
    // Show success message or redirect
  }

  const totalPrice = eventData.price * quantity
  const availableSpots = eventData.capacity - eventData.booked

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Button variant="ghost" asChild className="mb-4">
            <Link href="/events" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Events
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
                  src={eventData.images[selectedImage] || "/placeholder.svg"}
                  alt={eventData.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {eventData.featured && <Badge className="bg-blue-600">Featured</Badge>}
                  <Badge variant="outline" className="bg-white/90">
                    {eventData.category}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4 flex gap-2">
                  <Button size="sm" variant="outline" className="bg-white/90">
                    <Share2 className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="bg-white/90">
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              {eventData.images.length > 1 && (
                <div className="p-4 flex gap-2 overflow-x-auto">
                  {eventData.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 ${
                        selectedImage === index ? "border-blue-500" : "border-gray-200"
                      }`}
                    >
                      <img
                        src={image || "/placeholder.svg"}
                        alt={`${eventData.name} ${index + 1}`}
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
                    {eventData.museum} • {eventData.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{eventData.rating}</span>
                    <span className="text-sm text-gray-500">({eventData.reviewCount} reviews)</span>
                  </div>
                </div>
                <CardTitle className="text-2xl md:text-3xl">{eventData.name}</CardTitle>
                <CardDescription className="text-lg">{eventData.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-blue-500" />
                    <div>
                      <div className="font-medium">
                        {new Date(eventData.date).toLocaleDateString("en-US", {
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
                      <div className="font-medium">{eventData.time}</div>
                      <div className="text-gray-500">2.5 hours</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-blue-500" />
                    <div>
                      <div className="font-medium">{availableSpots} spots left</div>
                      <div className="text-gray-500">of {eventData.capacity}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CreditCard className="w-4 h-4 text-blue-500" />
                    <div>
                      <div className="font-medium">${eventData.price}</div>
                      <div className="text-gray-500">per person</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-lg mb-3">About This Event</h3>
                    <div className="prose prose-gray max-w-none">
                      {eventData.longDescription.split("\n").map((paragraph, index) => (
                        <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg mb-3">Event Highlights</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {eventData.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-center gap-2 text-gray-700">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg mb-3">Important Information</h3>
                    <ul className="space-y-2">
                      {eventData.requirements.map((requirement, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-700">
                          <div className="w-2 h-2 bg-gray-400 rounded-full mt-2"></div>
                          {requirement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>${eventData.price}</span>
                  <Badge variant={availableSpots > 10 ? "default" : "destructive"}>
                    {availableSpots > 10 ? "Available" : `Only ${availableSpots} left`}
                  </Badge>
                </CardTitle>
                <CardDescription>per person</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="quantity">Number of Tickets</Label>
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
                        setQuantity(Math.max(1, Math.min(availableSpots, Number.parseInt(e.target.value) || 1)))
                      }
                      className="text-center"
                      min="1"
                      max={availableSpots}
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setQuantity(Math.min(availableSpots, quantity + 1))}
                      disabled={quantity >= availableSpots}
                    >
                      +
                    </Button>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center mb-2">
                    <span>
                      Subtotal ({quantity} ticket{quantity > 1 ? "s" : ""})
                    </span>
                    <span>${totalPrice}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2 text-sm text-gray-600">
                    <span>Service fee</span>
                    <span>$2.50</span>
                  </div>
                  <div className="flex justify-between items-center font-semibold text-lg border-t pt-2">
                    <span>Total</span>
                    <span>${totalPrice + 2.5}</span>
                  </div>
                </div>

                <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full" size="lg" disabled={availableSpots === 0}>
                      {availableSpots === 0 ? "Sold Out" : "Book Now"}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Complete Your Booking</DialogTitle>
                      <DialogDescription>
                        Please provide your details to complete the booking for {eventData.name}.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name</Label>
                          <Input
                            id="firstName"
                            value={bookingForm.firstName}
                            onChange={(e) => setBookingForm((prev) => ({ ...prev, firstName: e.target.value }))}
                            placeholder="John"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input
                            id="lastName"
                            value={bookingForm.lastName}
                            onChange={(e) => setBookingForm((prev) => ({ ...prev, lastName: e.target.value }))}
                            placeholder="Doe"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={bookingForm.email}
                          onChange={(e) => setBookingForm((prev) => ({ ...prev, email: e.target.value }))}
                          placeholder="john@example.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={bookingForm.phone}
                          onChange={(e) => setBookingForm((prev) => ({ ...prev, phone: e.target.value }))}
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="requirements">Special Requirements (Optional)</Label>
                        <Textarea
                          id="requirements"
                          value={bookingForm.specialRequirements}
                          onChange={(e) => setBookingForm((prev) => ({ ...prev, specialRequirements: e.target.value }))}
                          placeholder="Any accessibility needs or special requests..."
                          rows={3}
                        />
                      </div>
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h4 className="font-medium text-blue-900 mb-2">Booking Summary</h4>
                        <div className="text-sm text-blue-800 space-y-1">
                          <div className="flex justify-between">
                            <span>Event:</span>
                            <span className="font-medium">{eventData.name}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Date:</span>
                            <span>{new Date(eventData.date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Time:</span>
                            <span>{eventData.time}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Tickets:</span>
                            <span>{quantity}</span>
                          </div>
                          <div className="flex justify-between font-medium border-t border-blue-200 pt-1">
                            <span>Total:</span>
                            <span>${totalPrice + 2.5}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsBookingOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleBookingSubmit}>Complete Booking</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <div className="text-center text-sm text-gray-500">
                  <p>Free cancellation up to 24 hours before the event</p>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-medium text-green-900 mb-2">🎟️ Exclusive Benefit</h4>
                  <p className="text-sm text-green-800">
                    Ticket holders get access to our 3D Virtual Tour plus 30% off future in-person visits!
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
