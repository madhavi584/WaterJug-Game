"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RotateCcw, ArrowLeftRight, ArrowDown, ArrowUp } from "lucide-react"
import { WaterJug } from "@/components/water-jug"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { NavBar } from "@/components/nav-bar"

type JugState = {
  capacity: number
  current: number
}

type GameConfig = {
  jugs: [number, number]
  target: number
}

const GAME_CONFIGS: GameConfig[] = [
  { jugs: [3, 5], target: 4 },
  { jugs: [5, 7], target: 3 },
  { jugs: [2, 10], target: 4 },
  { jugs: [6, 9], target: 3 },
]

export default function PlayPage() {
  const [difficulty, setDifficulty] = useState("0")
  const [jugs, setJugs] = useState<JugState[]>([
    { capacity: 3, current: 0 },
    { capacity: 5, current: 0 },
  ])
  const [target, setTarget] = useState(4)
  const [moves, setMoves] = useState(0)
  const [solved, setSolved] = useState(false)
  const [message, setMessage] = useState("")

  useEffect(() => {
    const config = GAME_CONFIGS[Number.parseInt(difficulty)]
    setJugs([
      { capacity: config.jugs[0], current: 0 },
      { capacity: config.jugs[1], current: 0 },
    ])
    setTarget(config.target)
    setMoves(0)
    setSolved(false)
    setMessage("")
  }, [difficulty])

  useEffect(() => {
    // Check if puzzle is solved
    if (jugs.some((jug) => jug.current === target)) {
      setSolved(true)
      setMessage(`Congratulations! You solved the puzzle in ${moves} moves.`)
    }
  }, [jugs, target, moves])

  const fillJug = (index: number) => {
    if (solved) return

    const newJugs = [...jugs]
    newJugs[index].current = newJugs[index].capacity
    setJugs(newJugs)
    setMoves(moves + 1)
  }

  const emptyJug = (index: number) => {
    if (solved) return

    const newJugs = [...jugs]
    newJugs[index].current = 0
    setJugs(newJugs)
    setMoves(moves + 1)
  }

  const pourJug = (fromIndex: number, toIndex: number) => {
    if (solved) return

    const newJugs = [...jugs]
    const fromJug = newJugs[fromIndex]
    const toJug = newJugs[toIndex]

    const spaceInToJug = toJug.capacity - toJug.current
    const amountToPour = Math.min(fromJug.current, spaceInToJug)

    if (amountToPour === 0) return // No pouring possible

    fromJug.current -= amountToPour
    toJug.current += amountToPour

    setJugs(newJugs)
    setMoves(moves + 1)
  }

  const resetGame = () => {
    const config = GAME_CONFIGS[Number.parseInt(difficulty)]
    setJugs([
      { capacity: config.jugs[0], current: 0 },
      { capacity: config.jugs[1], current: 0 },
    ])
    setMoves(0)
    setSolved(false)
    setMessage("")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white">
      <NavBar />
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <div className="flex justify-end mb-8">
          <Button variant="outline" onClick={resetGame} className="flex items-center gap-2">
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
        </div>

        <div className="mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
            <div>
              <h2 className="text-xl font-semibold text-sky-700">Difficulty Level:</h2>
              <Select value={difficulty} onValueChange={setDifficulty}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Easy (3 & 5 → 4)</SelectItem>
                  <SelectItem value="1">Medium (5 & 7 → 3)</SelectItem>
                  <SelectItem value="2">Hard (2 & 10 → 4)</SelectItem>
                  <SelectItem value="3">Expert (6 & 9 → 3)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="text-center">
              <h2 className="text-xl font-semibold text-sky-700">Target: {target} units</h2>
              <p className="text-gray-600">Moves: {moves}</p>
            </div>
          </div>

          {message && (
            <Alert className={`mb-4 ${solved ? "bg-green-50 border-green-200" : "bg-yellow-50 border-yellow-200"}`}>
              <AlertDescription>{message}</AlertDescription>
            </Alert>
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
                  <div className="flex gap-2 mt-2">
                    <Button
                      onClick={() => fillJug(index)}
                      disabled={jug.current === jug.capacity || solved}
                      className="bg-sky-600 hover:bg-sky-700"
                    >
                      <ArrowUp className="mr-1 h-4 w-4" />
                      Fill
                    </Button>
                    <Button
                      onClick={() => emptyJug(index)}
                      disabled={jug.current === 0 || solved}
                      className="bg-sky-600 hover:bg-sky-700"
                    >
                      <ArrowDown className="mr-1 h-4 w-4" />
                      Empty
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-center mb-8">
          <Button
            onClick={() => pourJug(0, 1)}
            disabled={jugs[0].current === 0 || jugs[1].current === jugs[1].capacity || solved}
            className="mr-4 bg-sky-600 hover:bg-sky-700"
          >
            Pour Jug 1 → Jug 2
            <ArrowLeftRight className="ml-2 h-4 w-4" />
          </Button>
          <Button
            onClick={() => pourJug(1, 0)}
            disabled={jugs[1].current === 0 || jugs[0].current === jugs[0].capacity || solved}
            className="bg-sky-600 hover:bg-sky-700"
          >
            Pour Jug 2 → Jug 1
            <ArrowLeftRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="bg-sky-50 p-4 rounded-lg shadow-inner">
          <h3 className="font-semibold text-sky-700 mb-2">Instructions:</h3>
          <ul className="list-disc list-inside text-gray-600 space-y-1">
            <li>Fill a jug completely</li>
            <li>Empty a jug completely</li>
            <li>
              Pour water from one jug to another until either the source jug is empty or the destination jug is full
            </li>
            <li>Your goal is to get exactly {target} units of water in any jug</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
