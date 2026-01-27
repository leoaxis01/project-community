import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { BookOpen, Target, Play, Presentation, HelpCircle, Clock, Users, Star, ArrowLeft, ExternalLink, CheckCircle, FlaskConical, List } from 'lucide-react'
import { dsaComprehensiveSyllabus } from '@/data/dsa-comprehensive-syllabus'
import EnhancedInteractiveQuiz from './EnhancedInteractiveQuiz'
import InteractiveLab from './InteractiveLab'

const DSAContentViewer = () => {
  const [selectedLevel, setSelectedLevel] = useState('beginner')
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null)
  const [selectedResource, setSelectedResource] = useState<{type: string, id: string} | null>(null)
  const [showTOC, setShowTOC] = useState(false)

  // Enhanced data structure with comprehensive syllabus
  const levels = [
    { 
      id: 'beginner', 
      name: '🟢 Beginner', 
      duration: '2-3 months',
      description: 'Build logic, problem-solving mindset, and core data structures',
      topics: [
        {
          id: 'programming-basics',
          name: 'Programming Basics & Big-O',
          description: 'Foundation concepts every programmer must know',
          resources: {
            notes: dsaComprehensiveSyllabus.beginner.programmingBasics.notes,
            quizzes: dsaComprehensiveSyllabus.beginner.programmingBasics.quizzes,
            games: [],
            slides: dsaComprehensiveSyllabus.beginner.programmingBasics.slides,
            help: [],
            labs: dsaComprehensiveSyllabus.beginner.programmingBasics.labs
          }
        },
        {
          id: 'arrays-strings',
          name: 'Arrays & Strings',
          description: 'Master the building blocks of programming',
          resources: {
            notes: dsaComprehensiveSyllabus.beginner.arraysStrings.notes,
            quizzes: dsaComprehensiveSyllabus.beginner.arraysStrings.quizzes,
            games: dsaComprehensiveSyllabus.beginner.arraysStrings.games,
            slides: dsaComprehensiveSyllabus.beginner.arraysStrings.slides,
            help: [],
            labs: dsaComprehensiveSyllabus.beginner.arraysStrings.labs
          }
        },
        {
          id: 'linked-lists',
          name: 'Linked Lists',
          description: 'Dynamic data structures that grow and shrink',
          resources: {
            notes: dsaComprehensiveSyllabus.beginner.linkedLists.notes,
            quizzes: dsaComprehensiveSyllabus.beginner.linkedLists.quizzes,
            games: [],
            slides: dsaComprehensiveSyllabus.beginner.linkedLists.slides,
            help: [],
            labs: dsaComprehensiveSyllabus.beginner.linkedLists.labs
          }
        },
        {
          id: 'stacks-queues',
          name: 'Stacks & Queues',
          description: 'LIFO and FIFO data structures',
          resources: {
            notes: dsaComprehensiveSyllabus.beginner.stacksQueues.notes,
            quizzes: dsaComprehensiveSyllabus.beginner.stacksQueues.quizzes,
            games: [],
            slides: dsaComprehensiveSyllabus.beginner.stacksQueues.slides,
            help: [],
            labs: dsaComprehensiveSyllabus.beginner.stacksQueues.labs
          }
        },
        {
          id: 'basic-sorting-searching',
          name: 'Basic Sorting & Searching',
          description: 'Fundamental algorithms for organizing and finding data',
          resources: {
            notes: dsaComprehensiveSyllabus.beginner.basicSortingSearching.notes,
            quizzes: dsaComprehensiveSyllabus.beginner.basicSortingSearching.quizzes,
            games: [],
            slides: dsaComprehensiveSyllabus.beginner.basicSortingSearching.slides,
            help: [],
            labs: dsaComprehensiveSyllabus.beginner.basicSortingSearching.labs
          }
        },
        {
          id: 'recursion-fundamentals',
          name: 'Recursion Fundamentals',
          description: 'Functions that call themselves to solve problems',
          resources: {
            notes: dsaComprehensiveSyllabus.beginner.recursionFundamentals.notes,
            quizzes: dsaComprehensiveSyllabus.beginner.recursionFundamentals.quizzes,
            games: [],
            slides: dsaComprehensiveSyllabus.beginner.recursionFundamentals.slides,
            help: [],
            labs: dsaComprehensiveSyllabus.beginner.recursionFundamentals.labs
          }
        }
      ]
    },
    { 
      id: 'intermediate', 
      name: '🟡 Intermediate', 
      duration: '3-4 months',
      description: 'Write efficient solutions and handle interview-level problems',
      topics: [
        {
          id: 'hash-maps-sets',
          name: 'Hash Maps & Hash Sets',
          description: 'Lightning-fast lookups and unique collections',
          resources: {
            notes: dsaComprehensiveSyllabus.intermediate.hashMapsAndSets.notes,
            quizzes: [],
            games: [],
            slides: [],
            help: [],
            labs: dsaComprehensiveSyllabus.intermediate.hashMapsAndSets.labs
          }
        },
        {
          id: 'trees-binary-trees',
          name: 'Trees & Binary Trees',
          description: 'Hierarchical data structures',
          resources: {
            notes: dsaComprehensiveSyllabus.intermediate.treesAndBinaryTrees.notes,
            quizzes: [],
            games: [],
            slides: [],
            help: [],
            labs: []
          }
        }
      ]
    },
    { 
      id: 'advanced', 
      name: '🔴 Advanced', 
      duration: '4-6 months',
      description: 'Master complex problems and optimization',
      topics: [
        {
          id: 'dynamic-programming',
          name: 'Dynamic Programming',
          description: 'Optimization through smart problem-solving',
          resources: {
            notes: dsaComprehensiveSyllabus.advanced.dynamicProgramming.notes,
            quizzes: [],
            games: [],
            slides: [],
            help: [],
            labs: []
          }
        }
      ]
    }
  ]

  const resourceTypes = [
    { id: 'notes', name: 'Study Notes', icon: BookOpen, description: 'Comprehensive written materials' },
    { id: 'quizzes', name: 'Interactive Quizzes', icon: Target, description: 'Test your knowledge' },
    { id: 'games', name: 'Learning Games', icon: Play, description: 'Fun interactive experiences' },
    { id: 'slides', name: 'Visual Slides', icon: Presentation, description: 'Visual presentations' },
    { id: 'help', name: 'Quick Reference', icon: HelpCircle, description: 'Cheat sheets and guides' },
    { id: 'labs', name: 'Hands-on Labs', icon: FlaskConical, description: 'Practice coding exercises' }
  ]

  const currentLevel = levels.find(l => l.id === selectedLevel)
  const currentTopic = selectedTopic ? currentLevel?.topics.find(t => t.id === selectedTopic) : null

  const handleBackToTopics = () => {
    setSelectedTopic(null)
    setSelectedResource(null)
  }

  const handleExploreTopic = (topicId: string) => {
    setSelectedTopic(topicId)
    setSelectedResource(null)
  }

  const handleViewResource = (type: string, id: string) => {
    setSelectedResource({ type, id })
  }

  const handleBackToResources = () => {
    setSelectedResource(null)
  }

  // Render resource detail content
  const renderResourceDetail = () => {
    if (!selectedResource || !currentTopic) return null

    const { type, id } = selectedResource
    const resources = currentTopic.resources[type as keyof typeof currentTopic.resources]
    
    if (!Array.isArray(resources)) return null
    
    const resource = resources.find((r: any) => r.id === id)
    if (!resource) return null

    return (
      <div className="space-y-6">
        {/* Back Navigation */}
        <div className="flex items-center gap-4">
          <Button 
            variant="outline" 
            onClick={handleBackToResources}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Resources
          </Button>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {typeof resource === 'object' && resource && 'title' in resource ? (resource as any).title : 'Resource'}
            </h2>
            <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {typeof resource === 'object' && resource && 'duration' in resource ? (resource as any).duration : 'N/A'}
              </span>
              <Badge variant="outline">
                {typeof resource === 'object' && resource && 'difficulty' in resource ? (resource as any).difficulty : 'Beginner'}
              </Badge>
            </div>
          </div>
        </div>

        {/* Resource Content */}
        <div className="space-y-6">
          {type === 'notes' && renderNotesContent(resource)}
          {type === 'quizzes' && renderQuizzesContent(resource)}
          {type === 'games' && renderGamesContent(resource)}
          {type === 'slides' && renderSlidesContent(resource)}
          {type === 'help' && renderHelpContent(resource)}
          {type === 'labs' && renderLabsContent(resource)}
        </div>
      </div>
    )
  }

  // Render different types of content
  const renderNotesContent = (resource: any) => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Introduction</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 leading-relaxed">{resource.content.introduction}</p>
        </CardContent>
      </Card>

      {resource.content.keyPoints && (
        <Card>
          <CardHeader>
            <CardTitle>Key Points</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {resource.content.keyPoints.map((point: string, index: number) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {resource.content.realWorldExamples && (
        <Card>
          <CardHeader>
            <CardTitle>Real-World Examples</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {resource.content.realWorldExamples.map((example: any, index: number) => (
              <div key={index} className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold text-gray-900">{example.scenario}</h4>
                <p className="text-gray-600 mt-1">{example.explanation}</p>
                <code className="block mt-2 p-2 bg-gray-100 rounded text-sm">{example.code}</code>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )

  const renderQuizzesContent = (resource: any) => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Quiz Overview
            <Badge variant="outline">{resource.questions?.length || 0} Questions</Badge>
          </CardTitle>
          <CardDescription>
            Interactive quiz with real-time feedback - no time pressure!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">No Timer</div>
              <div className="text-sm text-gray-600">Take your time</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{resource.difficulty}</div>
              <div className="text-sm text-gray-600">Difficulty Level</div>
            </div>
          </div>
          
          {/* Import and use the enhanced quiz component */}
          <div className="mt-6">
            <EnhancedInteractiveQuiz 
              title={resource?.title || 'Quiz'} 
              questions={resource?.questions || []} 
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderLabsContent = (resource: any) => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Lab Overview
            <Badge variant="outline">{resource.steps?.length || 0} Steps</Badge>
          </CardTitle>
          <CardDescription>
            Hands-on coding practice with step-by-step guidance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">Hands-on</div>
              <div className="text-sm text-gray-600">Practice coding</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{resource.difficulty}</div>
              <div className="text-sm text-gray-600">Difficulty</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">Step-by-step</div>
              <div className="text-sm text-gray-600">Guided learning</div>
            </div>
          </div>
          
          {/* Use the interactive lab component */}
          <div className="mt-6">
            <InteractiveLab 
              title={resource?.title || 'Lab'}
              description={resource?.description || 'Hands-on practice'}
              difficulty={resource?.difficulty || 'Beginner'}
              steps={resource?.steps || []}
              estimatedTime="30-45 minutes"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderSlidesContent = (resource: any) => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Presentation Overview
            <Badge variant="outline">{resource.slideData?.totalSlides || 0} Slides</Badge>
          </CardTitle>
          <CardDescription>Visual learning presentation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">Interactive Slides</h3>
            <p className="text-gray-600 mb-4">Visual presentation with diagrams and examples</p>
            <Button className="w-full">
              Start Presentation
            </Button>
          </div>
        </CardContent>
      </Card>

      {resource.slideData?.slides?.slice(0, 3).map((slide: any, index: number) => (
        <Card key={slide.id} className="border-l-4 border-l-purple-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-sm font-bold">
                {slide.id}
              </span>
              {slide.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {slide.type === 'title' && (
              <div className="text-center py-6">
                <div className="text-4xl mb-2">{slide.visual}</div>
                <h3 className="text-xl font-semibold mb-2">{slide.title}</h3>
                <p className="text-gray-600">{slide.subtitle}</p>
              </div>
            )}
            {slide.type === 'concept' && (
              <div className="space-y-4">
                <p>{slide.content}</p>
                {slide.visual && (
                  <pre className="bg-gray-100 p-4 rounded-lg text-center font-mono text-sm">
                    {slide.visual}
                  </pre>
                )}
                {slide.keyPoint && (
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm font-medium text-blue-800">💡 {slide.keyPoint}</p>
                  </div>
                )}
              </div>
            )}
            {slide.type === 'operations' && (
              <div className="space-y-2">
                {slide.content.map((item: string, i: number) => (
                  <div key={i} className="p-2 bg-gray-50 rounded">{item}</div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      ))}

      {resource.slideData?.slides?.length > 3 && (
        <Card className="text-center">
          <CardContent className="py-6">
            <p className="text-gray-600 mb-4">
              And {resource.slideData.slides.length - 3} more slides...
            </p>
            <Button>View Full Presentation</Button>
          </CardContent>
        </Card>
      )}
    </div>
  )

  const renderGamesContent = (resource: any) => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            🎮 {resource.title}
            <Badge variant="outline">{resource.gameData?.levels?.length || 0} Levels</Badge>
          </CardTitle>
          <CardDescription>{resource.gameData?.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-6">
            <div className="text-6xl mb-4">🎮</div>
            <h3 className="text-xl font-semibold mb-2">Ready to Play?</h3>
            <p className="text-gray-600 mb-4">Learn through interactive challenges and games</p>
            <Button className="w-full">
              Start Game
            </Button>
          </div>
        </CardContent>
      </Card>

      {resource.gameData?.levels?.map((level: any, index: number) => (
        <Card key={level.level} className="border-l-4 border-l-orange-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-sm font-bold">
                {level.level}
              </span>
              {level.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-gray-700">{level.scenario}</p>
              {level.challenge && (
                <div className="p-4 bg-orange-50 rounded-lg">
                  <p className="font-medium text-orange-800">Challenge: {level.challenge}</p>
                  {level.correctAnswer && (
                    <p className="text-sm text-orange-600 mt-2">Answer: {level.correctAnswer}</p>
                  )}
                </div>
              )}
              {level.explanation && (
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm"><strong>Explanation:</strong> {level.explanation}</p>
                </div>
              )}
              <div className="flex items-center justify-between">
                <Badge variant="outline">Level {level.level}</Badge>
                <span className="text-sm text-gray-500">{level.points} points</span>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )

  const renderHelpContent = (resource: any) => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            📚 {resource.title}
          </CardTitle>
          <CardDescription>Quick reference and cheat sheet</CardDescription>
        </CardHeader>
      </Card>

      {resource.content?.commonMethods && (
        <Card>
          <CardHeader>
            <CardTitle>Common Methods</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {resource.content.commonMethods.map((method: any, index: number) => (
                <div key={index} className="border-l-4 border-l-blue-500 pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <code className="font-semibold text-blue-600">{method.method}</code>
                    {method.complexity && (
                      <Badge variant="outline" className="text-xs">{method.complexity}</Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-700 mb-2">{method.description}</p>
                  <code className="text-xs bg-gray-100 p-2 rounded block">{method.example}</code>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {resource.content?.commonMistakes && (
        <Card>
          <CardHeader>
            <CardTitle>Common Mistakes to Avoid</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {resource.content.commonMistakes.map((mistake: any, index: number) => (
                <div key={index} className="border-l-4 border-l-red-500 pl-4">
                  <p className="font-semibold text-red-600 mb-1">❌ {mistake.mistake}</p>
                  <p className="text-sm text-gray-700 mb-2">✅ {mistake.correction}</p>
                  <code className="text-xs bg-gray-100 p-2 rounded block">{mistake.example}</code>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Back to Topics Button */}
      <div className="flex items-center justify-between">
        <Link 
          to="/topics" 
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Topics</span>
        </Link>
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>Topics</span>
          <span>→</span>
          <span className="text-gray-900 font-medium">Data Structures & Algorithms</span>
          {selectedTopic && (
            <>
              <span>→</span>
              <span className="text-gray-900 font-medium">{currentTopic?.name}</span>
            </>
          )}
          {selectedResource && (
            <>
              <span>→</span>
              <span className="text-gray-900 font-medium">Resource Details</span>
            </>
          )}
        </div>
      </div>

      {/* Simple Header */}
      <div className="text-center space-y-4 pb-6 border-b">
        <h1 className="text-4xl font-bold text-gray-900">
          Data Structures & Algorithms
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Comprehensive learning resources organized by difficulty level. 
          Choose your level and explore structured content to master DSA.
        </p>
        <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>All Levels</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>Self-paced</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4" />
            <span>Industry-relevant</span>
          </div>
        </div>
      </div>

      {/* Navigation: Show different content based on state */}
      {selectedResource ? (
        /* Resource Detail View */
        renderResourceDetail()
      ) : !selectedTopic ? (
        <>
          {/* Table of Contents Button */}
          <div className="text-center mb-8">
            <Button 
              onClick={() => setShowTOC(!showTOC)}
              variant="outline"
              size="lg"
              className="flex items-center gap-2"
            >
              <List className="w-5 h-5" />
              {showTOC ? 'Hide' : 'Show'} Complete Syllabus (TOC)
            </Button>
          </div>

          {/* Table of Contents */}
          {showTOC && (
            <div className="mb-12 p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border">
              <h2 className="text-3xl font-bold text-center mb-8">📋 Complete DSA Syllabus</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {Object.entries(dsaComprehensiveSyllabus.tableOfContents).map(([key, level]) => (
                  <Card key={key} className="border-2">
                    <CardHeader>
                      <CardTitle className="text-xl">{level.title}</CardTitle>
                      <CardDescription className="text-base">{level.goal}</CardDescription>
                      <Badge variant="outline" className="w-fit">{level.duration}</Badge>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {level.topics.map((topic, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Simple Level Selection */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Choose Your Learning Level</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {levels.map((level) => (
                <button
                  key={level.id}
                  onClick={() => setSelectedLevel(level.id)}
                  className={`p-6 rounded-lg border-2 text-left transition-all ${
                    selectedLevel === level.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{level.name}</h3>
                  <p className="text-gray-600 mb-3">{level.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">{level.duration}</span>
                    <span className="text-blue-600">{level.topics.length} topics</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Resource Types */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Available Resource Types</h2>
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
              {resourceTypes.map((type) => {
                const Icon = type.icon
                return (
                  <Card key={type.id} className="text-center hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <Icon className="w-8 h-8 mx-auto mb-3 text-blue-600" />
                      <h3 className="font-semibold text-gray-900 mb-2">{type.name}</h3>
                      <p className="text-sm text-gray-600">{type.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Current Level Topics */}
          {currentLevel && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">
                  {currentLevel.name} Level Topics
                </h2>
                <Badge variant="outline" className="text-sm">
                  {currentLevel.duration}
                </Badge>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {currentLevel.topics.map((topic) => (
                  <Card key={topic.id} className="hover:shadow-lg transition-all">
                    <CardHeader>
                      <CardTitle className="text-lg">{topic.name}</CardTitle>
                      <CardDescription>
                        {topic.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="grid grid-cols-5 gap-2 text-xs">
                          {resourceTypes.map((type) => {
                            const count = topic.resources[type.id as keyof typeof topic.resources]?.length || 0
                            return (
                              <div key={type.id} className="text-center p-2 bg-gray-50 rounded">
                                <div className="font-medium">{count}</div>
                                <div className="text-gray-500">{type.name.split(' ')[0]}</div>
                              </div>
                            )
                          })}
                        </div>
                        <Button 
                          className="w-full mt-4"
                          onClick={() => handleExploreTopic(topic.id)}
                        >
                          Explore Resources
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Simple Learning Path */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Recommended Learning Path
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">
                  1
                </div>
                <h3 className="font-medium">Start with Basics</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Arrays, strings, and fundamental algorithms
                </p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">
                  2
                </div>
                <h3 className="font-medium">Build Foundations</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Data structures and common patterns
                </p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 bg-purple-500 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">
                  3
                </div>
                <h3 className="font-medium">Master Advanced</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Complex algorithms and optimization
                </p>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Topic Detail View */
        currentTopic && (
          <div className="space-y-6">
            {/* Back Navigation */}
            <div className="flex items-center gap-4">
              <Button 
                variant="outline" 
                onClick={handleBackToTopics}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Topics
              </Button>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{currentTopic.name}</h2>
                <p className="text-gray-600">{currentTopic.description}</p>
              </div>
            </div>

            {/* Resource Categories */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resourceTypes.map((type) => {
                const Icon = type.icon
                const resources = currentTopic.resources[type.id as keyof typeof currentTopic.resources] || []
                
                return (
                  <Card key={type.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Icon className="w-5 h-5 text-blue-600" />
                        {type.name}
                      </CardTitle>
                      <CardDescription>{type.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {resources.length > 0 ? (
                          resources.map((resource, index) => (
                            <div key={index} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                              <div className="flex items-center justify-between">
                                <div className="flex-1">
                                  <span className="text-sm font-medium block">
                                    {typeof resource === 'string' ? resource : (resource as any)?.title || 'Resource'}
                                  </span>
                                  {typeof resource === 'object' && resource && 'duration' in resource && (
                                    <span className="text-xs text-gray-500">{(resource as any).duration}</span>
                                  )}
                                </div>
                                <Button 
                                  size="sm" 
                                  variant="ghost" 
                                  className="text-xs"
                                  onClick={() => typeof resource === 'object' && resource && 'id' in resource && (resource as any).id ? 
                                    handleViewResource(type.id, (resource as any).id) : null}
                                >
                                  {typeof resource === 'object' && resource && 'id' in resource ? 'View' : 'Access'}
                                </Button>
                              </div>
                            </div>
                          ))
                        ) : (
                          <p className="text-sm text-gray-500 italic">Coming soon...</p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        )
      )}
    </div>
  )
}

export default DSAContentViewer