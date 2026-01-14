import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BookOpen, Code, FolderGit2, MessageSquare, Briefcase, Users, Award, TrendingUp, AlertCircle } from 'lucide-react'
import { isSupabaseConfigured } from '@/lib/supabase'

export default function Home() {
  const supabaseConfigured = isSupabaseConfigured()
  const features = [
    {
      icon: BookOpen,
      title: 'Resource Library',
      description: 'Access notes, labs, presentations, quizzes, and games across various tech topics',
      link: '/resources'
    },
    {
      icon: Code,
      title: 'Practice Problems',
      description: 'Sharpen your coding skills with DSA challenges and timed practice modes',
      link: '/practice'
    },
    {
      icon: FolderGit2,
      title: 'Project Showcase',
      description: 'Explore project ideas, tutorials, and collaborate with peers',
      link: '/projects'
    },
    {
      icon: MessageSquare,
      title: 'Interview Prep',
      description: 'Common questions, mock interviews, and experience sharing',
      link: '/interview'
    },
    {
      icon: Briefcase,
      title: 'Job Board',
      description: 'Curated opportunities for internships and full-time positions',
      link: '/jobs'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Students contribute content with admin approval for quality assurance',
      link: '/dashboard'
    }
  ]

  const stats = [
    { icon: BookOpen, label: 'Resources', value: '500+' },
    { icon: Users, label: 'Students', value: '1000+' },
    { icon: Award, label: 'Contributors', value: '200+' },
    { icon: TrendingUp, label: 'Success Rate', value: '95%' }
  ]

  return (
    <div className="space-y-16">
      {!supabaseConfigured && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg">
          <div className="flex items-start">
            <AlertCircle className="w-5 h-5 text-yellow-400 mt-0.5 mr-3 flex-shrink-0" />
            <div>
              <h3 className="text-sm font-medium text-yellow-800">Supabase Not Configured</h3>
              <p className="text-sm text-yellow-700 mt-1">
                To enable authentication and database features, please set up your Supabase credentials in the <code className="bg-yellow-100 px-1 rounded">.env</code> file. 
                See <Link to="/" className="underline font-medium">SETUP.md</Link> for instructions.
              </p>
            </div>
          </div>
        </div>
      )}

      <section className="text-center space-y-6 py-12">
        <h1 className="font-heading text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
          Learn. Contribute. Grow.
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          A community-driven platform where students are both consumers and contributors of tech education resources
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link to="/resources">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-cyan-500">
              Explore Resources
            </Button>
          </Link>
          <Link to="/login">
            <Button size="lg" variant="outline">
              Get Started
            </Button>
          </Link>
        </div>
      </section>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
          <Link key={feature.title} to={feature.link}>
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-primary/50">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </section>

      <section className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 md:p-12">
        <h2 className="font-heading text-3xl font-bold text-center mb-8">Platform Statistics</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center space-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center mx-auto">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold font-heading">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="text-center space-y-6 py-12">
        <h2 className="font-heading text-3xl font-bold">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8 mt-8">
          <div className="space-y-3">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold">
              1
            </div>
            <h3 className="font-heading text-xl font-semibold">Browse & Learn</h3>
            <p className="text-muted-foreground">Access quality-approved resources across various tech topics</p>
          </div>
          <div className="space-y-3">
            <div className="w-12 h-12 bg-cyan-500 text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold">
              2
            </div>
            <h3 className="font-heading text-xl font-semibold">Contribute Content</h3>
            <p className="text-muted-foreground">Submit your own resources, projects, and solutions</p>
          </div>
          <div className="space-y-3">
            <div className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold">
              3
            </div>
            <h3 className="font-heading text-xl font-semibold">Earn Recognition</h3>
            <p className="text-muted-foreground">Build your profile with badges and leaderboard rankings</p>
          </div>
        </div>
      </section>
    </div>
  )
}
