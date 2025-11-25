"use client"

import { Suspense, useRef, useState, useEffect } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import type { RootState } from "@react-three/fiber"
import { OrbitControls, Environment, Text, Html, Sky, PointerLockControls, KeyboardControls, useKeyboardControls, Image as DreiImage } from "@react-three/drei"
import * as THREE from "three"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Play, Pause, RotateCcw, Maximize, Info, ArrowLeft, ArrowRight, Lock, Eye } from "lucide-react"
import Link from "next/link"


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
              Entrar a la Sala
            </Button>
          </div>
        </Html>
      )}
    </group>
  )
}

// Marco de obra que ahora usa una textura 3D para respetar la profundidad
function ArtFrame({ position, rotation = [0, 0, 0], imageUrl, info }: { position: [number, number, number]; rotation?: [number, number, number]; imageUrl: string; info: string }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Marco (ligeramente más grande detrás de la imagen) */}
      <mesh position={[0, 0, -0.01]}>
        <planeGeometry args={[3.7, 2.7]} />
        <meshStandardMaterial color="#111827" />
      </mesh>
      {/* Imagen como plano 3D con textura para que no se superponga sobre otros objetos */}
      <DreiImage url={imageUrl} position={[0, 0, 0]} scale={[3.4, 2.4, 1]} toneMapped={false} />
    </group>
  )
}

// Sala única simple con piso y tres paredes
function SingleHall() {
  return (
    <group>
      {/* Piso */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 20]} />
        <meshStandardMaterial color="#e5e7eb" />
      </mesh>
      {/* Pared trasera */}
      <mesh position={[0, 5, -10]} receiveShadow>
        <planeGeometry args={[30, 10]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
      {/* Pared izquierda */}
      <mesh position={[-15, 5, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#f1f5f9" />
      </mesh>
      {/* Pared derecha */}
      <mesh position={[15, 5, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#f1f5f9" />
      </mesh>
      {/* Pared frontal (cerrar sala) */}
      <mesh position={[0, 5, 10]} rotation={[0, Math.PI, 0]} receiveShadow>
        <planeGeometry args={[30, 10]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
    </group>
  )
}

// Pedestal reutilizable
function Pedestal({ position = [0, 0, 0] as [number, number, number], height = 1, radius = 0.6, color = "#d1d5db" }) {
  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]} castShadow>
        <cylinderGeometry args={[radius, radius, height, 24]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  )
}

// Conjunto de esculturas 3D al centro de la sala
function CenterExhibits() {
  return (
    <group>
      {/* Escultura 1: TorusKnot */}
      <group position={[-5, 0, 0]}>
        <Pedestal position={[0, 0, 0]} />
        <mesh position={[0, 1.7, 0]} castShadow>
          <torusKnotGeometry args={[0.55, 0.18, 128, 16]} />
          <meshStandardMaterial color="#8b5cf6" metalness={0.6} roughness={0.3} />
        </mesh>
        <spotLight position={[0, 6, 1]} angle={0.6} penumbra={0.4} intensity={1.1} castShadow />
      </group>

      {/* Escultura 2: Icosaedro */}
      <group position={[0, 0, -1.5]}>
        <Pedestal position={[0, 0, 0]} />
        <mesh position={[0, 1.8, 0]} castShadow>
          <icosahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial color="#0ea5e9" metalness={0.4} roughness={0.35} />
        </mesh>
        <spotLight position={[0, 6, -0.5]} angle={0.6} penumbra={0.4} intensity={1.0} castShadow />
      </group>

      {/* Escultura 3: Esfera sobre peana */}
      <group position={[5, 0, 0.5]}>
        <Pedestal position={[0, 0, 0]} />
        <mesh position={[0, 1.9, 0]} castShadow>
          <sphereGeometry args={[0.75, 48, 48]} />
          <meshStandardMaterial color="#10b981" metalness={0.2} roughness={0.4} />
        </mesh>
        <spotLight position={[0.2, 6, 0.5]} angle={0.6} penumbra={0.4} intensity={1.0} castShadow />
      </group>

      {/* Vitrina de vidrio con pieza pequeña */}
      <group position={[0, 0, 3.5]}> 
        <Pedestal position={[0, 0, 0]} />
        <mesh position={[0, 1.7, 0]}>
          <boxGeometry args={[1.2, 1.2, 1.2]} />
          <meshPhysicalMaterial color="#ffffff" transparent opacity={0.12} roughness={0} metalness={0} transmission={0.85 as any} thickness={0.2} />
        </mesh>
        <mesh position={[0, 1.7, 0]} castShadow>
          <dodecahedronGeometry args={[0.35, 0]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.5} roughness={0.25} />
        </mesh>
        <spotLight position={[0, 6.2, 3.5]} angle={0.5} penumbra={0.4} intensity={1.2} castShadow />
      </group>
    </group>
  )
}

function VirtualTourScene() {
  // Solo obras de Iván Tovar
  const artworks = [
    { artist: "Iván Tovar", title: "La silla adulta", year: 1969, url: "https://uploads8.wikiart.org/images/ivan-tovar/la-silla-adulta-1969.jpg" },
    { artist: "Iván Tovar", title: "Le serpent enrageur", year: 1969, url: "https://uploads8.wikiart.org/images/ivan-tovar/le-serpent-enrageur-1969.jpg" },
    { artist: "Iván Tovar", title: "La plume aveugle", year: 1969, url: "https://uploads8.wikiart.org/images/ivan-tovar/la-plume-aveugle-1969.jpg" },
    { artist: "Iván Tovar", title: "Le cri", year: 1974, url: "https://uploads8.wikiart.org/images/ivan-tovar/le-cri-1974.jpg" },
    { artist: "Iván Tovar", title: "Autorretrato", year: 1966, url: "https://uploads8.wikiart.org/images/ivan-tovar/autorretrato-1966.jpg" },
  ]
  const [locked, setLocked] = useState(false)
  const plcRef = useRef<any>(null)

  return (
    <> 
      <Sky sunPosition={[100, 20, 100]} />
      <Environment preset="sunset" />
      {/* Brighter overall lighting */}
      <ambientLight intensity={1.0} />
      <hemisphereLight intensity={0.5} groundColor={new THREE.Color('#ffffff')} color={new THREE.Color('#ffd6a8')} />
      <directionalLight position={[5, 10, 5]} intensity={1.2} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />

      <SingleHall />

      {/* Tres obras en la pared trasera */}
      <group position={[0, 3.2, -9.8]}>
        <ArtFrame position={[-7.5, 0, 0]} imageUrl={artworks[0].url} info={`${artworks[0].artist} — ${artworks[0].title} (${artworks[0].year})`} />
        <ArtFrame position={[0, 0, 0]} imageUrl={artworks[1].url} info={`${artworks[1].artist} — ${artworks[1].title} (${artworks[1].year})`} />
        <ArtFrame position={[7.5, 0, 0]} imageUrl={artworks[2].url} info={`${artworks[2].artist} — ${artworks[2].title} (${artworks[2].year})`} />
      </group>
      {/* Una obra en cada lateral */}
      <ArtFrame position={[-14.8, 3.2, -2]} rotation={[0, Math.PI / 2, 0]} imageUrl={artworks[3].url} info={`${artworks[3].artist} — ${artworks[3].title} (${artworks[3].year})`} />
      <ArtFrame position={[14.8, 3.2, -2]} rotation={[0, -Math.PI / 2, 0]} imageUrl={artworks[4].url} info={`${artworks[4].artist} — ${artworks[4].title} (${artworks[4].year})`} />
      {/* Nueva obra en la pared frontal */}
      <ArtFrame
        position={[0, 3.2, 9.8]}
        rotation={[0, Math.PI, 0]}
        imageUrl={"https://i0.wp.com/nuevodiario-assets.s3.us-east-2.amazonaws.com/wp-content/uploads/2020/04/Tovar.jpg"}
        info={"Iván Tovar — Pared frontal"}
      />
      {/* Esculturas centrales 3D */}
      <CenterExhibits />

      {/* Título en la pared del fondo */}
      <Text position={[0, 7, -9.95]} fontSize={0.9} color="#000000" anchorX="center" anchorY="middle">
        Sala de Exposición — Iván Tovar
      </Text>

      {/* Overlay button to start pointer-lock movement */}
      {!locked && (
        <Html center>
          <div className="pointer-events-auto">
            <button
              onClick={() => plcRef.current?.lock?.()}
              className="px-4 py-2 rounded bg-blue-600 text-white shadow"
              aria-label="Explorar en 3D"
            >
              Explorar en 3D
            </button>
          </div>
        </Html>
      )}

      {/* Controles: orbitar cuando no hay pointer-lock, FPS cuando sí */}
      <OrbitControls enabled={!locked} makeDefault={!locked} enablePan enableZoom enableRotate maxDistance={25} minDistance={2} />
      <PointerLockControls ref={plcRef} onLock={() => setLocked(true)} onUnlock={() => setLocked(false)} makeDefault={locked} />

      <Player />
    </>
  )
}

// Player: movimiento en primera persona con WASD + Shift, con límites de sala
function Player() {
  const [, get] = useKeyboardControls() as any
  const up = new THREE.Vector3(0, 1, 0)
  const dir = new THREE.Vector3()
  const right = new THREE.Vector3()

  useFrame((state, delta) => {
    const camera = state.camera
    const { forward, backward, left, right: rightKey, sprint } = get()

    const speed = (sprint ? 5 : 2.5) * delta

    // Dirección hacia adelante según la cámara
    camera.getWorldDirection(dir)
    dir.y = 0
    if (dir.lengthSq() > 0) dir.normalize()

    // Vector derecha perpendicular al frente
    right.copy(dir).cross(up).normalize()

    const move = new THREE.Vector3()
    if (forward) move.add(dir)
    if (backward) move.addScaledVector(dir, -1)
    if (left) move.addScaledVector(right, -1)
    if (rightKey) move.add(right)

    if (move.lengthSq() > 0) {
      move.normalize().multiplyScalar(speed)
      camera.position.add(move)
    }

    // Mantener altura de ojos y limitar dentro de la sala
    camera.position.y = 1.6
    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -14.5, 14.5)
    camera.position.z = THREE.MathUtils.clamp(camera.position.z, -9.5, 9.5)
  })

  return null
}

// Activar sombras en el Canvas
export default function VirtualTourPage() {
  const [user, setUser] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showCodeEntry, setShowCodeEntry] = useState(false)
  const [tourCode, setTourCode] = useState("")
  const [codeError, setCodeError] = useState("")
  const [tourStarted, setTourStarted] = useState(false)
  const [showInfo, setShowInfo] = useState(true)
  const [demoMode, setDemoMode] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Handlers faltantes
  const handleEnterTour = () => {
    setShowCodeEntry(true)
    setDemoMode(false)
  }

  const handleDemoMode = () => {
    setDemoMode(true)
    setTourStarted(true)
    setShowCodeEntry(false)
    setCodeError("")
  }

  const handleCodeSubmit = () => {
    const valid = ["TOUR2025", "MUSEO3D", "VIRTUAL001", "CULTURA2025"]
    const code = tourCode.trim().toUpperCase()
    if (valid.includes(code)) {
      setTourStarted(true)
      setShowCodeEntry(false)
      setDemoMode(false)
      setCodeError("")
    } else {
      setCodeError("Código inválido. Inténtalo nuevamente.")
    }
  }

  const toggleFullscreen = () => {
    const el = containerRef.current as any
    if (!el) return
    const doc: any = document as any

    const isFs = !!(document.fullscreenElement || doc.webkitFullscreenElement)
    if (!isFs) {
      const req = el.requestFullscreen || el.webkitRequestFullscreen
      if (req) req.call(el)
      setIsFullscreen(true)
    } else {
      const exit = document.exitFullscreen || doc.webkitExitFullscreen
      if (exit) exit.call(document)
      setIsFullscreen(false)
    }
  }

  useEffect(() => {
    setMounted(true)
    // Check if user is logged in (solo en cliente)
    const userData = localStorage.getItem("museumUser")
    if (!userData) {
      setIsLoading(false)
      return
    }

    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)
    setIsLoading(false)
  }, [])

  // Evitar SSR/CSR mismatch: render estable antes de montar
  if (!mounted) {
    return <div className="min-h-screen bg-black" />
  }

  // Si no hay usuario tras montar, mostrar pantalla de acceso
  if (!user && !isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 to-blue-900 flex items-center justify-center">
        <Card className="max-w-md mx-4">
          <CardHeader>
            <CardTitle className="text-center">Acceso Requerido</CardTitle>
            <CardDescription className="text-center">Debes iniciar sesión para acceder al tour virtual</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <Lock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-sm text-gray-600 mb-4">
                El tour virtual está disponible para usuarios registrados. Inicia sesión para continuar.
              </p>
            </div>
            <div className="flex gap-2">
              <Button className="flex-1" asChild>
                <a href="/iniciar-sesion">Iniciar Sesión</a>
              </Button>
              <Button variant="outline" className="flex-1" asChild>
                <a href="/">Volver al Inicio</a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Loading tras montar
  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p>Cargando Tour Virtual...</p>
        </div>
      </div>
    )
  }

  // Show code entry screen
  if (showCodeEntry && !tourStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
        <Card className="max-w-md mx-4">
          <CardHeader>
            <CardTitle className="text-center">Ingresa tu Código de Tour</CardTitle>
            <CardDescription className="text-center">
              Introduce el código que recibiste al comprar tu tour virtual o prueba el modo demo
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <Eye className="w-16 h-16 text-blue-500 mx-auto mb-4" />
              <p className="text-sm text-gray-600 mb-4">
                Hola {user.firstName}, para acceder al tour virtual completo necesitas ingresar tu código de compra.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tourCode">Código del Tour</Label>
              <Input
                id="tourCode"
                type="text"
                placeholder="Ej: TOUR2025"
                value={tourCode}
                onChange={(e) => {
                  setTourCode(e.target.value)
                  setCodeError("")
                }}
                className="text-center text-lg font-mono"
              />
              {codeError && <p className="text-red-500 text-sm text-center">{codeError}</p>}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">💡 Códigos de Demostración</h4>
              <div className="text-sm text-blue-800 space-y-1">
                <div>
                  <strong>TOUR2025</strong> - Tour completo
                </div>
                <div>
                  <strong>MUSEO3D</strong> - Experiencia 3D
                </div>
                <div>
                  <strong>VIRTUAL001</strong> - Tour básico
                </div>
                <div>
                  <strong>CULTURA2025</strong> - Tour cultural
                </div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-medium text-green-900 mb-2">🎮 Modo Demo Disponible</h4>
              <p className="text-sm text-green-800 mb-3">
                Prueba una versión limitada del tour virtual sin necesidad de código.
              </p>
              <Button variant="outline" className="w-full" onClick={handleDemoMode}>
                Entrar en Modo Demo
              </Button>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => setShowCodeEntry(false)}>
                Cancelar
              </Button>
              <Button className="flex-1" onClick={handleCodeSubmit} disabled={!tourCode.trim()}>
                Iniciar Tour Completo
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Show welcome screen before tour starts
  if (!showCodeEntry && !tourStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 to-blue-900 flex items-center justify-center">
        <Card className="max-w-lg mx-4">
          <CardHeader>
            <CardTitle className="text-center">Bienvenido al Tour Virtual 3D</CardTitle>
            <CardDescription className="text-center">
              Explora los museos de Santo Domingo desde la comodidad de tu hogar
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Hola, {user.firstName}!</h3>
              <p className="text-gray-600 mb-4">
                Estás a punto de comenzar una experiencia inmersiva por los museos más importantes de la Ciudad Colonial
                de Santo Domingo.
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-medium text-green-900 mb-2">🎟️ Incluye en tu Tour:</h4>
              <ul className="text-sm text-green-800 space-y-1">
                <li>• Recorrido 3D por 4 salas principales</li>
                <li>• Información histórica detallada</li>
                <li>• Experiencia interactiva completa</li>
                <li>• Acceso ilimitado durante 30 días</li>
              </ul>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">🎮 Controles del Tour:</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Arrastra para mirar alrededor</li>
                <li>• Scroll para hacer zoom</li>
                <li>• Click en las salas para explorar</li>
                <li>• Usa los controles de navegación</li>
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button className="w-full" onClick={handleEnterTour}>
                Tour Completo
              </Button>
              <Button variant="outline" className="w-full" onClick={handleDemoMode}>
                Modo Demo
              </Button>
            </div>

            <div className="text-center">
              <Button
                className="w-full bg-black text-white hover:bg-gray-900" asChild>
                <Link href="/mas-tour-virtual">Explorar tours virtuales 360°</Link>
              </Button>
            </div>

            <div className="text-center">
              <Button variant="ghost" asChild>
                <a href="/" className="text-sm">
                  Volver al Inicio
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Show the actual 3D tour
  return (
    <div ref={containerRef} className="min-h-screen bg-black relative">
      {/* Tour Controls */}
      {showInfo && (
        <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur rounded-lg p-4 max-w-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold">Controles del Tour Virtual</h3>
            <Button size="sm" variant="ghost" onClick={() => setShowInfo(false)}>
              ×
            </Button>
          </div>
          <p className="text-sm text-gray-600 mb-3">
            Haz clic y arrastra para mirar alrededor. Desplázate para hacer zoom. Haz clic en las salas para explorar.
          </p>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              <RotateCcw className="w-4 h-4 mr-1" />
              Reiniciar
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

      {/* User Info Panel */}
      <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur rounded-lg p-4 max-w-xs">
        <div className="flex items-center gap-2 mb-2">
          <Badge className={demoMode ? "bg-orange-500" : "bg-green-500"}>
            {demoMode ? "Modo Demo" : "Tour Completo"}
          </Badge>
          <Badge variant="outline">Usuario: {user.firstName}</Badge>
        </div>
        <h3 className="font-bold mb-1">Tour Virtual de Museos</h3>
        <p className="text-sm text-gray-600 mb-3">
          {demoMode
            ? "Explorando en modo demo - funcionalidad limitada"
            : "Explora la historia y cultura dominicana en un recorrido inmersivo 3D."}
        </p>
        <Button size="sm" className="w-full" onClick={() => setTourStarted(false)}>
          Salir del Tour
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
          <Button size="sm" variant="ghost" onClick={toggleFullscreen} aria-label="Pantalla completa">
            <Maximize className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Demo Mode Watermark */}
      {demoMode && (
        <div className="absolute bottom-4 right-4 z-10 bg-orange-500/90 backdrop-blur rounded-lg px-3 py-2">
          <p className="text-white text-sm font-medium">MODO DEMO</p>
        </div>
      )}

      {/* Instrucciones */}
      <div className="absolute left-1/2 -translate-x-1/2 top-4 z-10 pointer-events-none">
        <div className="bg-black/60 text-white text-xs px-3 py-2 rounded-full">
          Click en el lienzo para mirar con el mouse • WASD para moverte • Shift para correr • Esc para liberar
        </div>
      </div>

      {/* 3D Canvas con controles de teclado */}
      <Canvas shadows camera={{ position: [0, 1.6, 8], fov: 60 }} style={{ width: "100%", height: "100vh" }}>
        <KeyboardControls
          map={[
            { name: "forward", keys: ["KeyW", "ArrowUp"] },
            { name: "backward", keys: ["KeyS", "ArrowDown"] },
            { name: "left", keys: ["KeyA", "ArrowLeft"] },
            { name: "right", keys: ["KeyD", "ArrowRight"] },
            { name: "sprint", keys: ["ShiftLeft", "ShiftRight"] },
          ]}
        >
          <Suspense fallback={null}>
            <VirtualTourScene />
          </Suspense>
        </KeyboardControls>
      </Canvas>
    </div>
  )
}
