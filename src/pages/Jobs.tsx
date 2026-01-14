import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Briefcase, MapPin, Clock, ExternalLink } from 'lucide-react'
import { sampleJobs } from '@/data/sampleResources'

export default function Jobs() {
  const jobs = sampleJobs

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'internship': return 'bg-green-500'
      case 'full-time': return 'bg-blue-500'
      case 'part-time': return 'bg-yellow-500'
      case 'contract': return 'bg-purple-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-heading text-4xl font-bold">Job Board</h1>
          <p className="text-muted-foreground mt-2">Curated opportunities for students</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-cyan-500">
          Post Opportunity
        </Button>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Jobs</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Internships</CardTitle>
            <Briefcase className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">34</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Full-Time</CardTitle>
            <Briefcase className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Remote</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">52</div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {jobs.map(job => (
          <Card key={job.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-3">
                    <CardTitle>{job.title}</CardTitle>
                    <Badge className={`${getTypeColor(job.type)} text-white capitalize`}>
                      {job.type}
                    </Badge>
                  </div>
                  <CardDescription className="flex flex-wrap items-center gap-4">
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      {job.company}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {job.created_at}
                    </span>
                  </CardDescription>
                  <div className="flex flex-wrap gap-2">
                    {job.requirements.map(req => (
                      <Badge key={req} variant="secondary">{req}</Badge>
                    ))}
                  </div>
                </div>
                <Button>
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Apply
                </Button>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  )
}
