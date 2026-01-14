// Parse quiz content into structured format
export function parseQuizContent(content: string) {
  const questions = []
  const questionBlocks = content.split('### Question')
  
  for (let i = 1; i < questionBlocks.length; i++) {
    const block = questionBlocks[i]
    const lines = block.split('\n').filter(l => l.trim())
    
    const questionText = lines[0].replace(/^\d+:/, '').trim()
    const options: string[] = []
    let correctAnswer = 0
    let explanation = ''
    
    for (let j = 1; j < lines.length; j++) {
      const line = lines[j].trim()
      if (line.startsWith('- ') || line.startsWith('A)') || line.startsWith('B)')) {
        options.push(line.replace(/^[-ABCD)]\s*/, ''))
      } else if (line.startsWith('**Answer**:')) {
        const answerLetter = line.match(/[ABCD]/)?.[0]
        correctAnswer = answerLetter ? answerLetter.charCodeAt(0) - 65 : 0
      } else if (line.startsWith('**Explanation**:')) {
        explanation = line.replace('**Explanation**:', '').trim()
      }
    }
    
    if (options.length > 0) {
      questions.push({ question: questionText, options, correctAnswer, explanation })
    }
  }
  
  return questions
}

// Parse game content into levels
export function parseGameContent(content: string) {
  const levels = []
  const levelBlocks = content.split('### Level')
  
  for (let i = 1; i < levelBlocks.length; i++) {
    const block = levelBlocks[i]
    const lines = block.split('\n').filter(l => l.trim())
    
    const scenario = lines.find(l => l.startsWith('**Scenario**:'))?.replace('**Scenario**:', '').trim() || ''
    const options = []
    
    let currentOption: any = null
    for (const line of lines) {
      if (line.match(/^\d+\./)) {
        if (currentOption) options.push(currentOption)
        currentOption = { text: line.replace(/^\d+\.\s*/, ''), points: 0, feedback: '', isCorrect: false }
      } else if (line.startsWith('**Best Choice**:') && currentOption) {
        currentOption.isCorrect = true
      } else if (line.startsWith('**Why**:') && currentOption) {
        currentOption.feedback = line.replace('**Why**:', '').trim()
      } else if (line.startsWith('**Points Earned**:') && currentOption) {
        const points = parseInt(line.match(/\d+/)?.[0] || '0')
        currentOption.points = points
      }
    }
    if (currentOption) options.push(currentOption)
    
    if (scenario && options.length > 0) {
      levels.push({ scenario, options })
    }
  }
  
  return levels
}

// Parse presentation content into slides
export function parsePresentationContent(content: string) {
  const slides = []
  const slideBlocks = content.split('## Slide')
  
  for (let i = 1; i < slideBlocks.length; i++) {
    const block = slideBlocks[i]
    const lines = block.split('\n')
    const title = lines[0].replace(/^\d+:/, '').trim()
    const content = lines.slice(1).join('\n').trim()
    
    let type: 'title' | 'content' | 'code' | 'diagram' = 'content'
    if (i === 1) type = 'title'
    else if (content.includes('```')) type = 'code'
    else if (content.includes('→') || content.includes('↓')) type = 'diagram'
    
    slides.push({ title, content, type })
  }
  
  return slides
}

// Parse lab content into steps
export function parseLabContent(content: string) {
  const steps = []
  const stepBlocks = content.split('### Step')
  
  for (let i = 1; i < stepBlocks.length; i++) {
    const block = stepBlocks[i]
    const lines = block.split('\n')
    const title = lines[0].replace(/^\d+:/, '').trim()
    
    let instruction = ''
    let code = ''
    let tip = ''
    let inCodeBlock = false
    
    for (let j = 1; j < lines.length; j++) {
      const line = lines[j]
      if (line.includes('```')) {
        inCodeBlock = !inCodeBlock
        continue
      }
      if (inCodeBlock) {
        code += line + '\n'
      } else if (line.startsWith('**Pro Tip**:') || line.startsWith('**Tip**:')) {
        tip = line.replace(/\*\*(Pro )?Tip\*\*:/, '').trim()
      } else if (line.trim()) {
        instruction += line + '\n'
      }
    }
    
    steps.push({
      title,
      instruction: instruction.trim(),
      code: code.trim() || undefined,
      tip: tip || undefined
    })
  }
  
  return steps
}
