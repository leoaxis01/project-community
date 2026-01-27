import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { CheckCircle, Play, Code, Lightbulb, ArrowRight, AlertCircle } from 'lucide-react'

interface LabStep {
  title: string
  instruction: string
  code?: string
  task: string
  solution: string
  question?: string
  answer?: string
  explanation?: string
  requiresInput?: boolean
  inputType?: 'text' | 'code'
  inputPlaceholder?: string
}

interface InteractiveLabProps {
  title: string
  steps: LabStep[]
  estimatedTime?: string
  description: string
  difficulty: string
}

export default function InteractiveLab({ title, steps, estimatedTime, description, difficulty }: InteractiveLabProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<boolean[]>(new Array(steps.length).fill(false))
  const [userInputs, setUserInputs] = useState<string[]>(new Array(steps.length).fill(''))
  const [showSolution, setShowSolution] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [showValidationError, setShowValidationError] = useState(false)

  const currentLabStep = steps[currentStep]
  const isLastStep = currentStep === steps.length - 1
  const currentUserInput = userInputs[currentStep]

  const handleInputChange = (value: string) => {
    const newInputs = [...userInputs]
    newInputs[currentStep] = value
    setUserInputs(newInputs)
    setShowValidationError(false)
  }

  const validateInput = () => {
    // If step requires input, check if user provided something meaningful
    if (currentLabStep.requiresInput !== false) {
      const input = currentUserInput.trim()
      if (!input || input.length < 3) {
        setShowValidationError(true)
        return false
      }
    }
    return true
  }

  const markStepComplete = () => {
    // Validate user input before allowing completion
    if (!validateInput()) {
      return
    }

    const newCompletedSteps = [...completedSteps]
    newCompletedSteps[currentStep] = true
    setCompletedSteps(newCompletedSteps)
    setShowSolution(true)
    setShowValidationError(false)
  }

  const nextStep = () => {
    if (isLastStep) {
      setIsComplete(true)
    } else {
      setCurrentStep(currentStep + 1)
      setShowSolution(false)
      setShowValidationError(false)
    }
  }

  const resetLab = () => {
    setCurrentStep(0)
    setCompletedSteps(new Array(steps.length).fill(false))
    setUserInputs(new Array(steps.length).fill(''))
    setShowSolution(false)
    setIsComplete(false)
    setShowValidationError(false)
  }

  if (isComplete) {
    const completedCount = completedSteps.filter(Boolean).length
    return (
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">🎉 Lab Complete!</CardTitle>
          <CardDescription>Excellent work! You've completed all the hands-on exercises.</CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <div className="text-6xl">🧪</div>
          <div className="text-lg">
            You completed <span className="font-bold text-green-600">{completedCount}</span> out of{' '}
            <span className="font-bold">{steps.length}</span> lab steps!
          </div>
          
          <div className="p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-green-800">
              🌟 Great job! You now have hands-on experience with these concepts. 
              Try building your own variations to reinforce your learning.
            </p>
          </div>

          {/* Show user's work summary */}
          <div className="text-left max-w-2xl mx-auto">
            <h3 className="font-semibold mb-4">Your Work Summary:</h3>
            <div className="space-y-3">
              {steps.map((step, index) => (
                userInputs[index] && (
                  <div key={index} className="p-3 bg-blue-50 rounded-lg">
                    <div className="font-medium text-blue-800">Step {index + 1}: {step.title}</div>
                    <div className="text-sm text-blue-700 mt-1">Your work: {userInputs[index]}</div>
                  </div>
                )
              ))}
            </div>
          </div>

          <Button onClick={resetLab} className="flex items-center gap-2">
            <Play className="w-4 h-4" />
            Start Over
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl flex items-center gap-2">
              <Code className="w-5 h-5" />
              {title}
            </CardTitle>
            <CardDescription className="mt-2">{description}</CardDescription>
          </div>
          <div className="text-right">
            <Badge variant="outline" className="mb-2">
              Step {currentStep + 1} / {steps.length}
            </Badge>
            {estimatedTime && (
              <div className="text-sm text-gray-600">{estimatedTime}</div>
            )}
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
          <div 
            className="bg-green-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Step Title */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
            {currentStep + 1}
          </div>
          <h3 className="text-xl font-semibold">{currentLabStep.title}</h3>
          {completedSteps[currentStep] && (
            <CheckCircle className="w-6 h-6 text-green-500" />
          )}
        </div>

        {/* Instruction */}
        <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
          <p className="text-blue-800">{currentLabStep.instruction}</p>
        </div>

        {/* Code Block */}
        {currentLabStep.code && (
          <div className="space-y-2">
            <h4 className="font-medium flex items-center gap-2">
              <Code className="w-4 h-4" />
              Code Example:
            </h4>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
              <code>{currentLabStep.code}</code>
            </pre>
          </div>
        )}

        {/* Task */}
        <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
          <h4 className="font-medium text-yellow-800 mb-2">Your Task:</h4>
          <p className="text-yellow-700">{currentLabStep.task}</p>
        </div>

        {/* User Input Section */}
        {!showSolution && (
          <div className="space-y-4">
            <h4 className="font-medium text-gray-800">📝 Your Work:</h4>
            {currentLabStep.inputType === 'code' ? (
              <Textarea
                placeholder={currentLabStep.inputPlaceholder || "Write your code here..."}
                value={currentUserInput}
                onChange={(e) => handleInputChange(e.target.value)}
                className="min-h-[120px] font-mono text-sm"
                disabled={showSolution}
              />
            ) : (
              <Input
                placeholder={currentLabStep.inputPlaceholder || "Type your answer here..."}
                value={currentUserInput}
                onChange={(e) => handleInputChange(e.target.value)}
                disabled={showSolution}
              />
            )}
            
            {showValidationError && (
              <div className="flex items-center gap-2 text-red-600 text-sm">
                <AlertCircle className="w-4 h-4" />
                Please provide your work before marking as complete. Show us what you learned!
              </div>
            )}
            
            <div className="text-sm text-gray-600">
              💡 <strong>Tip:</strong> Actually try the exercise! Type your code or answer above to show your understanding.
            </div>
          </div>
        )}

        {/* Question (if exists) */}
        {currentLabStep.question && (
          <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
            <h4 className="font-medium text-purple-800 mb-2">Question:</h4>
            <p className="text-purple-700">{currentLabStep.question}</p>
          </div>
        )}

        {/* Solution */}
        {showSolution && (
          <div className="space-y-4">
            {/* Show user's work */}
            <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
              <h4 className="font-medium text-green-800 mb-2">✅ Your Work:</h4>
              <div className="bg-white p-3 rounded border">
                <code className="text-sm">{currentUserInput}</code>
              </div>
            </div>
            
            {/* Show solution */}
            <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <div className="flex items-start gap-2">
                <Lightbulb className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-blue-800 mb-2">Solution & Explanation:</h4>
                  <p className="text-blue-700 mb-2">{currentLabStep.solution}</p>
                  {currentLabStep.answer && (
                    <p className="text-blue-700"><strong>Expected Answer:</strong> {currentLabStep.answer}</p>
                  )}
                  {currentLabStep.explanation && (
                    <p className="text-blue-700 mt-2">{currentLabStep.explanation}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-4">
          <div className="text-sm text-gray-600">
            Completed: {completedSteps.filter(Boolean).length} / {steps.length}
          </div>
          
          <div className="flex gap-3">
            {!showSolution ? (
              <Button 
                onClick={markStepComplete} 
                className="flex items-center gap-2"
                disabled={currentLabStep.requiresInput !== false && !currentUserInput.trim()}
              >
                <CheckCircle className="w-4 h-4" />
                Submit & Continue
              </Button>
            ) : (
              <Button onClick={nextStep} className="flex items-center gap-2">
                {isLastStep ? 'Finish Lab' : 'Next Step'}
                {!isLastStep && <ArrowRight className="w-4 h-4" />}
              </Button>
            )}
          </div>
        </div>

        {/* Step Navigation */}
        <div className="flex justify-center space-x-2 pt-4 border-t">
          {steps.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentStep(index)
                setShowSolution(completedSteps[index])
                setShowValidationError(false)
              }}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentStep
                  ? 'bg-blue-600'
                  : completedSteps[index]
                  ? 'bg-green-500'
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}