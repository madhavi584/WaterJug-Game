import Link from "next/link"
import { NavBar } from "@/components/nav-bar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Code, Calculator, Lightbulb, Network } from "lucide-react"

export default function TheoryPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white">
      <NavBar />
      <div className="container mx-auto max-w-5xl px-4 py-8">
        <h1 className="text-3xl font-bold text-sky-700 mb-6 text-center">Theoretical Foundations</h1>
        <p className="text-gray-600 mb-8 text-center max-w-3xl mx-auto">
          Explore the mathematical theory, algorithms, and computational complexity behind the water jug problem.
        </p>

        <Tabs defaultValue="mathematical" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
            <TabsTrigger value="mathematical" className="flex items-center gap-2">
              <Calculator className="h-4 w-4" />
              <span className="hidden sm:inline">Mathematical</span>
              <span className="sm:hidden">Math</span>
            </TabsTrigger>
            <TabsTrigger value="algorithms" className="flex items-center gap-2">
              <Code className="h-4 w-4" />
              <span>Algorithms</span>
            </TabsTrigger>
            <TabsTrigger value="complexity" className="flex items-center gap-2">
              <Network className="h-4 w-4" />
              <span className="hidden sm:inline">Complexity</span>
              <span className="sm:hidden">Complex</span>
            </TabsTrigger>
            <TabsTrigger value="applications" className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4" />
              <span className="hidden sm:inline">Applications</span>
              <span className="sm:hidden">Apps</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="mathematical">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-sky-700">
                  <Calculator className="mr-2 h-5 w-5" />
                  Mathematical Foundations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Diophantine Equations</h3>
                  <p className="text-gray-600 mb-4">
                    The water jug problem can be formulated as a linear Diophantine equation. Given two jugs with
                    capacities a and b, we can measure any quantity c if and only if:
                  </p>
                  <div className="bg-gray-50 p-4 rounded-md border border-gray-200 mb-4">
                    <p className="text-center font-mono">c = ax + by</p>
                    <p className="text-center mt-2">where x and y are integers, and c is a multiple of gcd(a,b)</p>
                  </div>
                  <p className="text-gray-600">
                    This means we can only measure quantities that are multiples of the greatest common divisor (GCD) of
                    the jug capacities.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Bézout's Identity</h3>
                  <p className="text-gray-600 mb-4">
                    Bézout's identity states that if a and b are positive integers with greatest common divisor d, then
                    there exist integers x and y such that:
                  </p>
                  <div className="bg-gray-50 p-4 rounded-md border border-gray-200 mb-4">
                    <p className="text-center font-mono">ax + by = d</p>
                  </div>
                  <p className="text-gray-600">
                    This theorem guarantees that we can measure exactly d units of water (the GCD of the jug capacities)
                    using some sequence of filling and emptying operations.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Extended Euclidean Algorithm</h3>
                  <p className="text-gray-600 mb-4">
                    The Extended Euclidean Algorithm can be used to find the coefficients x and y in Bézout's identity.
                    This gives us a mathematical way to determine the sequence of operations needed to measure a
                    specific amount of water.
                  </p>
                  <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
                    <p className="font-mono text-sm">
                      function extendedGCD(a, b):
                      <br />
                      &nbsp;&nbsp;if b = 0:
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;return (a, 1, 0)
                      <br />
                      &nbsp;&nbsp;else:
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;(d, x', y') = extendedGCD(b, a mod b)
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;return (d, y', x' - ⌊a/b⌋ * y')
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Mathematical Example</h3>
                  <p className="text-gray-600 mb-4">
                    For the classic example with jugs of capacity 3 and 5, trying to measure 4 units:
                  </p>
                  <ol className="list-decimal list-inside space-y-2 text-gray-600">
                    <li>GCD(3, 5) = 1, so we can measure any integer amount from 1 to 5</li>
                    <li>
                      Using the Extended Euclidean Algorithm, we find that 3(-1) + 5(1) = 2, which means we can get 2
                      units
                    </li>
                    <li>
                      Then, 3(3) + 5(-1) = 4, which means we can get 4 units by using the 3-unit jug three times and the
                      5-unit jug once (with a negative coefficient meaning we empty it)
                    </li>
                  </ol>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="algorithms">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-sky-700">
                  <Code className="mr-2 h-5 w-5" />
                  Algorithms for Solving
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">State Space Representation</h3>
                  <p className="text-gray-600 mb-4">
                    The water jug problem can be represented as a state space search problem:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 mb-4">
                    <li>
                      <strong>State:</strong> A pair (x, y) representing the amount of water in each jug
                    </li>
                    <li>
                      <strong>Initial state:</strong> (0, 0) - both jugs empty
                    </li>
                    <li>
                      <strong>Goal state:</strong> Any state where either jug contains the target amount
                    </li>
                    <li>
                      <strong>Actions:</strong> Fill a jug, empty a jug, or pour from one jug to another
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Breadth-First Search (BFS)</h3>
                  <p className="text-gray-600 mb-4">
                    BFS is commonly used to find the shortest sequence of operations to reach the goal state:
                  </p>
                  <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
                    <p className="font-mono text-sm">
                      function BFS(jug1Capacity, jug2Capacity, target):
                      <br />
                      &nbsp;&nbsp;queue = [(0, 0, [])] // (jug1, jug2, operations)
                      <br />
                      &nbsp;&nbsp;visited = set((0, 0))
                      <br />
                      &nbsp;&nbsp;while queue is not empty:
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;(jug1, jug2, path) = queue.dequeue()
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;if jug1 == target or jug2 == target:
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;return path
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;// Try all possible operations
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;// 1. Fill jug1
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;if (jug1Capacity, jug2) not in visited:
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;queue.enqueue((jug1Capacity, jug2, path + ["fill jug1"]))
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;visited.add((jug1Capacity, jug2))
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;// 2. Fill jug2
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;// ... and so on for all operations
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Depth-First Search (DFS)</h3>
                  <p className="text-gray-600 mb-4">
                    DFS can also be used, though it doesn't guarantee the shortest solution:
                  </p>
                  <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
                    <p className="font-mono text-sm">
                      function DFS(jug1, jug2, jug1Capacity, jug2Capacity, target, visited, path):
                      <br />
                      &nbsp;&nbsp;if jug1 == target or jug2 == target:
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;return path
                      <br />
                      &nbsp;&nbsp;if (jug1, jug2) in visited:
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;return null
                      <br />
                      &nbsp;&nbsp;visited.add((jug1, jug2))
                      <br />
                      &nbsp;&nbsp;// Try all possible operations recursively
                      <br />
                      &nbsp;&nbsp;// ...
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">A* Search Algorithm</h3>
                  <p className="text-gray-600 mb-4">
                    A* search can be used with an appropriate heuristic to find optimal solutions more efficiently:
                  </p>
                  <div className="bg-gray-50 p-4 rounded-md border border-gray-200 mb-4">
                    <p className="font-mono text-sm">
                      function heuristic(jug1, jug2, target):
                      <br />
                      &nbsp;&nbsp;return min(abs(jug1 - target), abs(jug2 - target))
                    </p>
                  </div>
                  <p className="text-gray-600">
                    The heuristic estimates how close a state is to the goal, guiding the search toward promising
                    directions.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Mathematical Solution</h3>
                  <p className="text-gray-600 mb-4">
                    For certain cases, we can use the Extended Euclidean Algorithm to directly compute a solution
                    without searching the entire state space:
                  </p>
                  <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
                    <p className="font-mono text-sm">
                      function mathematicalSolution(jug1Capacity, jug2Capacity, target):
                      <br />
                      &nbsp;&nbsp;gcd, x, y = extendedGCD(jug1Capacity, jug2Capacity)
                      <br />
                      &nbsp;&nbsp;if target % gcd != 0:
                      <br />
                      &nbsp;&nbsp;&nbsp;&nbsp;return "No solution exists"
                      <br />
                      &nbsp;&nbsp;// Scale coefficients to get target
                      <br />
                      &nbsp;&nbsp;x = x * (target / gcd)
                      <br />
                      &nbsp;&nbsp;y = y * (target / gcd)
                      <br />
                      &nbsp;&nbsp;// Convert mathematical solution to sequence of operations
                      <br />
                      &nbsp;&nbsp;// ...
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="complexity">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-sky-700">
                  <Network className="mr-2 h-5 w-5" />
                  Computational Complexity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">State Space Size</h3>
                  <p className="text-gray-600 mb-4">
                    The size of the state space is (jug1Capacity + 1) × (jug2Capacity + 1), as each jug can contain
                    water from 0 up to its capacity.
                  </p>
                  <div className="bg-gray-50 p-4 rounded-md border border-gray-200 mb-4">
                    <p className="text-center">
                      For jugs with capacities 3 and 5, there are (3+1) × (5+1) = 24 possible states.
                    </p>
                  </div>
                  <p className="text-gray-600">
                    This means the problem has a relatively small state space for typical jug sizes, making it tractable
                    for exhaustive search algorithms.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Time Complexity</h3>
                  <p className="text-gray-600 mb-4">The time complexity of different algorithms:</p>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 mb-4">
                    <li>
                      <strong>BFS/DFS:</strong> O(jug1Capacity × jug2Capacity) in the worst case, as we might need to
                      explore all possible states
                    </li>
                    <li>
                      <strong>A* Search:</strong> O(jug1Capacity × jug2Capacity) in the worst case, but typically more
                      efficient with a good heuristic
                    </li>
                    <li>
                      <strong>Extended Euclidean Algorithm:</strong> O(log(min(jug1Capacity, jug2Capacity))), which is
                      much more efficient for large jug capacities
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Space Complexity</h3>
                  <p className="text-gray-600 mb-4">The space complexity of different algorithms:</p>
                  <ul className="list-disc list-inside space-y-2 text-gray-600 mb-4">
                    <li>
                      <strong>BFS:</strong> O(jug1Capacity × jug2Capacity) to store the queue and visited states
                    </li>
                    <li>
                      <strong>DFS:</strong> O(max path length) for the recursion stack, plus O(jug1Capacity ×
                      jug2Capacity) for visited states
                    </li>
                    <li>
                      <strong>A* Search:</strong> O(jug1Capacity × jug2Capacity) for the priority queue and visited
                      states
                    </li>
                    <li>
                      <strong>Extended Euclidean Algorithm:</strong> O(1) as it requires only a constant amount of space
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Solution Length</h3>
                  <p className="text-gray-600 mb-4">
                    The maximum length of an optimal solution (minimum number of steps) is bounded by:
                  </p>
                  <div className="bg-gray-50 p-4 rounded-md border border-gray-200 mb-4">
                    <p className="text-center">2 × max(jug1Capacity, jug2Capacity) - 2 in the worst case</p>
                  </div>
                  <p className="text-gray-600">
                    This means that for jugs of capacity a and b, we never need more than 2 × max(a, b) - 2 steps to
                    reach any measurable amount.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Decidability</h3>
                  <p className="text-gray-600 mb-4">
                    The water jug problem is decidable - we can always determine whether a solution exists:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>
                      A solution exists if and only if the target amount is a multiple of the GCD of the jug capacities
                      and does not exceed the capacity of the larger jug
                    </li>
                    <li>
                      This can be checked in O(log(min(jug1Capacity, jug2Capacity))) time using the Euclidean algorithm
                      to compute the GCD
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="applications">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-sky-700">
                  <Lightbulb className="mr-2 h-5 w-5" />
                  Practical Applications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Computer Science Education</h3>
                  <p className="text-gray-600 mb-4">
                    The water jug problem is widely used in computer science education to teach:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>State space representation and search</li>
                    <li>Graph algorithms (BFS, DFS, A*)</li>
                    <li>Problem-solving strategies</li>
                    <li>Algorithm analysis and complexity</li>
                    <li>Dynamic programming</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Artificial Intelligence</h3>
                  <p className="text-gray-600 mb-4">
                    The problem serves as a benchmark for testing AI planning and problem-solving algorithms:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>Heuristic search algorithms</li>
                    <li>Automated planning systems</li>
                    <li>Reinforcement learning</li>
                    <li>Constraint satisfaction problems</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Number Theory</h3>
                  <p className="text-gray-600 mb-4">
                    The water jug problem illustrates important concepts in number theory:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>Greatest Common Divisor (GCD)</li>
                    <li>Linear Diophantine equations</li>
                    <li>Bézout's identity</li>
                    <li>Modular arithmetic</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Cognitive Science</h3>
                  <p className="text-gray-600 mb-4">The problem is used in cognitive science research to study:</p>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>Human problem-solving strategies</li>
                    <li>Mental models and representation</li>
                    <li>Working memory limitations</li>
                    <li>Insight and "aha" moments</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Real-World Applications</h3>
                  <p className="text-gray-600 mb-4">
                    The principles behind the water jug problem apply to various real-world scenarios:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>Resource allocation problems</li>
                    <li>Chemical mixing and dilution calculations</li>
                    <li>Precise measurement in cooking and laboratory settings</li>
                    <li>Scheduling and time management</li>
                    <li>
                      Network flow problems (the water jug problem can be seen as a simplified version of certain flow
                      problems)
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Cryptography</h3>
                  <p className="text-gray-600 mb-4">
                    The mathematical principles (especially the Extended Euclidean Algorithm) are fundamental to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>RSA encryption (finding modular multiplicative inverses)</li>
                    <li>Key generation in public-key cryptography</li>
                    <li>Certain cryptographic protocols</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mt-12 text-center">
          <h2 className="text-2xl font-bold text-sky-700 mb-4">Ready to Apply Your Knowledge?</h2>
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <Link
              href="/play"
              className="inline-flex h-10 items-center justify-center rounded-md bg-sky-600 px-8 text-sm font-medium text-white shadow transition-colors hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              Play the Game
            </Link>
            <Link
              href="/auto"
              className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              Watch Auto Solver
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
