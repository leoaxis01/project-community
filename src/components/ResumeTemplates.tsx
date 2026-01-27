import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, Eye, Star, Layout } from 'lucide-react'

interface Template {
  id: string
  name: string
  description: string
  preview: string
}

interface ResumeTemplatesProps {
  templates: Template[]
  selectedTemplate: string
  onSelectTemplate: (templateId: string) => void
}

export default function ResumeTemplates({ templates, selectedTemplate, onSelectTemplate }: ResumeTemplatesProps) {
  const templateDetails = {
    modern: {
      features: ['ATS-Friendly', 'Clean Design', 'Tech-Focused', 'Color Accents'],
      bestFor: ['Software Engineers', 'Data Scientists', 'Product Managers'],
      rating: 4.9,
      downloads: '12.5k'
    },
    classic: {
      features: ['Traditional Layout', 'Professional', 'Conservative', 'Black & White'],
      bestFor: ['Finance', 'Consulting', 'Legal', 'Healthcare'],
      rating: 4.7,
      downloads: '8.2k'
    },
    creative: {
      features: ['Visual Elements', 'Modern Typography', 'Color Scheme', 'Portfolio Ready'],
      bestFor: ['Designers', 'Marketing', 'Creative Roles', 'Startups'],
      rating: 4.8,
      downloads: '6.7k'
    },
    minimal: {
      features: ['Simple Layout', 'Content Focus', 'Easy to Read', 'Versatile'],
      bestFor: ['Any Industry', 'Entry Level', 'Career Change', 'Academic'],
      rating: 4.6,
      downloads: '15.3k'
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Choose Your Template</h2>
        <p className="text-muted-foreground">
          Select a professional template that matches your industry and style
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {templates.map((template) => {
          const details = templateDetails[template.id as keyof typeof templateDetails]
          const isSelected = selectedTemplate === template.id

          return (
            <Card 
              key={template.id} 
              className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                isSelected ? 'ring-2 ring-blue-500 shadow-lg' : ''
              }`}
              onClick={() => onSelectTemplate(template.id)}
            >
              <CardHeader className="space-y-4">
                <div className="relative">
                  {/* Template Preview Placeholder */}
                  <div className="aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                    <div className="text-center space-y-2">
                      <div className="w-16 h-16 bg-white rounded-lg shadow-sm flex items-center justify-center mx-auto">
                        <Eye className="w-8 h-8 text-gray-400" />
                      </div>
                      <p className="text-sm text-gray-500">Template Preview</p>
                    </div>
                  </div>
                  
                  {isSelected && (
                    <div className="absolute top-2 right-2 bg-blue-500 text-white rounded-full p-1">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{template.name}</CardTitle>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      {details.rating}
                    </div>
                  </div>
                  <CardDescription className="text-base">{template.description}</CardDescription>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Features:</h4>
                    <div className="flex flex-wrap gap-1">
                      {details.features.map((feature) => (
                        <Badge key={feature} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm mb-2">Best for:</h4>
                    <p className="text-sm text-muted-foreground">
                      {details.bestFor.join(', ')}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{details.downloads} downloads</span>
                    <span>Free</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button 
                    className="flex-1" 
                    variant={isSelected ? 'default' : 'outline'}
                    onClick={(e) => {
                      e.stopPropagation()
                      onSelectTemplate(template.id)
                    }}
                  >
                    {isSelected ? 'Selected' : 'Select Template'}
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Template Comparison */}
      <Card className="bg-blue-50">
        <CardHeader>
          <CardTitle>Need Help Choosing?</CardTitle>
          <CardDescription>Here's a quick guide to help you select the right template</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold">For Tech Roles:</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• <strong>Modern Professional</strong> - Best overall choice</li>
                <li>• <strong>Minimal Clean</strong> - Safe, versatile option</li>
                <li>• Avoid overly creative designs</li>
                <li>• Focus on ATS compatibility</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold">For Creative Roles:</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• <strong>Creative Designer</strong> - Show your style</li>
                <li>• <strong>Modern Professional</strong> - Professional yet stylish</li>
                <li>• Visual elements can help you stand out</li>
                <li>• Consider your industry's expectations</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Popular Templates */}
      <Card>
        <CardHeader>
          <CardTitle>Most Popular This Month</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 text-white rounded flex items-center justify-center text-sm font-bold">1</div>
                <div>
                  <p className="font-semibold">Minimal Clean</p>
                  <p className="text-sm text-muted-foreground">15.3k downloads</p>
                </div>
              </div>
              <Button size="sm" variant="outline">View</Button>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-600 text-white rounded flex items-center justify-center text-sm font-bold">2</div>
                <div>
                  <p className="font-semibold">Modern Professional</p>
                  <p className="text-sm text-muted-foreground">12.5k downloads</p>
                </div>
              </div>
              <Button size="sm" variant="outline">View</Button>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-orange-600 text-white rounded flex items-center justify-center text-sm font-bold">3</div>
                <div>
                  <p className="font-semibold">Classic Executive</p>
                  <p className="text-sm text-muted-foreground">8.2k downloads</p>
                </div>
              </div>
              <Button size="sm" variant="outline">View</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}