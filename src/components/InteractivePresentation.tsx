import { useState } from 'react'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { Badge } from './ui/badge'
import { ChevronLeft, ChevronRight, Home } from 'lucide-react'

interface Slide {
  title: string
  content: string
  type?: 'title' | 'content' | 'code' | 'diagram'
}

interface PresentationProps {
  title: string
  slides: Slide[]
}

export default function InteractivePresentation({ title, slides }: PresentationProps) {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const slide = slides[currentSlide]

  return (
    <div className="space-y-4 p-6">
      {/* Slide Counter */}
      <div className="flex items-center justify-between">
        <Badge variant="outline" className="text-sm">
          Slide {currentSlide + 1} / {slides.length}
        </Badge>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCurrentSlide(0)}
        >
          <Home className="w-4 h-4 mr-2" />
          Start
        </Button>
      </div>

      {/* Main Slide */}
      <Card className="min-h-[400px] bg-gradient-to-br from-cyan-50 to-blue-50 border-2 border-cyan-200">
        <CardContent className="p-8 h-full flex flex-col justify-center">
          {slide.type === 'title' ? (
            <div className="text-center space-y-4">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                {slide.title}
              </h1>
              <p className="text-xl text-muted-foreground">{slide.content}</p>
            </div>
          ) : slide.type === 'code' ? (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">{slide.title}</h2>
              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto">
                <code className="text-sm">{slide.content}</code>
              </pre>
            </div>
          ) : slide.type === 'diagram' ? (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-center">{slide.title}</h2>
              <div className="bg-white p-6 rounded-lg">
                <pre className="text-center font-mono text-sm whitespace-pre">
                  {slide.content}
                </pre>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">{slide.title}</h2>
              <div className="prose prose-sm max-w-none">
                <div className="whitespace-pre-wrap text-base leading-relaxed">
                  {slide.content}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-4">
        <Button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          variant="outline"
          size="lg"
        >
          <ChevronLeft className="w-5 h-5 mr-2" />
          Previous
        </Button>

        <div className="flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide
                  ? 'bg-blue-600 w-8'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        <Button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          size="lg"
        >
          Next
          <ChevronRight className="w-5 h-5 ml-2" />
        </Button>
      </div>

      {/* Slide Thumbnails */}
      <div className="grid grid-cols-5 gap-2 pt-4 border-t">
        {slides.map((s, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`p-2 text-xs text-left rounded border-2 transition-all ${
              index === currentSlide
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 hover:border-blue-300'
            }`}
          >
            <div className="font-semibold truncate">{index + 1}. {s.title}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
