"use client"

import { Suspense, useRef, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Environment, Text, Html, Sky } from "@react-three/drei"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play, Pause, RotateCcw, Maximize, Info, ArrowLeft, ArrowRight } from "lucide-react"
import type * as THREE from "three"

// Mock authentication check - in real app, this would check if user has a valid ticket
const hasValidTicket = true

function MuseumRoom({ position, title, description, onEnter }: any) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.1
    }
  })

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={onEnter}
        scale={hovered ? 1.1 : 1}
      >
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color={hovered ? "#4f46e5" : "#6366f1"} transparent opacity={0.8} />
      </mesh>
      <Text
        position={[0, 3, 0]}
        fontSize={0.5}
        color="white"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Inter_Bold.json"
      >
        {title}
      </Text>
      {hovered && (
        <Html position={[0, -3, 0]} center>
          <div className="bg-white p-4 rounded-lg shadow-lg max-w-xs">
            <h3 className="font-bold text-sm mb-2">{title}</h3>
            <p className="text-xs text-gray-600">{description}</p>
            <Button size="sm" className="mt-2 w-full">
              Enter Room
            </Button>
          </div>
        </Html>
      )}
    </group>
  )
}

function VirtualTourScene() {
  const [currentRoom, setCurrentRoom] = useState("lobby")
  const [isPlaying, setIsPlaying] = useState(true)

  const rooms = [
    {
      id: "lobby",
      title: "Museum Lobby",
      description: "Welcome to our grand entrance hall featuring contemporary installations",
      position: [0, 0, 0],
    },
    {
      id: "ancient",
      title: "Ancient Civilizations",
      description: "Explore artifacts from ancient Egypt, Greece, and Rome",
      position: [-5, 0, -3],
    },
    {
      id: "modern",
      title: "Modern Art Gallery",
      description: "Contemporary works from renowned artists worldwide",
      position: [5, 0, -3],
    },
    {
      id: "natural",
      title: "Natural History",
      description: "Dinosaur fossils and geological specimens",
      position: [0, 0, -6],
    },
  ]

  return (
    <>
      <Sky sunPosition={[100, 20, 100]} />
      <Environment preset="sunset" />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />

      {rooms.map((room) => (
        <MuseumRoom
          key={room.id}
          position={room.position}
          title={room.title}
          description={room.description}
          onEnter={() => setCurrentRoom(room.id)}
        />
      ))}

      <Text
        position={[0, 8, 0]}
        fontSize={1}
        color="white"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Inter_Bold.json"
      >
        Virtual Museum Tour
      </Text>

      <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} maxDistance={20} minDistance={5} />
    </>
  )
}

export default function VirtualTourPage() {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showInfo, setShowInfo] = useState(true)

  if (!hasValidTicket) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 to-blue-900 flex items-center justify-center">
        <Card className="max-w-md mx-4">
          <CardHeader>
            <CardTitle className="text-center">Access Restricted</CardTitle>
            <CardDescription className="text-center">
              Virtual tour access is exclusive to ticket holders
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <Badge className="bg-red-500 mb-4">Premium Feature</Badge>
              <p className="text-sm text-gray-600 mb-4">
                Purchase a ticket to any museum event to unlock our immersive 3D virtual tour experience.
              </p>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                <p className="text-sm text-green-800 font-medium">
                  🎟️ Special Offer: Get 30% off your next in-person visit when you book through our virtual tour!
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button className="flex-1" asChild>
                <a href="/events">Browse Events</a>
              </Button>
              <Button variant="outline" className="flex-1" asChild>
                <a href="/">Back Home</a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black relative">
      {/* Tour Controls */}
      {showInfo && (
        <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur rounded-lg p-4 max-w-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold">Virtual Tour Controls</h3>
            <Button size="sm" variant="ghost" onClick={() => setShowInfo(false)}>
              ×
            </Button>
          </div>
          <p className="text-sm text-gray-600 mb-3">
            Click and drag to look around. Scroll to zoom. Click on rooms to explore.
          </p>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              <RotateCcw className="w-4 h-4 mr-1" />
              Reset
            </Button>
            <Button size="sm" variant="outline">
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <Button size="sm" variant="outline">
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Tour Info Panel */}
      <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur rounded-lg p-4 max-w-xs">
        <div className="flex items-center gap-2 mb-2">
          <Badge className="bg-green-500">Premium Access</Badge>
          <Badge variant="outline">30% Discount Available</Badge>
        </div>
        <h3 className="font-bold mb-1">Museum Virtual Experience</h3>
        <p className="text-sm text-gray-600 mb-3">
          Explore our galleries in immersive 3D. Book an in-person visit for 30% off!
        </p>
        <Button size="sm" className="w-full">
          Book In-Person Visit
        </Button>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 bg-white/90 backdrop-blur rounded-full px-6 py-3">
        <div className="flex items-center gap-4">
          <Button size="sm" variant="ghost">
            <Play className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="ghost">
            <Pause className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setShowInfo(true)}>
            <Info className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="ghost">
            <Maximize className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* 3D Canvas */}
      <Canvas camera={{ position: [0, 5, 10], fov: 60 }} style={{ width: "100%", height: "100vh" }}>
        <Suspense fallback={null}>
          <VirtualTourScene />
        </Suspense>
      </Canvas>

      {/* Loading Overlay */}
      <div className="absolute inset-0 bg-black flex items-center justify-center pointer-events-none">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p>Loading Virtual Tour...</p>
        </div>
      </div>
    </div>
  )
}
