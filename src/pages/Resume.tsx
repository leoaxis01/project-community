import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FileText, Download, Eye, Edit, Plus, Sparkles, Layout, CheckCircle } from 'lucide-react'
import ResumeBuilder from '@/components/ResumeBuilder'
import ResumeTemplates from '@/components/ResumeTemplates'
import ResumePreview from '@/components/ResumePreview'

export default function Resume() {
  const [activeTab, setActiveTab] = useState('builder')
  const [selectedTemplate, setSelectedTemplate] = useState('modern')

  const features = [
    {
      icon: Layout,
      title: 'Professional Templates',
      description: 'Choose from ATS-friendly templates designed by experts'
    },
    {
      icon: Sparkles,
      title: 'AI-Powered Suggestions',
      description: 'Get intelligent recommendations for content and formatting'
    },
    {
      icon: CheckCircle,
      title: 'ATS Optimization',
      description: 'Ensure your resume passes Applicant Tracking Systems'
    },
    {
      icon: Download,
      title: 'Multiple Formats',
      description: 'Export as PDF, Word, or share with a custom link'
    }
  ]

  const templates = [
    {
      id: 'modern',
      name: 'Modern Professional',
      description: 'Clean, contemporary design perfect for tech roles',
      preview: '/templates/modern-preview.jpg'
    },
    {
      id: 'classic',
      name: 'Classic Executive',
      description: 'Traditional format ideal for corporate positions',
      preview: '/templates/classic-preview.jpg'
    },
    {
      id: 'creative',
      name: 'Creative Designer',
      description: 'Stylish layout for creative and design roles',
      preview: '/templates/creative-preview.jpg'
    },
    {
      id: 'minimal',
      name: 'Minimal Clean',
      description: 'Simple, focused design that highlights content',
      preview: '/templates/minimal-preview.jpg'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="font-heading text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Resume Builder
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Create professional resumes with AI assistance, ATS optimization, and expert templates
        </p>
      </div>

      {/* Features Overview */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature) => (
          <Card key={feature.title} className="text-center hover:shadow-lg transition-shadow">
            <CardHeader className="space-y-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mx-auto">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-lg">{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="builder" className="flex items-center gap-2">
            <Edit className="w-4 h-4" />
            Builder
          </TabsTrigger>
          <TabsTrigger value="templates" className="flex items-center gap-2">
            <Layout className="w-4 h-4" />
            Templates
          </TabsTrigger>
          <TabsTrigger value="preview" className="flex items-center gap-2">
            <Eye className="w-4 h-4" />
            Preview
          </TabsTrigger>
          <TabsTrigger value="export" className="flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </TabsTrigger>
        </TabsList>

        <TabsContent value="builder" className="space-y-6">
          <ResumeBuilder />
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <ResumeTemplates 
            templates={templates}
            selectedTemplate={selectedTemplate}
            onSelectTemplate={setSelectedTemplate}
          />
        </TabsContent>

        <TabsContent value="preview" className="space-y-6">
          <ResumePreview template={selectedTemplate} />
        </TabsContent>

        <TabsContent value="export" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="w-5 h-5" />
                Export Your Resume
              </CardTitle>
              <CardDescription>
                Download your resume in various formats or share it online
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <Button className="flex items-center gap-2 h-12">
                  <FileText className="w-4 h-4" />
                  Download PDF
                </Button>
                <Button variant="outline" className="flex items-center gap-2 h-12">
                  <FileText className="w-4 h-4" />
                  Download Word
                </Button>
                <Button variant="outline" className="flex items-center gap-2 h-12">
                  <Eye className="w-4 h-4" />
                  Share Link
                </Button>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">💡 Pro Tips:</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Use PDF format for most applications</li>
                  <li>• Word format for ATS systems that require it</li>
                  <li>• Share link for online portfolios and LinkedIn</li>
                  <li>• Always proofread before submitting</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Quick Start Guide */}
      <Card className="bg-gradient-to-br from-blue-50 to-purple-50">
        <CardHeader>
          <CardTitle className="text-2xl">Quick Start Guide</CardTitle>
          <CardDescription>Follow these steps to create your perfect resume</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center space-y-3">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto font-bold">
                1
              </div>
              <h4 className="font-semibold">Choose Template</h4>
              <p className="text-sm text-muted-foreground">Select a professional template that matches your industry</p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto font-bold">
                2
              </div>
              <h4 className="font-semibold">Fill Information</h4>
              <p className="text-sm text-muted-foreground">Add your personal details, experience, and skills</p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto font-bold">
                3
              </div>
              <h4 className="font-semibold">AI Optimize</h4>
              <p className="text-sm text-muted-foreground">Use AI suggestions to improve content and formatting</p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-10 h-10 bg-orange-600 text-white rounded-full flex items-center justify-center mx-auto font-bold">
                4
              </div>
              <h4 className="font-semibold">Download & Apply</h4>
              <p className="text-sm text-muted-foreground">Export your resume and start applying to jobs</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}