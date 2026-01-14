import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MessageSquare, Calendar, BookOpen } from 'lucide-react'
import { sampleInterviewQuestions } from '@/data/sampleResources'

export default function Interview() {
  const questions = sampleInterviewQuestions

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-heading text-4xl font-bold">Interview Preparation</h1>
          <p className="text-muted-foreground mt-2">Common questions, mock interviews, and tips</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-cyan-500">
          Share Experience
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <MessageSquare className="w-8 h-8 text-blue-600 mb-2" />
            <CardTitle>Interview Questions</CardTitle>
            <CardDescription>Browse 500+ questions by company and role</CardDescription>
          </CardHeader>
        </Card>
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <Calendar className="w-8 h-8 text-cyan-500 mb-2" />
            <CardTitle>Mock Interviews</CardTitle>
            <CardDescription>Schedule peer-to-peer practice sessions</CardDescription>
          </CardHeader>
        </Card>
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <BookOpen className="w-8 h-8 text-orange-500 mb-2" />
            <CardTitle>Tips & Strategies</CardTitle>
            <CardDescription>Learn from successful candidates</CardDescription>
          </CardHeader>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="font-heading text-2xl font-semibold">Recent Questions</h2>
        {questions.map(question => (
          <Card key={question.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <CardTitle className="text-lg">{question.question}</CardTitle>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">{question.company}</Badge>
                    <Badge variant="secondary">{question.role}</Badge>
                    <Badge>{question.category}</Badge>
                  </div>
                </div>
                <Button variant="outline">View Answer</Button>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  )
}
