import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Badge } from './ui/badge'
import { CheckCircle, XCircle, Lightbulb, RotateCcw } from 'lucide-react'

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  userInput?: boolean
}

interface EnhancedInteractiveQuizProps {
  title: string
  questions: Question[]
}

export default function EnhancedInteractiveQuiz({ title, questions }: EnhancedInteractiveQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [userTextAnswer, setUserTextAnswer] = useState('')
  const [showExplanation, setShowExplanation] = useState(false)
  const [score, setScore] = useState(0)
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>(new Array(questions.length).fill(false))
  const [isComplete, setIsComplete] = useState(false)

  const currentQ = questions[currentQuestion]
  const isLastQuestion = currentQuestion === questions.length - 1

  const handleAnswerSelect = (answerIndex: number) => {
    if (showExplanation) return
    setSelectedAnswer(answerIndex)
  }

  const handleTextAnswerChange = (value: string) => {
    setUserTextAnswer(value)
  }

  const checkAnswer = () => {
    if (showExplanation) return

    let isCorrect = false
    
    if (currentQ.userInput) {
      // For text input questions, check if user's answer matches any of the options
      const userAnswer = userTextAnswer.toLowerCase().trim()
      const correctOption = currentQ.options[currentQ.correctAnswer].toLowerCase().trim()
      isCorrect = userAnswer === correctOption || userAnswer.includes(correctOption.split(' ')[0])
    } else {
      isCorrect = selectedAnswer === currentQ.correctAnswer
    }

    if (isCorrect && !answeredQuestions[currentQuestion]) {
      setScore(score + 1)
    }

    const newAnsweredQuestions = [...answeredQuestions]
    newAnsweredQuestions[currentQuestion] = true
    setAnsweredQuestions(newAnsweredQuestions)
    
    setShowExplanation(true)
  }

  const nextQuestion = () => {
    if (isLastQuestion) {
      setIsComplete(true)
    } else {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setUserTextAnswer('')
      setShowExplanation(false)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setUserTextAnswer('')
    setShowExplanation(false)
    setScore(0)
    setAnsweredQuestions(new Array(questions.length).fill(false))
    setIsComplete(false)
  }

  if (isComplete) {
    const percentage = Math.round((score / questions.length) * 100)
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">🎉 Quiz Complete!</CardTitle>
          <CardDescription>Great job working through the questions!</CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <div className="text-6xl font-bold text-blue-600">{percentage}%</div>
          <div className="text-lg">
            You got <span className="font-bold text-green-600">{score}</span> out of{' '}
            <span className="font-bold">{questions.length}</span> questions correct!
          </div>
          
          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              {percentage >= 80 ? '🌟 Excellent work! You have a strong understanding of the concepts.' :
               percentage >= 60 ? '👍 Good job! Review the explanations to strengthen your knowledge.' :
               '📚 Keep learning! Review the material and try again.'}
            </p>
          </div>

          <Button onClick={resetQuiz} className="flex items-center gap-2">
            <RotateCcw className="w-4 h-4" />
            Try Again
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl">{title}</CardTitle>
          <Badge variant="outline">
            {currentQuestion + 1} / {questions.length}
          </Badge>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          />
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="text-lg font-medium">{currentQ.question}</div>
        
        {currentQ.userInput ? (
          <div className="space-y-4">
            <Input
              placeholder="Type your answer here..."
              value={userTextAnswer}
              onChange={(e) => handleTextAnswerChange(e.target.value)}
              className="text-lg p-4"
              disabled={showExplanation}
            />
            <p className="text-sm text-gray-600">💡 Hint: Think about what you learned in the notes!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={showExplanation}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                  showExplanation
                    ? index === currentQ.correctAnswer
                      ? 'border-green-500 bg-green-50 text-green-800'
                      : selectedAnswer === index
                      ? 'border-red-500 bg-red-50 text-red-800'
                      : 'border-gray-200 bg-gray-50'
                    : selectedAnswer === index
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {showExplanation && index === currentQ.correctAnswer && (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  )}
                  {showExplanation && selectedAnswer === index && index !== currentQ.correctAnswer && (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )}
                </div>
              </button>
            ))}
          </div>
        )}

        {showExplanation && (
          <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
            <div className="flex items-start gap-2">
              <Lightbulb className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <p className="font-medium text-blue-800 mb-1">Explanation:</p>
                <p className="text-blue-700">{currentQ.explanation}</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-600">
            Score: {score} / {questions.length}
          </div>
          
          {!showExplanation ? (
            <Button 
              onClick={checkAnswer}
              disabled={currentQ.userInput ? !userTextAnswer.trim() : selectedAnswer === null}
            >
              Check Answer
            </Button>
          ) : (
            <Button onClick={nextQuestion}>
              {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}