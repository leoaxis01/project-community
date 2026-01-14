import { useState } from 'react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Trophy, RotateCcw, Zap } from 'lucide-react'

interface GameLevel {
  scenario: string
  options: {
    text: string
    points: number
    feedback: string
    isCorrect: boolean
  }[]
}

interface GameProps {
  title: string
  levels: GameLevel[]
}

export default function InteractiveGame({ title, levels }: GameProps) {
  const [currentLevel, setCurrentLevel] = useState(0)
  const [totalScore, setTotalScore] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [gameOver, setGameOver] = useState(false)

  const handleChoice = (optionIndex: number) => {
    const option = levels[currentLevel].options[optionIndex]
    setSelectedOption(optionIndex)
    setShowFeedback(true)
    setTotalScore(totalScore + option.points)
  }

  const nextLevel = () => {
    if (currentLevel < levels.length - 1) {
      setCurrentLevel(currentLevel + 1)
      setSelectedOption(null)
      setShowFeedback(false)
    } else {
      setGameOver(true)
    }
  }

  const restartGame = () => {
    setCurrentLevel(0)
    setTotalScore(0)
    setSelectedOption(null)
    setShowFeedback(false)
    setGameOver(false)
  }

  const getGameResult = () => {
    const maxScore = levels.reduce((sum, level) => {
      const maxPoints = Math.max(...level.options.map(o => o.points))
      return sum + maxPoints
    }, 0)
    const percentage = (totalScore / maxScore) * 100

    if (percentage >= 90) return { emoji: '👑', title: 'Cloud Architect Legend!', color: 'text-yellow-600' }
    if (percentage >= 70) return { emoji: '🚀', title: 'Senior Cloud Engineer!', color: 'text-blue-600' }
    if (percentage >= 50) return { emoji: '☁️', title: 'Cloud Developer!', color: 'text-cyan-600' }
    return { emoji: '📚', title: 'Keep Learning!', color: 'text-gray-600' }
  }

  if (gameOver) {
    const result = getGameResult()
    return (
      <div className="space-y-6 p-6">
        <div className="text-center space-y-4">
          <div className="text-6xl animate-bounce">{result.emoji}</div>
          <h2 className={`text-3xl font-bold ${result.color}`}>{result.title}</h2>
          <div className="text-5xl font-bold text-primary">
            {totalScore} Points
          </div>
          <p className="text-muted-foreground">
            You completed all {levels.length} levels!
          </p>
        </div>

        <Card className="bg-gradient-to-br from-purple-50 to-pink-50">
          <CardHeader>
            <CardTitle className="text-center">🎮 Game Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {levels.map((level, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg">
                  <span className="font-medium">Level {index + 1}</span>
                  <Badge variant="secondary">
                    {level.options.find((_, i) => i === selectedOption)?.points || 0} pts
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Button onClick={restartGame} className="w-full" size="lg">
          <RotateCcw className="w-5 h-5 mr-2" />
          Play Again
        </Button>
      </div>
    )
  }

  const level = levels[currentLevel]

  return (
    <div className="space-y-6 p-6">
      {/* Game Header */}
      <div className="flex items-center justify-between">
        <Badge variant="outline" className="text-lg px-4 py-2">
          Level {currentLevel + 1}/{levels.length}
        </Badge>
        <div className="flex items-center gap-2 text-lg font-bold">
          <Zap className="w-5 h-5 text-yellow-500" />
          {totalScore} Points
        </div>
      </div>

      {/* Progress */}
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-purple-600 to-pink-500 transition-all duration-300"
          style={{ width: `${((currentLevel + 1) / levels.length) * 100}%` }}
        />
      </div>

      {/* Scenario */}
      <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-white">
        <CardHeader>
          <CardTitle className="text-xl">🎯 Scenario</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg leading-relaxed">{level.scenario}</p>
        </CardContent>
      </Card>

      {/* Options */}
      <div className="space-y-3">
        <p className="font-semibold text-lg">What do you do?</p>
        {level.options.map((option, index) => {
          const isSelected = selectedOption === index
          const showResult = showFeedback && isSelected

          return (
            <button
              key={index}
              onClick={() => !showFeedback && handleChoice(index)}
              disabled={showFeedback}
              className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                showResult && option.isCorrect
                  ? 'border-green-500 bg-green-50'
                  : showResult && !option.isCorrect
                  ? 'border-orange-500 bg-orange-50'
                  : isSelected
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
              } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-medium flex-1">{option.text}</span>
                {showResult && (
                  <Badge className={option.isCorrect ? 'bg-green-600' : 'bg-orange-600'}>
                    +{option.points} pts
                  </Badge>
                )}
              </div>
            </button>
          )
        })}
      </div>

      {/* Feedback */}
      {showFeedback && selectedOption !== null && (
        <Card className="bg-blue-50 border-blue-200 animate-in slide-in-from-bottom">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <div className="text-3xl">
                {levels[currentLevel].options[selectedOption].isCorrect ? '✅' : '💡'}
              </div>
              <div className="flex-1">
                <p className="font-semibold mb-2">
                  {levels[currentLevel].options[selectedOption].isCorrect
                    ? 'Great choice!'
                    : 'Good try!'}
                </p>
                <p className="text-sm">
                  {levels[currentLevel].options[selectedOption].feedback}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Next Button */}
      {showFeedback && (
        <Button onClick={nextLevel} className="w-full" size="lg">
          {currentLevel < levels.length - 1 ? 'Next Level →' : 'See Final Score 🏆'}
        </Button>
      )}
    </div>
  )
}
