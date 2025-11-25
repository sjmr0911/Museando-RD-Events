"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, MapPin, Users, Clock, Search, Star } from "lucide-react"
import Link from "next/link"

// Mock events data
const allEvents = [
  {
    id: 1,
    name: "Ancient Civilizations Exhibition Opening",
    description: "Discover the mysteries of ancient civilizations through rare artifacts and interactive displays.",
    date: "2024-02-15",
    time: "18:00",
    location: "Main Gallery",
    museum: "Metropolitan Museum",
    capacity: 150,
    booked: 89,
    price: 25,
    rating: 4.8,
    category: "Exhibition",
    featured: true,
  },
  {
    id: 2,
    name: "Modern Art Workshop",
    description: "Hands-on workshop exploring contemporary art techniques with professional artists.",
    date: "2024-02-20",
    time: "14:00",
    location: "Art Studio",
    museum: "Modern Art Museum",
    capacity: 30,
    booked: 22,
    price: 35,
    rating: 4.9,
    category: "Workshop",
    featured: false,
  },
  {
    id: 3,
    name: "Dinosaur Discovery Tour",
    description: "Family-friendly guided tour through our paleontology collection.",
    date: "2024-02-18",
    time: "10:00",
    location: "Paleontology Wing",
    museum: "Natural History Museum",
    capacity: 50,
    booked: 31,
    price: 20,
    rating: 4.7,
    category: "Tour",
    featured: true,
  },
  {
    id: 4,
    name: "Renaissance Masters Lecture",
    description: "Expert lecture on Renaissance art and its influence on modern culture.",
    date: "2024-02-22",
    time: "19:00",
    location: "Auditorium",
    museum: "Metropolitan Museum",
    capacity: 200,
    booked: 156,
    price: 15,
    rating: 4.6,
    category: "Lecture",
    featured: false,
  },
  {
    id: 5,
    name: "Photography Exhibition: Urban Landscapes",
    description: "Contemporary photography showcasing urban environments from around the world.",
    date: "2024-02-25",
    time: "16:00",
    location: "Photography Gallery",
    museum: "Modern Art Museum",
    capacity: 80,
    booked: 45,
    price: 18,
    rating: 4.5,
    category: "Exhibition",
    featured: false,
  },
  {
    id: 6,
    name: "Mineral and Gem Showcase",
    description: "Explore rare minerals and precious gems from our geological collection.",
    date: "2024-02-28",
    time: "11:00",
    location: "Geology Hall",
    museum: "Natural History Museum",
    capacity: 60,
    booked: 38,
    price: 22,
    rating: 4.4,
    category: "Exhibition",
    featured: true,
  },
]

export default function EventsPage() {
  const [events, setEvents] = useState(allEvents)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedMuseum, setSelectedMuseum] = useState("all")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("date")

  // Filter and sort events
  const filteredEvents = events
    .filter((event) => {
      const matchesSearch =
        event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesMuseum = selectedMuseum === "all" || event.museum === selectedMuseum
      const matchesCategory = selectedCategory === "all" || event.category === selectedCategory
      return matchesSearch && matchesMuseum && matchesCategory
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "date":
          return new Date(a.date).getTime() - new Date(b.date).getTime()
        case "price":
          return a.price - b.price
        case "rating":
          return b.rating - a.rating
        case "popularity":
          return b.booked / b.capacity - a.booked / a.capacity
        default:
          return 0
      }
    })

  const featuredEvents = filteredEvents.filter((event) => event.featured)
  const regularEvents = filteredEvents.filter((event) => !event.featured)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Museum Events</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover fascinating events across our partner museums. From exhibitions to workshops, find your next
            cultural adventure.
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="md:col-span-2 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search events..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedMuseum} onValueChange={setSelectedMuseum}>
                <SelectTrigger>
                  <SelectValue placeholder="All Museums" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Museums</SelectItem>
                  <SelectItem value="Metropolitan Museum">Metropolitan Museum</SelectItem>
                  <SelectItem value="Modern Art Museum">Modern Art Museum</SelectItem>
                  <SelectItem value="Natural History Museum">Natural History Museum</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Exhibition">Exhibitions</SelectItem>
                  <SelectItem value="Workshop">Workshops</SelectItem>
                  <SelectItem value="Tour">Tours</SelectItem>
                  <SelectItem value="Lecture">Lectures</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date">Date</SelectItem>
                  <SelectItem value="price">Price</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                  <SelectItem value="popularity">Popularity</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Featured Events */}
        {featuredEvents.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Events</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredEvents.map((event) => (
                <Card
                  key={event.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow border-2 border-blue-200"
                >
                  <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 relative">
                    <img
                      src={`/placeholder.svg?height=200&width=300`}
                      alt={event.name}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-4 left-4 bg-blue-600">Featured</Badge>
                    <Badge className="absolute top-4 right-4 bg-green-500">${event.price}</Badge>
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">{event.category}</Badge>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{event.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                      <MapPin className="w-4 h-4" />
                      {event.museum}
                    </div>
                    <CardTitle className="line-clamp-2">{event.name}</CardTitle>
                    <CardDescription className="line-clamp-3">{event.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(event.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {event.time}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Users className="w-4 h-4" />
                        <span>
                          {event.booked}/{event.capacity} booked
                        </span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full"
                            style={{ width: `${(event.booked / event.capacity) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="flex gap-2 pt-2">
                        <Button className="flex-1" asChild>
                          <Link href={`/events/${event.id}`}>View Details</Link>
                        </Button>
                        <Button variant="outline" className="flex-1">
                          Book Now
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
            <h2 className="text-2xl font-bold text-gray-900">All Events ({filteredEvents.length})</h2>
            <div className="text-sm text-gray-500">
              Showing {filteredEvents.length} of {allEvents.length} events
            </div>
          </div>

          {filteredEvents.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Search className="w-12 h-12 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No events found</h3>
                <p className="text-gray-500 mb-4">Try adjusting your search criteria or filters to find more events.</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm("")
                    setSelectedMuseum("all")
                    setSelectedCategory("all")
                  }}
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularEvents.map((event) => (
                <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 relative">
                    <img
                      src={`/placeholder.svg?height=200&width=300`}
                      alt={event.name}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-4 right-4 bg-green-500">${event.price}</Badge>
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">{event.category}</Badge>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{event.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                      <MapPin className="w-4 h-4" />
                      {event.museum}
                    </div>
                    <CardTitle className="line-clamp-2">{event.name}</CardTitle>
                    <CardDescription className="line-clamp-3">{event.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(event.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {event.time}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Users className="w-4 h-4" />
                        <span>
                          {event.booked}/{event.capacity} booked
                        </span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full"
                            style={{ width: `${(event.booked / event.capacity) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="flex gap-2 pt-2">
                        <Button className="flex-1" asChild>
                          <Link href={`/events/${event.id}`}>View Details</Link>
                        </Button>
                        <Button variant="outline" className="flex-1">
                          Book Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
