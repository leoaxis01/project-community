import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { topics } from '@/data/topics'
import { Badge } from '@/components/ui/badge'
import { ArrowRight } from 'lucide-react'

export default function TopicsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-4xl font-bold">Browse by Topic</h1>
        <p className="text-muted-foreground mt-2">
          Explore resources organized by technology domains
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {topics.map((topic) => (
          <Link key={topic.id} to={`/resources?topic=${topic.name}`}>
            <Card className="h-full hover:shadow-lg transition-all hover:scale-105 cursor-pointer group">
              <CardHeader>
                <div className={`w-16 h-16 bg-gradient-to-br ${topic.color} rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform`}>
                  {topic.icon}
                </div>
                <CardTitle className="flex items-center justify-between">
                  {topic.name}
                  <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </CardTitle>
                <CardDescription>{topic.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Badge variant="secondary">View Resources</Badge>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-12">
        <h2 className="font-heading text-2xl font-bold mb-6">Popular Topics This Week</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Cloud/AWS</CardTitle>
              <CardDescription>156 resources • 2.3k views</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">AI & ML</CardTitle>
              <CardDescription>142 resources • 1.9k views</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Programming</CardTitle>
              <CardDescription>203 resources • 3.1k views</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  )
}
