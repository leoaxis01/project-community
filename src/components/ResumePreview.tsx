import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Download, Edit, Share, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react'

interface ResumePreviewProps {
  template: string
}

export default function ResumePreview({ template }: ResumePreviewProps) {
  const templateNames = {
    modern: 'Modern Professional',
    classic: 'Classic Executive',
    creative: 'Creative Designer',
    minimal: 'Minimal Clean'
  }

  // Sample resume data for preview
  const sampleData = {
    name: 'John Doe',
    title: 'Software Engineer',
    email: 'john.doe@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/johndoe',
    summary: 'Experienced software engineer with 5+ years of expertise in full-stack development, specializing in React, Node.js, and cloud technologies. Passionate about building scalable applications and leading development teams.',
    experience: [
      {
        company: 'Tech Corp',
        position: 'Senior Software Engineer',
        period: '2022 - Present',
        description: '• Led development of microservices architecture serving 1M+ users\n• Improved application performance by 40% through optimization\n• Mentored 3 junior developers and conducted code reviews'
      },
      {
        company: 'StartupXYZ',
        position: 'Full Stack Developer',
        period: '2020 - 2022',
        description: '• Built responsive web applications using React and Node.js\n• Implemented CI/CD pipelines reducing deployment time by 60%\n• Collaborated with design team to improve user experience'
      }
    ],
    education: [
      {
        institution: 'University of California, Berkeley',
        degree: 'Bachelor of Science in Computer Science',
        period: '2016 - 2020',
        gpa: '3.8/4.0'
      }
    ],
    skills: [
      { name: 'JavaScript', level: 'Expert' },
      { name: 'React', level: 'Expert' },
      { name: 'Node.js', level: 'Advanced' },
      { name: 'Python', level: 'Advanced' },
      { name: 'AWS', level: 'Intermediate' },
      { name: 'Docker', level: 'Intermediate' }
    ]
  }

  const getTemplateStyles = () => {
    switch (template) {
      case 'modern':
        return {
          headerBg: 'bg-gradient-to-r from-blue-600 to-cyan-500',
          accentColor: 'text-blue-600',
          borderColor: 'border-blue-200'
        }
      case 'classic':
        return {
          headerBg: 'bg-gray-800',
          accentColor: 'text-gray-800',
          borderColor: 'border-gray-300'
        }
      case 'creative':
        return {
          headerBg: 'bg-gradient-to-r from-purple-600 to-pink-500',
          accentColor: 'text-purple-600',
          borderColor: 'border-purple-200'
        }
      case 'minimal':
        return {
          headerBg: 'bg-gray-900',
          accentColor: 'text-gray-900',
          borderColor: 'border-gray-200'
        }
      default:
        return {
          headerBg: 'bg-blue-600',
          accentColor: 'text-blue-600',
          borderColor: 'border-blue-200'
        }
    }
  }

  const styles = getTemplateStyles()

  return (
    <div className="space-y-6">
      {/* Preview Controls */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold">Resume Preview</h2>
          <p className="text-muted-foreground">
            Template: <Badge variant="secondary">{templateNames[template as keyof typeof templateNames]}</Badge>
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="text-sm text-muted-foreground">100%</span>
          <Button variant="outline" size="sm">
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm">
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Resume Preview */}
      <div className="bg-white shadow-2xl rounded-lg overflow-hidden max-w-4xl mx-auto">
        {/* A4 Paper Simulation */}
        <div className="aspect-[210/297] bg-white p-8 text-sm">
          {/* Header */}
          <div className={`${styles.headerBg} text-white p-6 rounded-lg mb-6`}>
            <h1 className="text-3xl font-bold mb-2">{sampleData.name}</h1>
            <p className="text-xl opacity-90 mb-4">{sampleData.title}</p>
            <div className="flex flex-wrap gap-4 text-sm opacity-90">
              <span>{sampleData.email}</span>
              <span>{sampleData.phone}</span>
              <span>{sampleData.location}</span>
              <span>{sampleData.linkedin}</span>
            </div>
          </div>

          {/* Professional Summary */}
          <section className="mb-6">
            <h2 className={`text-lg font-bold ${styles.accentColor} mb-3 pb-1 border-b-2 ${styles.borderColor}`}>
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">{sampleData.summary}</p>
          </section>

          {/* Experience */}
          <section className="mb-6">
            <h2 className={`text-lg font-bold ${styles.accentColor} mb-3 pb-1 border-b-2 ${styles.borderColor}`}>
              Professional Experience
            </h2>
            <div className="space-y-4">
              {sampleData.experience.map((exp, index) => (
                <div key={index}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                      <p className={`${styles.accentColor} font-medium`}>{exp.company}</p>
                    </div>
                    <span className="text-gray-600 text-sm">{exp.period}</span>
                  </div>
                  <div className="text-gray-700 whitespace-pre-line ml-4">
                    {exp.description}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="mb-6">
            <h2 className={`text-lg font-bold ${styles.accentColor} mb-3 pb-1 border-b-2 ${styles.borderColor}`}>
              Education
            </h2>
            {sampleData.education.map((edu, index) => (
              <div key={index} className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                  <p className={`${styles.accentColor} font-medium`}>{edu.institution}</p>
                  <p className="text-gray-600 text-sm">GPA: {edu.gpa}</p>
                </div>
                <span className="text-gray-600 text-sm">{edu.period}</span>
              </div>
            ))}
          </section>

          {/* Skills */}
          <section>
            <h2 className={`text-lg font-bold ${styles.accentColor} mb-3 pb-1 border-b-2 ${styles.borderColor}`}>
              Technical Skills
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {sampleData.skills.map((skill, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-gray-900">{skill.name}</span>
                  <span className="text-gray-600 text-xs">{skill.level}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center gap-4">
        <Button className="flex items-center gap-2">
          <Download className="w-4 h-4" />
          Download PDF
        </Button>
        <Button variant="outline" className="flex items-center gap-2">
          <Edit className="w-4 h-4" />
          Edit Content
        </Button>
        <Button variant="outline" className="flex items-center gap-2">
          <Share className="w-4 h-4" />
          Share Link
        </Button>
      </div>

      {/* Preview Tips */}
      <Card className="bg-green-50">
        <CardHeader>
          <CardTitle className="text-green-800">Preview Tips</CardTitle>
        </CardHeader>
        <CardContent className="text-green-700">
          <ul className="space-y-2 text-sm">
            <li>• This is a sample preview with placeholder data</li>
            <li>• Your actual resume will use the information you entered</li>
            <li>• The layout will automatically adjust to fit your content</li>
            <li>• Colors and styling will match your selected template</li>
            <li>• Download as PDF to see the final formatting</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}