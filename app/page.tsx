"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, BookOpen } from "lucide-react"

interface BubbleData {
  id: string
  title: string
  size: "small" | "medium" | "large"
  x: number
  y: number
  content: {
    definition: string
    formula?: string
    example?: string
    properties?: string[]
  }
}

interface Exercise {
  id: string
  title: string
  problem: string
  steps: string[]
  solution: string
  concepts: string[]
}

const bubbleData: BubbleData[] = [
  {
    id: "vectores-geometricos",
    title: "Vectores Geométricos",
    size: "large",
    x: 20,
    y: 15,
    content: {
      definition:
        "Un vector geométrico es un segmento de recta orientado que tiene magnitud, dirección y sentido. Se representa mediante una flecha que va desde un punto inicial hasta un punto final.",
      example: "El desplazamiento de un objeto desde el punto A hasta el punto B.",
      properties: ["Tiene magnitud (longitud)", "Tiene dirección", "Tiene sentido", "Se representa con una flecha"],
    },
  },
  {
    id: "magnitudes",
    title: "Magnitudes Escalares y Vectoriales",
    size: "medium",
    x: 70,
    y: 25,
    content: {
      definition:
        "Las magnitudes escalares solo tienen valor numérico (masa, temperatura). Las magnitudes vectoriales tienen magnitud, dirección y sentido (velocidad, fuerza).",
      example: "Escalar: 5 kg de masa. Vectorial: 10 m/s hacia el norte.",
    },
  },
  {
    id: "vectores-r2",
    title: "Vectores en R²",
    size: "large",
    x: 15,
    y: 60,
    content: {
      definition:
        "Los vectores en el plano cartesiano R² se expresan como pares ordenados (x, y) o en forma de componentes.",
      formula: "$$\\vec{v} = (v_x, v_y) = v_x\\hat{i} + v_y\\hat{j}$$",
      example: "El vector (3, 4) representa 3 unidades en x y 4 unidades en y.",
    },
  },
  {
    id: "operaciones",
    title: "Operaciones y Propiedades",
    size: "medium",
    x: 85,
    y: 70,
    content: {
      definition: "Las operaciones básicas con vectores incluyen suma, resta y multiplicación por escalar.",
      formula: "$$\\vec{u} + \\vec{v} = (u_x + v_x, u_y + v_y)$$",
      properties: ["Conmutativa: u + v = v + u", "Asociativa: (u + v) + w = u + (v + w)", "Elemento neutro: v + 0 = v"],
    },
  },
  {
    id: "equivalencia",
    title: "Equivalencia de Vectores",
    size: "small",
    x: 45,
    y: 40,
    content: {
      definition:
        "Dos vectores son equivalentes si tienen la misma magnitud, dirección y sentido, independientemente de su posición en el plano.",
      example: "Los vectores (2, 3) ubicados en diferentes puntos del plano son equivalentes.",
    },
  },
  {
    id: "paralelismo",
    title: "Paralelismo",
    size: "small",
    x: 60,
    y: 80,
    content: {
      definition: "Dos vectores son paralelos si uno es múltiplo escalar del otro.",
      formula: "$$\\vec{u} \\parallel \\vec{v} \\iff \\vec{u} = k\\vec{v}$$",
      example: "Los vectores (2, 4) y (1, 2) son paralelos porque (2, 4) = 2(1, 2).",
    },
  },
  {
    id: "norma",
    title: "Norma de un Vector",
    size: "medium",
    x: 30,
    y: 85,
    content: {
      definition: "La norma o módulo de un vector es su longitud o magnitud.",
      formula: "$$||\\vec{v}|| = \\sqrt{v_x^2 + v_y^2}$$",
      example: "Para el vector (3, 4): ||v|| = √(3² + 4²) = √25 = 5",
    },
  },
  {
    id: "versores",
    title: "Versores",
    size: "small",
    x: 75,
    y: 50,
    content: {
      definition: "Un versor es un vector unitario (norma = 1) que indica únicamente dirección y sentido.",
      formula: "$$\\hat{v} = \\frac{\\vec{v}}{||\\vec{v}||}$$",
      example: "Los versores canónicos son î = (1, 0) y ĵ = (0, 1).",
    },
  },
  {
    id: "normalizacion",
    title: "Normalización",
    size: "small",
    x: 90,
    y: 35,
    content: {
      definition: "Normalizar un vector es convertirlo en un versor dividiendo cada componente por su norma.",
      formula: "$$\\hat{v} = \\frac{\\vec{v}}{||\\vec{v}||} = \\frac{(v_x, v_y)}{\\sqrt{v_x^2 + v_y^2}}$$",
    },
  },
  {
    id: "r3",
    title: "Espacio Tridimensional (R³)",
    size: "large",
    x: 10,
    y: 30,
    content: {
      definition: "Los vectores en el espacio tridimensional se expresan con tres componentes (x, y, z).",
      formula: "$$\\vec{v} = (v_x, v_y, v_z) = v_x\\hat{i} + v_y\\hat{j} + v_z\\hat{k}$$",
      example: "El vector (2, -1, 3) tiene componentes x=2, y=-1, z=3.",
    },
  },
  {
    id: "norma-r3",
    title: "Norma en R³",
    size: "medium",
    x: 55,
    y: 15,
    content: {
      definition: "La norma de un vector en R³ se calcula usando el teorema de Pitágoras en tres dimensiones.",
      formula: "$$||\\vec{v}|| = \\sqrt{v_x^2 + v_y^2 + v_z^2}$$",
      example: "Para (2, -1, 3): ||v|| = √(4 + 1 + 9) = √14",
    },
  },
  {
    id: "producto-escalar",
    title: "Producto Escalar",
    size: "large",
    x: 25,
    y: 45,
    content: {
      definition: 'El producto escalar de dos vectores es un número real que mide cuánto se "parecen" en dirección.',
      formula: "$$\\vec{u} \\cdot \\vec{v} = u_x v_x + u_y v_y + u_z v_z = ||\\vec{u}|| ||\\vec{v}|| \\cos\\theta$$",
      properties: ["Conmutativo", "Distributivo", "Si u·v = 0, los vectores son perpendiculares"],
    },
  },
  {
    id: "angulo",
    title: "Ángulo entre Vectores",
    size: "medium",
    x: 80,
    y: 60,
    content: {
      definition: "El ángulo entre dos vectores se calcula usando el producto escalar.",
      formula: "$$\\cos\\theta = \\frac{\\vec{u} \\cdot \\vec{v}}{||\\vec{u}|| ||\\vec{v}||}$$",
      example: "Si u·v > 0, el ángulo es agudo. Si u·v < 0, es obtuso.",
    },
  },
  {
    id: "proyeccion",
    title: "Proyección de un Vector",
    size: "medium",
    x: 40,
    y: 70,
    content: {
      definition: "La proyección de un vector u sobre v es la componente de u en la dirección de v.",
      formula: "$$\\text{proy}_{\\vec{v}}\\vec{u} = \\frac{\\vec{u} \\cdot \\vec{v}}{||\\vec{v}||^2}\\vec{v}$$",
      example: "Útil para descomponer fuerzas en componentes.",
    },
  },
  {
    id: "cauchy-schwartz",
    title: "Desigualdad de Cauchy-Schwartz",
    size: "small",
    x: 65,
    y: 90,
    content: {
      definition: "Esta desigualdad establece una relación fundamental entre el producto escalar y las normas.",
      formula: "$$|\\vec{u} \\cdot \\vec{v}| \\leq ||\\vec{u}|| ||\\vec{v}||$$",
      example: "La igualdad se da cuando los vectores son paralelos.",
    },
  },
  {
    id: "producto-vectorial",
    title: "Producto Vectorial",
    size: "large",
    x: 50,
    y: 55,
    content: {
      definition: "El producto vectorial de dos vectores en R³ es otro vector perpendicular a ambos.",
      formula: "$$\\vec{u} \\times \\vec{v} = (u_y v_z - u_z v_y, u_z v_x - u_x v_z, u_x v_y - u_y v_x)$$",
      properties: ["Anticonmutativo: u×v = -v×u", "No asociativo", "Distributivo"],
    },
  },
  {
    id: "area-paralelogramo",
    title: "Área de un Paralelogramo",
    size: "medium",
    x: 35,
    y: 20,
    content: {
      definition: "El área de un paralelogramo formado por dos vectores es la magnitud de su producto vectorial.",
      formula: "$$\\text{Área} = ||\\vec{u} \\times \\vec{v}||$$",
      example: "Si u = (2, 0, 0) y v = (0, 3, 0), entonces Área = 6.",
    },
  },
  {
    id: "producto-mixto",
    title: "Producto Mixto",
    size: "medium",
    x: 85,
    y: 45,
    content: {
      definition:
        "El producto mixto de tres vectores es el producto escalar de uno con el producto vectorial de los otros dos.",
      formula: "$$[\\vec{u}, \\vec{v}, \\vec{w}] = \\vec{u} \\cdot (\\vec{v} \\times \\vec{w})$$",
      example: "Representa el volumen del paralelepípedo formado por los tres vectores.",
    },
  },
  {
    id: "coplanaridad",
    title: "Coplanaridad",
    size: "small",
    x: 15,
    y: 75,
    content: {
      definition: "Tres vectores son coplanares si están contenidos en el mismo plano.",
      formula:
        "Son coplanares si y solo si su producto mixto es cero: $$\\vec{u} \\cdot (\\vec{v} \\times \\vec{w}) = 0$$",
      example: "Los vectores (1,0,0), (0,1,0) y (1,1,0) son coplanares.",
    },
  },
]

const generateIntegratedExercise = (): Exercise => {
  const exercises: Exercise[] = [
    {
      id: "ex1",
      title: "Análisis Vectorial Completo en R³",
      problem: "Dados los vectores u⃗ = (2, -1, 3), v⃗ = (1, 4, -2) y w⃗ = (3, 0, 1), realizar un análisis completo:",
      steps: [
        "a) Calcular la norma de cada vector",
        "b) Encontrar el ángulo entre u⃗ y v⃗",
        "c) Calcular la proyección de u⃗ sobre v⃗",
        "d) Determinar u⃗ × v⃗ (producto vectorial)",
        "e) Calcular el volumen del paralelepípedo formado por u⃗, v⃗ y w⃗",
        "f) Verificar si los vectores son coplanares",
      ],
      solution:
        "||u⃗|| = √14, ||v⃗|| = √21, ||w⃗|| = √10; cos θ = -4/√294; proy = (-4/21)v⃗; u⃗×v⃗ = (-10, 7, 9); V = |u⃗·(v⃗×w⃗)| = 25; No son coplanares",
      concepts: [
        "Norma",
        "Ángulo entre vectores",
        "Proyección",
        "Producto vectorial",
        "Producto mixto",
        "Coplanaridad",
      ],
    },
    {
      id: "ex2",
      title: "Problema de Fuerzas y Geometría",
      problem: "Tres fuerzas F₁⃗ = (5, 0, 3), F₂⃗ = (-2, 4, 1) y F₃⃗ = (1, -3, 2) actúan sobre un objeto:",
      steps: [
        "a) Calcular la fuerza resultante R⃗ = F₁⃗ + F₂⃗ + F₃⃗",
        "b) Encontrar la magnitud de la fuerza resultante",
        "c) Determinar el versor en la dirección de R⃗",
        "d) Calcular el área del paralelogramo formado por F₁⃗ y F₂⃗",
        "e) Verificar si F₁⃗ y F₃⃗ son perpendiculares",
        "f) Encontrar el ángulo entre F₂⃗ y F₃⃗",
      ],
      solution:
        "R⃗ = (4, 1, 6); ||R⃗|| = √53; R̂ = (4/√53, 1/√53, 6/√53); Área = √185; F₁⃗·F₃⃗ = 11 ≠ 0 (no perpendiculares); cos θ = 5/√126",
      concepts: [
        "Suma de vectores",
        "Norma",
        "Versores",
        "Producto vectorial",
        "Producto escalar",
        "Perpendicularidad",
      ],
    },
    {
      id: "ex3",
      title: "Análisis Geométrico en el Plano",
      problem: "En R², dados los vectores a⃗ = (3, 4) y b⃗ = (-1, 2):",
      steps: [
        "a) Verificar si son linealmente independientes",
        "b) Calcular 2a⃗ - 3b⃗",
        "c) Encontrar un vector c⃗ perpendicular a a⃗",
        "d) Normalizar el vector b⃗",
        "e) Calcular la proyección de a⃗ sobre b⃗",
        "f) Determinar el área del paralelogramo formado por a⃗ y b⃗",
      ],
      solution: "Son LI (det ≠ 0); 2a⃗-3b⃗ = (9, -2); c⃗ = (-4, 3) o (4, -3); b̂ = (-1/√5, 2/√5); proy = (1/5)b⃗; Área = 10",
      concepts: [
        "Independencia lineal",
        "Operaciones vectoriales",
        "Perpendicularidad",
        "Normalización",
        "Proyección",
        "Área",
      ],
    },
  ]

  return exercises[Math.floor(Math.random() * exercises.length)]
}

export default function VectoresGeometricos() {
  const [selectedBubble, setSelectedBubble] = useState<BubbleData | null>(null)
  const [currentExercise, setCurrentExercise] = useState<Exercise | null>(null)
  const [bubblePositions, setBubblePositions] = useState<{
    [key: string]: { x: number; y: number; vx: number; vy: number }
  }>({})

  useEffect(() => {
    const initialPositions: { [key: string]: { x: number; y: number; vx: number; vy: number } } = {}

    bubbleData.forEach((bubble) => {
      initialPositions[bubble.id] = {
        x: bubble.x,
        y: bubble.y,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      }
    })

    setBubblePositions(initialPositions)
  }, [])

  useEffect(() => {
    const animationInterval = setInterval(() => {
      setBubblePositions((prev) => {
        const newPositions = { ...prev }

        Object.keys(newPositions).forEach((id) => {
          const pos = newPositions[id]

          pos.x += pos.vx
          pos.y += pos.vy

          if (pos.x <= 5 || pos.x >= 95) {
            pos.vx *= -1
            pos.x = Math.max(5, Math.min(95, pos.x))
          }
          if (pos.y <= 5 || pos.y >= 95) {
            pos.vy *= -1
            pos.y = Math.max(5, Math.min(95, pos.y))
          }
        })

        return newPositions
      })
    }, 50)

    return () => clearInterval(animationInterval)
  }, [])

  const getBubbleSize = (size: string) => {
    switch (size) {
      case "small":
        return "w-16 h-16 text-xs"
      case "medium":
        return "w-24 h-24 text-sm"
      case "large":
        return "w-32 h-32 text-base"
      default:
        return "w-20 h-20 text-sm"
    }
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Header */}
      <header className="relative z-10 p-6 text-center">
        <h1 className="text-4xl font-bold text-foreground mb-2">Vectores Geométricos</h1>
        <p className="text-muted-foreground text-lg">
          Explora los conceptos fundamentales haciendo clic en las burbujas
        </p>
        <div className="mt-4">
          <Button
            onClick={() => setCurrentExercise(generateIntegratedExercise())}
            className="bg-accent hover:bg-accent/80 text-accent-foreground font-semibold px-6 py-2"
          >
            <BookOpen className="w-4 h-4 mr-2" />
            Generar Ejercicio Integrador
          </Button>
        </div>
      </header>

      {/* Bubble Map Container */}
      <div className="relative w-full h-[80vh] overflow-hidden">
        {bubbleData.map((bubble) => {
          const position = bubblePositions[bubble.id] || { x: bubble.x, y: bubble.y }

          return (
            <button
              key={bubble.id}
              className={`absolute ${getBubbleSize(bubble.size)} 
                bg-primary hover:bg-primary/80 text-primary-foreground 
                rounded-full flex items-center justify-center 
                transition-all duration-300 hover:scale-110 
                shadow-lg hover:shadow-xl font-medium text-center p-2
                border-2 border-accent/30 hover:border-accent
                animate-pulse hover:animate-none`}
              style={{
                left: `${position.x}%`,
                top: `${position.y}%`,
                transform: "translate(-50%, -50%)",
                transition:
                  "left 0.05s linear, top 0.05s linear, transform 0.3s ease, background-color 0.3s ease, scale 0.3s ease",
              }}
              onClick={() => setSelectedBubble(bubble)}
            >
              <span className="text-balance leading-tight">{bubble.title}</span>
            </button>
          )
        })}
      </div>

      {/* Modal/Popover */}
      {selectedBubble && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold text-card-foreground">{selectedBubble.title}</h2>
                <Button variant="ghost" size="sm" onClick={() => setSelectedBubble(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-card-foreground mb-2">Definición:</h3>
                  <p className="text-muted-foreground leading-relaxed">{selectedBubble.content.definition}</p>
                </div>

                {selectedBubble.content.formula && (
                  <div>
                    <h3 className="font-semibold text-card-foreground mb-2">Fórmula:</h3>
                    <div className="bg-muted p-4 rounded-lg text-center">
                      <div className="text-card-foreground">{selectedBubble.content.formula}</div>
                    </div>
                  </div>
                )}

                {selectedBubble.content.example && (
                  <div>
                    <h3 className="font-semibold text-card-foreground mb-2">Ejemplo:</h3>
                    <p className="text-muted-foreground leading-relaxed">{selectedBubble.content.example}</p>
                  </div>
                )}

                {selectedBubble.content.properties && (
                  <div>
                    <h3 className="font-semibold text-card-foreground mb-2">Propiedades:</h3>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      {selectedBubble.content.properties.map((prop, index) => (
                        <li key={index} className="leading-relaxed">
                          {prop}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modal for integrated exercises */}
      {currentExercise && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold text-card-foreground flex items-center">
                  <BookOpen className="w-6 h-6 mr-2 text-accent" />
                  {currentExercise.title}
                </h2>
                <Button variant="ghost" size="sm" onClick={() => setCurrentExercise(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-card-foreground mb-3 text-lg">Problema:</h3>
                  <p className="text-muted-foreground leading-relaxed bg-muted p-4 rounded-lg">
                    {currentExercise.problem}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-card-foreground mb-3 text-lg">Pasos a resolver:</h3>
                  <ol className="space-y-2">
                    {currentExercise.steps.map((step, index) => (
                      <li key={index} className="text-muted-foreground leading-relaxed bg-muted/50 p-3 rounded">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h3 className="font-semibold text-card-foreground mb-3 text-lg">Conceptos involucrados:</h3>
                  <div className="flex flex-wrap gap-2">
                    {currentExercise.concepts.map((concept, index) => (
                      <span
                        key={index}
                        className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {concept}
                      </span>
                    ))}
                  </div>
                </div>

                <details className="bg-muted/30 p-4 rounded-lg">
                  <summary className="font-semibold text-card-foreground cursor-pointer hover:text-accent">
                    💡 Ver solución (haz clic para expandir)
                  </summary>
                  <div className="mt-3 p-3 bg-accent/10 rounded border-l-4 border-accent">
                    <p className="text-muted-foreground font-mono text-sm leading-relaxed">
                      {currentExercise.solution}
                    </p>
                  </div>
                </details>

                <div className="flex justify-center pt-4">
                  <Button
                    onClick={() => setCurrentExercise(generateIntegratedExercise())}
                    variant="outline"
                    className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                  >
                    Generar Nuevo Ejercicio
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 text-6xl text-primary">∇</div>
        <div className="absolute top-20 right-20 text-4xl text-accent">→</div>
        <div className="absolute bottom-20 left-20 text-5xl text-primary">×</div>
        <div className="absolute bottom-10 right-10 text-3xl text-accent">·</div>
        <div className="absolute top-1/2 left-1/4 text-4xl text-primary">||</div>
        <div className="absolute top-1/3 right-1/3 text-3xl text-accent">θ</div>
      </div>
    </div>
  )
}
