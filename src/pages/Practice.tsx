import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Code, Clock, Trophy } from 'lucide-react'
import { samplePracticeProblems } from '@/data/sampleResources'

export default function Practice() {
  const problems = samplePracticeProblems

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-500'
      case 'medium': return 'bg-yellow-500'
      case 'hard': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-heading text-4xl font-bold">Practice Problems</h1>
          <p className="text-muted-foreground mt-2">Sharpen your coding skills with DSA challenges</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-cyan-500">
          Submit Problem
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Problems</CardTitle>
            <Code className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">150+</div>
            <p className="text-xs text-muted-foreground">Across all categories</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Your Progress</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23/150</div>
            <p className="text-xs text-muted-foreground">15% completion rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Practice Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12.5h</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {problems.map(problem => (
          <Card key={problem.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3">
                    <CardTitle>{problem.title}</CardTitle>
                    <Badge className={`${getDifficultyColor(problem.difficulty)} text-white capitalize`}>
                      {problem.difficulty}
                    </Badge>
                  </div>
                  <CardDescription>
                    <Badge variant="outline">{problem.category}</Badge>
                  </CardDescription>
                </div>
                <Button>Solve</Button>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  )
}
