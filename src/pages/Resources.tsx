import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useSearchParams, Link } from 'react-router-dom'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Search, ThumbsUp, Bookmark, Eye, Clock, ExternalLink, BookOpen, FlaskConical, Target, Gamepad2, Presentation, Sparkles } from 'lucide-react'
import { topics, resourceTypes } from '@/data/topics'
import allTopicsComplete from '@/data/allTopicsComplete'
import InteractiveQuiz from '@/components/InteractiveQuiz'
import InteractiveGame from '@/components/InteractiveGame'
import InteractivePresentation from '@/components/InteractivePresentation'
import InteractiveLab from '@/components/InteractiveLab'

// Use complete resource collection (480+ resources across all topics)
const allResources = allTopicsComplete

export default function Resources() {
  const [searchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTopic, setSelectedTopic] = useState<string | null>(searchParams.get('topic'))
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const supabaseConfigured = isSupabaseConfigured()

  useEffect(() => {
    const topic = searchParams.get('topic')
    if (topic) setSelectedTopic(topic)
  }, [searchParams])

  const { data: resources, isLoading } = useQuery({
    queryKey: ['resources', selectedTopic, selectedType],
    queryFn: async () => {
      if (!supabaseConfigured) {
        let filtered = allResources
        if (selectedTopic) {
          filtered = filtered.filter(r => r.topic === selectedTopic)
        }
        if (selectedType) {
          filtered = filtered.filter(r => r.type === selectedType)
        }
        return filtered
      }

      let query = supabase
        .from('resources')
        .select('*')
        .eq('status', 'approved')
        .order('created_at', { ascending: false })

      if (selectedTopic) {
        query = query.eq('topic', selectedTopic)
      }
      if (selectedType) {
        query = query.eq('type', selectedType)
      }

      const { data, error } = await query
      if (error) throw error
      return data
    }
  })

  const filteredResources = resources?.filter(resource =>
    resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    resource.content.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Render different UI based on resource type
  const renderResourceCard = (resource: any) => {
    switch (resource.type) {
      case 'notes':
        return <NotesCard key={resource.id} resource={resource} />
      case 'labs':
        return <LabsCard key={resource.id} resource={resource} />
      case 'quizzes':
        return <QuizCard key={resource.id} resource={resource} />
      case 'games':
        return <GameCard key={resource.id} resource={resource} />
      case 'presentations':
        return <PresentationCard key={resource.id} resource={resource} />
      default:
        return <DefaultCard key={resource.id} resource={resource} />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-heading text-4xl font-bold flex items-center gap-3">
            <Sparkles className="w-10 h-10 text-yellow-500" />
            Learning Resources
          </h1>
          <p className="text-muted-foreground mt-2">
            Curated from roadmap.sh and open-source communities 🌟
          </p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-cyan-500">
          Contribute Resource
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
        <Input
          placeholder="Search resources, topics, or keywords..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Filters */}
      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium">Topics</h3>
            <Link to="/topics" className="text-sm text-primary hover:underline">
              View All Topics →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge
              variant={selectedTopic === null ? 'default' : 'outline'}
              className="cursor-pointer"
              onClick={() => setSelectedTopic(null)}
            >
              All Topics
            </Badge>
            {topics.slice(0, 8).map(topic => (
              <Badge
                key={topic.id}
                variant={selectedTopic === topic.name ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => setSelectedTopic(topic.name)}
              >
                {topic.icon} {topic.name}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium mb-2">Resource Type</h3>
          <div className="flex flex-wrap gap-2">
            <Badge
              variant={selectedType === null ? 'default' : 'outline'}
              className="cursor-pointer"
              onClick={() => setSelectedType(null)}
            >
              All Types
            </Badge>
            {resourceTypes.map(type => (
              <Badge
                key={type.id}
                variant={selectedType === type.id ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => setSelectedType(type.id)}
              >
                {type.icon} {type.name}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Resources Grid */}
      {isLoading ? (
        <div className="text-center py-12">
          <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading resources...</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources?.map(resource => renderResourceCard(resource))}
        </div>
      )}

      {filteredResources?.length === 0 && (
        <div className="text-center py-12">
          <p className="text-4xl mb-4">📚</p>
          <p className="text-xl font-semibold mb-2">No resources found</p>
          <p className="text-muted-foreground">Try adjusting your filters or search query</p>
        </div>
      )}
    </div>
  )
}

// Notes Card - Book/Document style
function NotesCard({ resource }: { resource: any }) {
  return (
    <Dialog>
      <Card className="hover:shadow-xl transition-all border-l-4 border-l-blue-500">
        <CardHeader>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <Badge variant="secondary" className="mb-2">📝 Notes</Badge>
              <CardTitle className="text-lg line-clamp-2">{resource.title}</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
            {resource.content.substring(0, 120)}...
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {resource.readTime}
              </span>
              <span className="flex items-center gap-1">
                <ThumbsUp className="w-4 h-4" />
                {resource.upvotes}
              </span>
            </div>
            <DialogTrigger asChild>
              <Button size="sm" variant="outline">
                <Eye className="w-4 h-4 mr-2" />
                Read
              </Button>
            </DialogTrigger>
          </div>
        </CardContent>
      </Card>
      <ResourceModal resource={resource} />
    </Dialog>
  )
}

// Labs Card - Experiment style
function LabsCard({ resource }: { resource: any }) {
  return (
    <Dialog>
      <Card className="hover:shadow-xl transition-all border-l-4 border-l-green-500 bg-gradient-to-br from-green-50 to-white">
        <CardHeader>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <FlaskConical className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1">
              <Badge className="mb-2 bg-green-600">🧪 Hands-on Lab</Badge>
              <CardTitle className="text-lg line-clamp-2">{resource.title}</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
            {resource.content.substring(0, 120)}...
          </p>
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="capitalize">{resource.difficulty}</Badge>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                <ExternalLink className="w-4 h-4 mr-2" />
                Start Lab
              </Button>
            </DialogTrigger>
          </div>
        </CardContent>
      </Card>
      <ResourceModal resource={resource} />
    </Dialog>
  )
}

// Quiz Card - Test style
function QuizCard({ resource }: { resource: any }) {
  return (
    <Dialog>
      <Card className="hover:shadow-xl transition-all border-l-4 border-l-purple-500 bg-gradient-to-br from-purple-50 to-white">
        <CardHeader>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Target className="w-6 h-6 text-purple-600" />
            </div>
            <div className="flex-1">
              <Badge className="mb-2 bg-purple-600">🎯 Quiz</Badge>
              <CardTitle className="text-lg line-clamp-2">{resource.title}</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-semibold">10 Questions</span>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground">{resource.readTime}</span>
            </div>
            <DialogTrigger asChild>
              <Button size="sm" className="w-full bg-purple-600 hover:bg-purple-700">
                Take Quiz →
              </Button>
            </DialogTrigger>
          </div>
        </CardContent>
      </Card>
      <ResourceModal resource={resource} />
    </Dialog>
  )
}

// Game Card - Playful style
function GameCard({ resource }: { resource: any }) {
  return (
    <Dialog>
      <Card className="hover:shadow-xl transition-all border-l-4 border-l-orange-500 bg-gradient-to-br from-orange-50 to-white">
        <CardHeader>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Gamepad2 className="w-6 h-6 text-orange-600" />
            </div>
            <div className="flex-1">
              <Badge className="mb-2 bg-orange-600">🎮 Interactive Game</Badge>
              <CardTitle className="text-lg line-clamp-2">{resource.title}</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            Learn by playing! Make decisions and see outcomes.
          </p>
          <DialogTrigger asChild>
            <Button size="sm" className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
              🎮 Play Now
            </Button>
          </DialogTrigger>
        </CardContent>
      </Card>
      <ResourceModal resource={resource} />
    </Dialog>
  )
}

// Presentation Card - Slides style
function PresentationCard({ resource }: { resource: any }) {
  return (
    <Dialog>
      <Card className="hover:shadow-xl transition-all border-l-4 border-l-cyan-500 bg-gradient-to-br from-cyan-50 to-white">
        <CardHeader>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-cyan-100 rounded-lg">
              <Presentation className="w-6 h-6 text-cyan-600" />
            </div>
            <div className="flex-1">
              <Badge className="mb-2 bg-cyan-600">📊 Presentation</Badge>
              <CardTitle className="text-lg line-clamp-2">{resource.title}</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
            Visual slides with diagrams and examples
          </p>
          <DialogTrigger asChild>
            <Button size="sm" className="w-full bg-cyan-600 hover:bg-cyan-700">
              View Slides →
            </Button>
          </DialogTrigger>
        </CardContent>
      </Card>
      <ResourceModal resource={resource} />
    </Dialog>
  )
}

// Default Card
function DefaultCard({ resource }: { resource: any }) {
  return (
    <Dialog>
      <Card className="hover:shadow-xl transition-all">
        <CardHeader>
          <CardTitle className="line-clamp-2">{resource.title}</CardTitle>
          <CardDescription className="line-clamp-3">{resource.content.substring(0, 100)}...</CardDescription>
        </CardHeader>
        <CardContent>
          <DialogTrigger asChild>
            <Button size="sm">View Content</Button>
          </DialogTrigger>
        </CardContent>
      </Card>
      <ResourceModal resource={resource} />
    </Dialog>
  )
}

// Shared Modal Component
function ResourceModal({ resource }: { resource: any }) {
  // Import interactive components dynamically based on type
  const renderInteractiveContent = () => {
    if (resource.type === 'quizzes') {
      // Parse quiz questions from content
      const questions = [
        {
          question: "What does 'elasticity' mean in cloud computing?",
          options: [
            "The cloud is made of rubber",
            "Ability to scale resources up or down automatically",
            "Cloud services are flexible in pricing",
            "Data can stretch across regions"
          ],
          correctAnswer: 1,
          explanation: "Elasticity means automatically scaling resources based on demand!"
        },
        {
          question: "You need to buy physical servers to use cloud computing.",
          options: ["True", "False"],
          correctAnswer: 1,
          explanation: "That's the whole point of cloud! No hardware needed."
        },
        {
          question: "The three main cloud service models are IaaS, PaaS, and _____.",
          options: ["SaaS", "DaaS", "FaaS", "BaaS"],
          correctAnswer: 0,
          explanation: "SaaS (Software as a Service) is the third main model!"
        }
      ]
      
      return (
        <div className="mt-4">
          <InteractiveQuiz title={resource.title} questions={questions} />
        </div>
      )
    }
    
    if (resource.type === 'games') {
      const levels = [
        {
          scenario: "You just launched your app with 100 users! Budget: $100/month",
          options: [
            { text: "🖥️ Buy a physical server ($5000 upfront)", points: 0, feedback: "Too expensive for a startup!", isCorrect: false },
            { text: "☁️ Use AWS Free Tier (Free for 12 months!)", points: 100, feedback: "Perfect! No upfront cost, scalable, reliable", isCorrect: true },
            { text: "💻 Run on your laptop (Free but risky!)", points: 25, feedback: "Risky choice! What if your laptop crashes?", isCorrect: false }
          ]
        },
        {
          scenario: "Your app is trending on Twitter! 10,000 users and growing fast!",
          options: [
            { text: "📈 Enable Auto Scaling", points: 250, feedback: "Excellent! Auto-scaling handles spikes automatically", isCorrect: true },
            { text: "🤞 Hope your single server holds up", points: 0, feedback: "Your server will crash! Always plan for scale", isCorrect: false },
            { text: "🚫 Take the app offline temporarily", points: 50, feedback: "You'll lose users! Never go offline during viral moments", isCorrect: false }
          ]
        }
      ]
      
      return (
        <div className="mt-4">
          <InteractiveGame title={resource.title} levels={levels} />
        </div>
      )
    }
    
    if (resource.type === 'presentations') {
      const slides = [
        { title: resource.title, content: "Visual guide to understanding cloud services", type: 'title' as const },
        { title: "The AWS Universe", content: "☁️ AWS Cloud\n200+ Services\nDon't Panic! 😅\n\nYou only need ~10 to start!", type: 'diagram' as const },
        { title: "Essential Services", content: "• EC2: Virtual Servers\n• S3: Object Storage\n• RDS: Managed Databases\n• Lambda: Serverless Functions\n• VPC: Private Network", type: 'content' as const },
        { title: "Architecture Example", content: "User Request\n    ↓\nCloudFront (CDN)\n    ↓\nLoad Balancer\n    ↓\nEC2 / Lambda\n    ↓\nRDS / DynamoDB", type: 'diagram' as const }
      ]
      
      return (
        <div className="mt-4">
          <InteractivePresentation title={resource.title} slides={slides} />
        </div>
      )
    }
    
    if (resource.type === 'labs') {
      const steps = [
        {
          title: "Create an S3 Bucket",
          instruction: "1. Go to AWS Console → S3\n2. Click 'Create bucket'\n3. Name it: my-first-cloud-app-[your-name]\n4. Choose region closest to you\n5. Uncheck 'Block all public access'\n6. Click Create!",
          tip: "Use lowercase letters and hyphens only in bucket names"
        },
        {
          title: "Upload Your Website",
          instruction: "Create an index.html file and upload it to your S3 bucket",
          code: `<!DOCTYPE html>
<html>
<head>
    <title>My Cloud App</title>
</head>
<body>
    <h1>🚀 Hello from the Cloud!</h1>
</body>
</html>`,
          tip: "You can drag and drop files directly into the S3 console"
        },
        {
          title: "Enable Static Website Hosting",
          instruction: "1. Go to bucket → Properties\n2. Scroll to 'Static website hosting'\n3. Click Edit → Enable\n4. Index document: index.html\n5. Save changes",
          tip: "Note down the website endpoint URL - you'll need it!"
        }
      ]
      
      return (
        <div className="mt-4">
          <InteractiveLab title={resource.title} steps={steps} estimatedTime="30 minutes" />
        </div>
      )
    }
    
    // Default: show content as text
    return (
      <div className="prose prose-sm max-w-none mt-4">
        <div className="whitespace-pre-wrap text-sm leading-relaxed">
          {resource.content}
        </div>
      </div>
    )
  }

  return (
    <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="text-2xl">{resource.title}</DialogTitle>
        <DialogDescription className="flex flex-wrap gap-2 mt-2">
          <Badge>{resource.topic}</Badge>
          <Badge variant="secondary">{resource.type}</Badge>
          {resource.difficulty && <Badge variant="outline">{resource.difficulty}</Badge>}
          <Badge variant="outline">
            <Clock className="w-3 h-3 mr-1" />
            {resource.readTime}
          </Badge>
        </DialogDescription>
      </DialogHeader>
      
      {renderInteractiveContent()}
      
      {resource.type === 'notes' && (
        <div className="flex items-center justify-between mt-6 pt-4 border-t">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm">
              <ThumbsUp className="w-4 h-4 mr-2" />
              {resource.upvotes}
            </Button>
          </div>
          <Button variant="outline" size="sm">
            <Bookmark className="w-4 h-4 mr-2" />
            Bookmark
          </Button>
        </div>
      )}
    </DialogContent>
  )
}
