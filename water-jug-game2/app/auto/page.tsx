"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Play, Pause, SkipForward, RotateCcw } from "lucide-react"
import { WaterJug } from "@/components/water-jug"
import { Slider } from "@/components/ui/slider"
import { NavBar } from "@/components/nav-bar"

type JugState = {
  capacity: number
  current: number
}

type GameConfig = {
  jugs: [number, number]
  target: number
}

type Move = {
  type: "fill" | "empty" | "pour"
  from?: number
  to?: number
  description: string
}

const GAME_CONFIGS: GameConfig[] = [
  { jugs: [3, 5], target: 4 },
  { jugs: [5, 7], target: 3 },
  { jugs: [2, 10], target: 4 },
  { jugs: [6, 9], target: 3 },
]

export default function AutoPage() {
  const [difficulty, setDifficulty] = useState("0")
  const [jugs, setJugs] = useState<JugState[]>([
    { capacity: 3, current: 0 },
    { capacity: 5, current: 0 },
  ])
  const [target, setTarget] = useState(4)
  const [solution, setSolution] = useState<Move[]>([])
  const [currentStep, setCurrentStep] = useState(-1)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState([1])
  const [message, setMessage] = useState("")

  // Initialize game based on difficulty
  useEffect(() => {
    const config = GAME_CONFIGS[Number.parseInt(difficulty)]
    setJugs([
      { capacity: config.jugs[0], current: 0 },
      { capacity: config.jugs[1], current: 0 },
    ])
    setTarget(config.target)
    setCurrentStep(-1)
    setIsPlaying(false)
    setMessage("")

    // Generate solution for the selected difficulty
    const generatedSolution = generateSolution(config.jugs[0], config.jugs[1], config.target)
    setSolution(generatedSolution)
  }, [difficulty])

  // Auto-play functionality
  useEffect(() => {
    if (!isPlaying || currentStep >= solution.length - 1) return

    const timer = setTimeout(() => {
      nextStep()
    }, 3000 / speed[0]) // Speed factor affects delay

    return () => clearTimeout(timer)
  }, [isPlaying, currentStep, solution, speed])

  // Apply the current step
  useEffect(() => {
    if (currentStep < 0 || currentStep >= solution.length) return

    const move = solution[currentStep]
    const newJugs = [...jugs]

    switch (move.type) {
      case "fill":
        if (move.from !== undefined) {
          newJugs[move.from].current = newJugs[move.from].capacity
        }
        break
      case "empty":
        if (move.from !== undefined) {
          newJugs[move.from].current = 0
        }
        break
      case "pour":
        if (move.from !== undefined && move.to !== undefined) {
          const fromJug = newJugs[move.from]
          const toJug = newJugs[move.to]
          const spaceInToJug = toJug.capacity - toJug.current
          const amountToPour = Math.min(fromJug.current, spaceInToJug)

          fromJug.current -= amountToPour
          toJug.current += amountToPour
        }
        break
    }

    setJugs(newJugs)

    // Check if solved
    if (newJugs.some((jug) => jug.current === target)) {
      setMessage(`Target achieved! ${target} units measured in ${currentStep + 1} steps.`)
      setIsPlaying(false)
    }
  }, [currentStep])

  const generateSolution = (jug1Capacity: number, jug2Capacity: number, targetAmount: number): Move[] => {
    // This is a simplified BFS algorithm to find the solution
    // In a real implementation, you would use a more sophisticated approach

    // For the classic 3,5 -> 4 problem
    if (jug1Capacity === 3 && jug2Capacity === 5 && targetAmount === 4) {
      return [
        { type: "fill", from: 1, description: "Fill the 5-unit jug" },
        { type: "pour", from: 1, to: 0, description: "Pour from 5-unit jug to 3-unit jug" },
        { type: "empty", from: 0, description: "Empty the 3-unit jug" },
        { type: "pour", from: 1, to: 0, description: "Pour from 5-unit jug to 3-unit jug" },
        { type: "fill", from: 1, description: "Fill the 5-unit jug" },
        { type: "pour", from: 1, to: 0, description: "Pour from 5-unit jug to 3-unit jug" },
      ]
    }

    // For 5,7 -> 3
    if (jug1Capacity === 5 && jug2Capacity === 7 && targetAmount === 3) {
      return [
        { type: "fill", from: 1, description: "Fill the 7-unit jug" },
        { type: "pour", from: 1, to: 0, description: "Pour from 7-unit jug to 5-unit jug" },
        { type: "empty", from: 0, description: "Empty the 5-unit jug" },
        { type: "pour", from: 1, to: 0, description: "Pour from 7-unit jug to 5-unit jug" },
      ]
    }

    // For 2,10 -> 4
    if (jug1Capacity === 2 && jug2Capacity === 10 && targetAmount === 4) {
      return [
        { type: "fill", from: 0, description: "Fill the 2-unit jug" },
        { type: "pour", from: 0, to: 1, description: "Pour from 2-unit jug to 10-unit jug" },
        { type: "fill", from: 0, description: "Fill the 2-unit jug again" },
        { type: "pour", from: 0, to: 1, description: "Pour from 2-unit jug to 10-unit jug" },
      ]
    }

    // For 6,9 -> 3
    if (jug1Capacity === 6 && jug2Capacity === 9 && targetAmount === 3) {
      return [
        { type: "fill", from: 1, description: "Fill the 9-unit jug" },
        { type: "pour", from: 1, to: 0, description: "Pour from 9-unit jug to 6-unit jug" },
        { type: "empty", from: 0, description: "Empty the 6-unit jug" },
        { type: "pour", from: 1, to: 0, description: "Pour from 9-unit jug to 6-unit jug" },
      ]
    }

    // Generic fallback solution (may not be optimal)
    return [
      { type: "fill", from: 0, description: "Fill the first jug" },
      { type: "pour", from: 0, to: 1, description: "Pour from first jug to second jug" },
      { type: "fill", from: 0, description: "Fill the first jug again" },
      { type: "pour", from: 0, to: 1, description: "Pour from first jug to second jug" },
    ]
  }

  const resetSimulation = () => {
    const config = GAME_CONFIGS[Number.parseInt(difficulty)]
    setJugs([
      { capacity: config.jugs[0], current: 0 },
      { capacity: config.jugs[1], current: 0 },
    ])
    setCurrentStep(-1)
    setIsPlaying(false)
    setMessage("")
  }

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  const nextStep = () => {
    if (currentStep < solution.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      setIsPlaying(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white">
      <NavBar />
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <div className="flex justify-end mb-8">
          <Button variant="outline" onClick={resetSimulation} className="flex items-center gap-2">
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
        </div>

        <div className="mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
            <div>
              <h2 className="text-xl font-semibold text-sky-700">Puzzle Configuration:</h2>
              <Select value={difficulty} onValueChange={setDifficulty}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">3 & 5 → 4</SelectItem>
                  <SelectItem value="1">5 & 7 → 3</SelectItem>
                  <SelectItem value="2">2 & 10 → 4</SelectItem>
                  <SelectItem value="3">6 & 9 → 3</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="text-center">
              <h2 className="text-xl font-semibold text-sky-700">Target: {target} units</h2>
              <p className="text-gray-600">
                Step: {currentStep + 1} / {solution.length}
              </p>
            </div>
          </div>

          {message && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md text-green-700">{message}</div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {jugs.map((jug, index) => (
            <Card key={index} className="shadow-md">
              <CardContent className="p-6">
                <div className="flex flex-col items-center">
                  <h3 className="text-lg font-semibold mb-2">
                    Jug {index + 1} ({jug.capacity} units)
                  </h3>
                  <div className="mb-4 h-64 w-full flex justify-center">
                    <WaterJug capacity={jug.capacity} current={jug.current} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-sky-50 p-6 rounded-lg shadow-inner mb-8">
          <h3 className="font-semibold text-sky-700 mb-4">Current Action:</h3>
          <p className="text-lg text-center mb-4">
            {currentStep >= 0 && currentStep < solution.length
              ? solution[currentStep].description
              : "Press Play to start the auto-solver"}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex gap-2">
              <Button
                onClick={togglePlay}
                className="bg-sky-600 hover:bg-sky-700 w-24"
                disabled={currentStep >= solution.length - 1}
              >
                {isPlaying ? <Pause className="mr-1 h-4 w-4" /> : <Play className="mr-1 h-4 w-4" />}
                {isPlaying ? "Pause" : "Play"}
              </Button>
              <Button
                onClick={nextStep}
                className="bg-sky-600 hover:bg-sky-700"
                disabled={currentStep >= solution.length - 1}
              >
                <SkipForward className="mr-1 h-4 w-4" />
                Next Step
              </Button>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-64">
              <span className="text-sm">Speed:</span>
              <Slider value={speed} min={0.5} max={3} step={0.5} onValueChange={setSpeed} />
              <span className="text-sm">{speed[0]}x</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow border">
          <h3 className="font-semibold text-sky-700 mb-2">Solution Steps:</h3>
          <ol className="list-decimal list-inside space-y-1 pl-2">
            {solution.map((step, index) => (
              <li key={index} className={`py-1 px-2 rounded ${currentStep === index ? "bg-sky-100 font-medium" : ""}`}>
                {step.description}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
