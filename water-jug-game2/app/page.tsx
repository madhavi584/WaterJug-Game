import { NavBar } from "@/components/nav-bar"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Droplets, PlayCircle, User, Info, BookOpen } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white">
      <NavBar />
      <div className="container mx-auto px-4 py-12">
        <header className="mb-12 text-center">
          <div className="flex items-center justify-center mb-4">
            <Droplets className="h-12 w-12 text-sky-500" />
            <h1 className="text-4xl font-bold text-sky-700 ml-2">Water Jug Puzzle</h1>
          </div>
          <p className="text-lg text-sky-600 max-w-2xl mx-auto">
            Solve the classic water jug riddle: measure a specific amount of water using jugs of different capacities.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-sky-100">
            <CardHeader className="bg-gradient-to-r from-sky-100 to-sky-50 rounded-t-lg">
              <CardTitle className="flex items-center text-sky-700">
                <User className="mr-2 h-5 w-5" />
                Play Yourself
              </CardTitle>
              <CardDescription>Test your problem-solving skills</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <p>
                Take control of the jugs and find the solution on your own. Challenge yourself with different difficulty
                levels.
              </p>
            </CardContent>
            <CardFooter>
              <Link href="/play" className="w-full">
                <Button className="w-full bg-sky-600 hover:bg-sky-700">Start Playing</Button>
              </Link>
            </CardFooter>
          </Card>

          <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-sky-100">
            <CardHeader className="bg-gradient-to-r from-sky-100 to-sky-50 rounded-t-lg">
              <CardTitle className="flex items-center text-sky-700">
                <PlayCircle className="mr-2 h-5 w-5" />
                Auto Solver
              </CardTitle>
              <CardDescription>Watch the algorithm solve it</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <p>
                Watch as our algorithm automatically solves the water jug puzzle step by step. Learn the optimal
                solution.
              </p>
            </CardContent>
            <CardFooter>
              <Link href="/auto" className="w-full">
                <Button className="w-full bg-sky-600 hover:bg-sky-700">Watch Solution</Button>
              </Link>
            </CardFooter>
          </Card>

          <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-sky-100">
            <CardHeader className="bg-gradient-to-r from-sky-100 to-sky-50 rounded-t-lg">
              <CardTitle className="flex items-center text-sky-700">
                <BookOpen className="mr-2 h-5 w-5" />
                Theory
              </CardTitle>
              <CardDescription>Explore the mathematics and algorithms</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <p>
                Dive into the mathematical foundations, algorithms, and computational complexity behind the water jug
                problem.
              </p>
            </CardContent>
            <CardFooter>
              <Link href="/theory" className="w-full">
                <Button className="w-full bg-sky-600 hover:bg-sky-700">Learn Theory</Button>
              </Link>
            </CardFooter>
          </Card>

          <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-sky-100 lg:col-start-2">
            <CardHeader className="bg-gradient-to-r from-sky-100 to-sky-50 rounded-t-lg">
              <CardTitle className="flex items-center text-sky-700">
                <Info className="mr-2 h-5 w-5" />
                How to Play
              </CardTitle>
              <CardDescription>Learn the rules and strategies</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <p>
                Understand the rules, mechanics, and strategies behind the classic water jug puzzle. Perfect for
                beginners.
              </p>
            </CardContent>
            <CardFooter>
              <Link href="/instructions" className="w-full">
                <Button className="w-full bg-sky-600 hover:bg-sky-700">Read Instructions</Button>
              </Link>
            </CardFooter>
          </Card>
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-sky-700 mb-4">About the Water Jug Puzzle</h2>
          <p className="max-w-3xl mx-auto text-gray-600">
            The water jug puzzle is a classic problem in mathematics and computer science. You have two or more jugs
            with different capacities, and you need to measure a specific amount of water using only these jugs. You can
            fill, empty, and pour water between jugs. This puzzle tests your logical thinking and problem-solving
            abilities.
          </p>
        </div>
      </div>
    </div>
  )
}
