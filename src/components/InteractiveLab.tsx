import { useState } from 'react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { CheckCircle, Circle, Play, RotateCcw } from 'lucide-react'

interface LabStep {
  title: string
  instruction: string
  code?: string
  tip?: string
}

interface LabProps {
  title: string
  steps: LabStep[]
  estimatedTime: string
}

export default function InteractiveLab({ title, steps, estimatedTime }: LabProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<boolean[]>(
    new Array(steps.length).fill(false)
  )
  const [labStarted, setLabStarted] = useState(false)

  const markStepComplete = () => {
    const newCompleted = [...completedSteps]
    newCompleted[currentStep] = true
    setCompletedSteps(newCompleted)

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const goToStep = (index: number) => {
    setCurrentStep(index)
  }

  const restartLab = () => {
    setCurrentStep(0)
    setCompletedSteps(new Array(steps.length).fill(false))
    setLabStarted(false)
  }

  const allStepsCompleted = completedSteps.every(step => step)

  if (!labStarted) {
    return (
      <div className="space-y-6 p-6">
        <div className="text-center space-y-4">
          <div className="text-6xl">🧪</div>
          <h2 className="text-3xl font-bold">Ready to Start?</h2>
          <p className="text-muted-foreground text-lg">
            This hands-on lab will guide you through {steps.length} steps
          </p>
          <Badge variant="outline" className="text-lg px-4 py-2">
            ⏱️ Estimated Time: {estimatedTime}
          </Badge>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>What You'll Learn</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {steps.map((step, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Badge variant="secondary">{index + 1}</Badge>
                  <span className="text-sm">{step.title}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Button
          onClick={() => setLabStarted(true)}
          className="w-full"
          size="lg"
        >
          <Play className="w-5 h-5 mr-2" />
          Start Lab
        </Button>
      </div>
    )
  }

  if (allStepsCompleted) {
    return (
      <div className="space-y-6 p-6">
        <div className="text-center space-y-4">
          <div className="text-6xl animate-bounce">🎉</div>
          <h2 className="text-3xl font-bold text-green-600">Lab Completed!</h2>
          <p className="text-lg text-muted-foreground">
            Great job! You've completed all {steps.length} steps.
          </p>
        </div>

        <Card className="bg-gradient-to-br from-green-50 to-emerald-50">
          <CardContent className="pt-6">
            <div className="space-y-2">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 bg-white rounded-lg"
                >
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-medium">{step.title}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Button onClick={restartLab} className="w-full" size="lg">
          <RotateCcw className="w-5 h-5 mr-2" />
          Restart Lab
        </Button>
      </div>
    )
  }

  const step = steps[currentStep]

  return (
    <div className="space-y-6 p-6">
      {/* Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Step {currentStep + 1} of {steps.length}</span>
          <span>{completedSteps.filter(Boolean).length} completed</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-green-600 to-emerald-500 transition-all duration-300"
            style={{
              width: `${(completedSteps.filter(Boolean).length / steps.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Step Navigation */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {steps.map((s, index) => (
          <button
            key={index}
            onClick={() => goToStep(index)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 whitespace-nowrap transition-all ${
              index === currentStep
                ? 'border-green-600 bg-green-50'
                : completedSteps[index]
                ? 'border-green-300 bg-green-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            {completedSteps[index] ? (
              <CheckCircle className="w-4 h-4 text-green-600" />
            ) : (
              <Circle className="w-4 h-4 text-gray-400" />
            )}
            <span className="text-sm font-medium">Step {index + 1}</span>
          </button>
        ))}
      </div>

      {/* Current Step */}
      <Card className="border-2 border-green-200">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <Badge className="mb-2 bg-green-600">Step {currentStep + 1}</Badge>
              <CardTitle className="text-xl">{step.title}</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="prose prose-sm max-w-none">
            <p className="text-base leading-relaxed whitespace-pre-wrap">
              {step.instruction}
            </p>
          </div>

          {step.code && (
            <div className="space-y-2">
              <p className="text-sm font-semibold">Code:</p>
              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto">
                <code className="text-sm">{step.code}</code>
              </pre>
            </div>
          )}

          {step.tip && (
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="pt-4">
                <div className="flex items-start gap-2">
                  <span className="text-xl">💡</span>
                  <div>
                    <p className="font-semibold text-sm mb-1">Pro Tip:</p>
                    <p className="text-sm">{step.tip}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button
          onClick={() => currentStep > 0 && setCurrentStep(currentStep - 1)}
          disabled={currentStep === 0}
          variant="outline"
          className="flex-1"
        >
          ← Previous
        </Button>
        <Button
          onClick={markStepComplete}
          className="flex-1 bg-green-600 hover:bg-green-700"
        >
          {currentStep === steps.length - 1 ? 'Complete Lab ✓' : 'Next Step →'}
        </Button>
      </div>
    </div>
  )
}
