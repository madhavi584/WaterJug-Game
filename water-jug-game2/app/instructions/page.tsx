import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Brain, Award, History } from "lucide-react"
import { NavBar } from "@/components/nav-bar"

export default function InstructionsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white">
      <NavBar />
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <h1 className="text-3xl font-bold text-sky-700 mb-8 text-center">How to Play</h1>

        <div className="space-y-8">
          <Card className="shadow-md">
            <CardHeader className="bg-gradient-to-r from-sky-100 to-sky-50 rounded-t-lg">
              <CardTitle className="flex items-center text-sky-700">
                <BookOpen className="mr-2 h-5 w-5" />
                Rules of the Game
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="mb-4">
                The water jug puzzle is a classic problem-solving challenge. Here are the basic rules:
              </p>
              <ul className="space-y-3 list-disc pl-5">
                <li>You have two jugs with different capacities (e.g., 3 units and 5 units)</li>
                <li>The jugs have no measurement markings</li>
                <li>You need to measure a specific amount of water (e.g., 4 units)</li>
                <li>
                  You can perform the following operations:
                  <ul className="list-circle pl-5 mt-2 space-y-1">
                    <li>Fill a jug completely</li>
                    <li>Empty a jug completely</li>
                    <li>
                      Pour water from one jug to another until either the source jug is empty or the destination jug is
                      full
                    </li>
                  </ul>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader className="bg-gradient-to-r from-sky-100 to-sky-50 rounded-t-lg">
              <CardTitle className="flex items-center text-sky-700">
                <Brain className="mr-2 h-5 w-5" />
                Strategies
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="mb-4">Here are some strategies to help you solve water jug puzzles:</p>
              <ol className="space-y-3 list-decimal pl-5">
                <li>
                  <strong>Work Backwards:</strong> Sometimes it helps to think about the final state and work backwards
                  to the initial state.
                </li>
                <li>
                  <strong>Use Mathematical Patterns:</strong> The greatest common divisor (GCD) of the jug capacities
                  determines what quantities can be measured. You can only measure quantities that are multiples of the
                  GCD.
                </li>
                <li>
                  <strong>State Space Search:</strong> Think of each state (the amount of water in each jug) as a node
                  in a graph, and the operations as edges. The solution is a path from the initial state to the goal
                  state.
                </li>
                <li>
                  <strong>Avoid Cycles:</strong> Don't repeat states you've already visited.
                </li>
              </ol>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader className="bg-gradient-to-r from-sky-100 to-sky-50 rounded-t-lg">
              <CardTitle className="flex items-center text-sky-700">
                <Award className="mr-2 h-5 w-5" />
                Example Solution
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="mb-4">Here's an example solution for the classic 3 and 5 unit jugs to measure 4 units:</p>
              <ol className="space-y-2 list-decimal pl-5">
                <li>Fill the 5-unit jug (0,5)</li>
                <li>Pour from the 5-unit jug to the 3-unit jug (3,2)</li>
                <li>Empty the 3-unit jug (0,2)</li>
                <li>Pour from the 5-unit jug to the 3-unit jug (2,0)</li>
                <li>Fill the 5-unit jug (2,5)</li>
                <li>Pour from the 5-unit jug to the 3-unit jug until full (3,4)</li>
                <li>Now the 5-unit jug contains exactly 4 units of water!</li>
              </ol>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader className="bg-gradient-to-r from-sky-100 to-sky-50 rounded-t-lg">
              <CardTitle className="flex items-center text-sky-700">
                <History className="mr-2 h-5 w-5" />
                History and Applications
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="mb-4">The water jug problem has a rich history and several applications:</p>
              <ul className="space-y-3 list-disc pl-5">
                <li>
                  <strong>Die Hard 3:</strong> The puzzle was famously featured in the movie "Die Hard with a Vengeance"
                  where the characters had to solve a 3-gallon and 5-gallon jug puzzle to disarm a bomb.
                </li>
                <li>
                  <strong>Computer Science:</strong> The problem is used to teach state space search algorithms,
                  breadth-first search, and depth-first search.
                </li>
                <li>
                  <strong>Mathematics:</strong> The problem illustrates concepts in number theory, particularly the
                  properties of the greatest common divisor.
                </li>
                <li>
                  <strong>Cognitive Psychology:</strong> The puzzle is used to study problem-solving strategies and
                  cognitive processes.
                </li>
              </ul>
            </CardContent>
          </Card>

          <div className="flex justify-center mt-8">
            <Link href="/play">
              <Button className="bg-sky-600 hover:bg-sky-700 mr-4">Try It Yourself</Button>
            </Link>
            <Link href="/auto">
              <Button className="bg-sky-600 hover:bg-sky-700">Watch Auto Solver</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
