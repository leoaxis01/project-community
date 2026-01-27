import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BookOpen, Code, FolderGit2, MessageSquare, Briefcase, Users, Award, TrendingUp, AlertCircle, FileText, Star, ArrowRight, CheckCircle, Zap, Target, Globe } from 'lucide-react'
import { isSupabaseConfigured } from '@/lib/supabase'

export default function Home() {
  const supabaseConfigured = isSupabaseConfigured()
  
  const features = [
    {
      icon: BookOpen,
      title: 'Learning Topics',
      description: 'Explore comprehensive topics with notes, quizzes, games, and interactive content',
      link: '/topics',
      color: 'from-blue-600 to-cyan-500'
    },
    {
      icon: FolderGit2,
      title: 'Project Showcase',
      description: 'Explore project ideas, tutorials, and collaborate with peers',
      link: '/projects',
      color: 'from-purple-600 to-violet-500'
    },
    {
      icon: MessageSquare,
      title: 'Interview Prep',
      description: 'Common questions, mock interviews, and experience sharing',
      link: '/interview',
      color: 'from-orange-600 to-red-500'
    },
    {
      icon: Briefcase,
      title: 'Job Board',
      description: 'Curated opportunities for internships and full-time positions',
      link: '/jobs',
      color: 'from-indigo-600 to-blue-500'
    },
    {
      icon: FileText,
      title: 'Resume Builder',
      description: 'Create professional resumes with AI assistance and templates',
      link: '/resume',
      color: 'from-pink-600 to-rose-500'
    }
  ]

  const stats = [
    { icon: BookOpen, label: 'Resources', value: '500+', color: 'text-blue-600' },
    { icon: Users, label: 'Students', value: '1000+', color: 'text-green-600' },
    { icon: Award, label: 'Contributors', value: '200+', color: 'text-purple-600' },
    { icon: TrendingUp, label: 'Success Rate', value: '95%', color: 'text-orange-600' }
  ]

  const benefits = [
    {
      icon: Target,
      title: 'Focused Learning',
      description: 'Curated content aligned with industry requirements'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Learn from peers and contribute your knowledge'
    },
    {
      icon: Zap,
      title: 'Interactive Practice',
      description: 'Hands-on labs, quizzes, and coding challenges'
    },
    {
      icon: Globe,
      title: 'Career Ready',
      description: 'Interview prep, resume building, and job opportunities'
    }
  ]

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Software Engineer at Google',
      content: 'LeoSpot helped me land my dream job! The interview prep and practice problems were invaluable.',
      rating: 5
    },
    {
      name: 'Rahul Kumar',
      role: 'Full Stack Developer',
      content: 'The project showcase gave me ideas for my portfolio. Great community of learners!',
      rating: 5
    },
    {
      name: 'Anita Patel',
      role: 'Data Scientist at Microsoft',
      content: 'Comprehensive resources and the resume builder helped me create a professional profile.',
      rating: 5
    }
  ]

  return (
    <div className="space-y-20">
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

      {/* Hero Section */}
      <section className="text-center space-y-8 py-16">
        <div className="space-y-4">
          <h1 className="font-heading text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
            LeoSpot
          </h1>
          <p className="text-2xl md:text-3xl font-semibold text-gray-700">
            Your One-Stop Learning Platform
          </p>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            🎯 <strong>Prepare. Practice. Play. Perform.</strong><br/>
            A comprehensive platform for students with resources, interviews, projects, resume building, and job opportunities.
          </p>
        </div>
        
        <div className="flex gap-6 justify-center flex-wrap">
          <Link to="/topics">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-lg px-8 py-3">
              Start Learning
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Link to="/resume">
            <Button size="lg" variant="outline" className="text-lg px-8 py-3 border-2">
              Build Resume
            </Button>
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-4xl mx-auto">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center space-y-2">
              <div className={`text-4xl font-bold font-heading ${stat.color}`}>{stat.value}</div>
              <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="font-heading text-4xl font-bold">Everything You Need to Succeed</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From learning resources to career preparation, we've got you covered across 9 specialized domains
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <Link key={feature.title} to={feature.link}>
              <Card className="h-full hover:shadow-xl transition-all duration-300 cursor-pointer border-2 hover:border-primary/50 hover:-translate-y-1 group">
                <CardHeader className="space-y-4">
                  <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50 rounded-3xl p-8 md:p-16">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-heading text-4xl font-bold">Why Choose LeoSpot?</h2>
          <p className="text-xl text-muted-foreground">Built by students, for students</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="text-center space-y-4">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto">
                <benefit.icon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-heading text-xl font-semibold">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="font-heading text-4xl font-bold">How It Works</h2>
          <p className="text-xl text-muted-foreground">Simple steps to accelerate your learning journey</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12">
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-cyan-500 text-white rounded-full flex items-center justify-center mx-auto text-2xl font-bold shadow-lg">
              1
            </div>
            <div className="space-y-3">
              <h3 className="font-heading text-2xl font-semibold">Browse & Learn</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Access quality-approved resources across various tech topics including AI/ML, Cloud, DevOps, and more
              </p>
            </div>
          </div>
          
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-purple-500 text-white rounded-full flex items-center justify-center mx-auto text-2xl font-bold shadow-lg">
              2
            </div>
            <div className="space-y-3">
              <h3 className="font-heading text-2xl font-semibold">Practice & Build</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Solve coding challenges, work on projects, and build your portfolio with guided tutorials
              </p>
            </div>
          </div>
          
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-full flex items-center justify-center mx-auto text-2xl font-bold shadow-lg">
              3
            </div>
            <div className="space-y-3">
              <h3 className="font-heading text-2xl font-semibold">Get Hired</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Prepare for interviews, build professional resumes, and discover job opportunities
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="font-heading text-4xl font-bold">Success Stories</h2>
          <p className="text-xl text-muted-foreground">Hear from students who achieved their goals</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4 p-0">
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground italic leading-relaxed">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 rounded-3xl p-8 md:p-16 text-center text-white">
        <div className="space-y-6">
          <h2 className="font-heading text-4xl md:text-5xl font-bold">Ready to Start Your Journey?</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Join thousands of students who are already learning, practicing, and growing with LeoSpot
          </p>
          <div className="flex gap-6 justify-center flex-wrap">
            <Link to="/login">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                Sign Up Free
              </Button>
            </Link>
            <Link to="/topics">
              <Button size="lg" variant="outline" className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-blue-600">
                Explore Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
