import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { topics, topicCategories, getTopicsByCategory } from '@/data/topics'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Clock, BarChart3 } from 'lucide-react'

export default function TopicsPage() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="font-heading text-4xl font-bold">Learning Topics</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Explore our comprehensive collection of topics organized by domain. 
          Each topic includes notes, labs, quizzes, games, and presentations.
        </p>
      </div>

      {/* Topic Categories */}
      {topicCategories.map((category) => {
        const categoryTopics = getTopicsByCategory(category.id)
        
        return (
          <div key={category.id} className="space-y-6">
            <div className="flex items-center gap-3">
              <h2 className="font-heading text-2xl font-bold">{category.name}</h2>
              <Badge variant="secondary" className="text-sm">
                {categoryTopics.length} topics
              </Badge>
            </div>
            <p className="text-muted-foreground text-lg">{category.description}</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {categoryTopics.map((topic) => (
                <Link 
                  key={topic.id} 
                  to={topic.id === 'dsa' ? '/dsa-content' : '/topics'}
                >
                  <Card className="h-full hover:shadow-lg transition-all hover:scale-105 cursor-pointer group">
                    <CardHeader className="space-y-4">
                      <div className={`w-16 h-16 bg-gradient-to-br ${topic.color} rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform`}>
                        {topic.icon}
                      </div>
                      <div className="space-y-2">
                        <CardTitle className="flex items-center justify-between">
                          {topic.name}
                          {topic.id === 'dsa' && (
                            <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">
                              New Content!
                            </Badge>
                          )}
                          <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </CardTitle>
                        <CardDescription className="text-sm leading-relaxed">
                          {topic.description}
                          {topic.id === 'dsa' && (
                            <span className="block mt-2 text-green-600 font-medium">
                              ✨ Interactive learning content available!
                            </span>
                          )}
                        </CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {topic.estimatedHours}h
                        </div>
                        <div className="flex items-center gap-1">
                          <BarChart3 className="w-4 h-4" />
                          {topic.difficulty}
                        </div>
                      </div>
                      <Badge 
                        variant="secondary" 
                        className={`w-full justify-center ${
                          topic.difficulty === 'beginner' ? 'bg-green-100 text-green-800' :
                          topic.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}
                      >
                        {topic.difficulty.charAt(0).toUpperCase() + topic.difficulty.slice(1)} Level
                      </Badge>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )
      })}

      {/* Learning Paths Section */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 mt-16">
        <div className="text-center space-y-4 mb-8">
          <h2 className="font-heading text-3xl font-bold">Recommended Learning Paths</h2>
          <p className="text-muted-foreground text-lg">
            Structured learning journeys for different career goals
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="border-2 border-blue-200 hover:border-blue-400 transition-colors">
            <CardHeader>
              <CardTitle className="text-xl text-blue-700">🚀 Full Stack Developer</CardTitle>
              <CardDescription>Complete web development journey</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div>1. Frontend Development</div>
                <div>2. Backend Development</div>
                <div>3. Database Management</div>
                <div>4. DevOps & Deployment</div>
                <div className="pt-2 text-muted-foreground">~400 hours</div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-200 hover:border-purple-400 transition-colors">
            <CardHeader>
              <CardTitle className="text-xl text-purple-700">🤖 AI/ML Engineer</CardTitle>
              <CardDescription>Machine learning and AI specialization</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div>1. Data Science Fundamentals</div>
                <div>2. AI & Machine Learning</div>
                <div>3. Data Structures & Algorithms</div>
                <div>4. Cloud/AWS for ML</div>
                <div className="pt-2 text-muted-foreground">~320 hours</div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-200 hover:border-green-400 transition-colors">
            <CardHeader>
              <CardTitle className="text-xl text-green-700">📊 Product Manager</CardTitle>
              <CardDescription>Business and product leadership</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div>1. Product Management</div>
                <div>2. Business Analysis</div>
                <div>3. Digital Marketing</div>
                <div>4. Project Management</div>
                <div className="pt-2 text-muted-foreground">~300 hours</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Popular Topics Stats */}
      <div className="mt-12">
        <h2 className="font-heading text-2xl font-bold mb-6">Popular Topics This Week</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-br from-blue-50 to-cyan-50">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                ☁️ Cloud/AWS
                <Badge variant="secondary">Hot</Badge>
              </CardTitle>
              <CardDescription>156 resources • 2.3k views • 89% completion rate</CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-gradient-to-br from-purple-50 to-pink-50">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                🤖 AI & ML
                <Badge variant="secondary">Trending</Badge>
              </CardTitle>
              <CardDescription>142 resources • 1.9k views • 76% completion rate</CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-gradient-to-br from-green-50 to-emerald-50">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                🎨 Frontend
                <Badge variant="secondary">Popular</Badge>
              </CardTitle>
              <CardDescription>203 resources • 3.1k views • 92% completion rate</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  )
}
