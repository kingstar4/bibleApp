"use client"

import { useState } from "react"
import { QuizPlay } from "./quiz-play"
import { QuizResults } from "./quiz-results"

interface QuizContainerProps {
  topic: string
  difficulty: string
  numQuestions: number
  timeLimit: number
  nickname?: string
  onBack: () => void
}

// Mock questions data
const generateMockQuestions = (topic: string, count: number) => {
  const questionBanks: Record<string, any[]> = {
    "Jesus's Teachings": [
      {
        id: 1,
        question: "What did Jesus teach about loving your neighbor?",
        options: ["Love them only if they believe", "Love them as yourself", "Tolerate them", "Avoid them"],
        correctAnswer: 1,
        explanation: "Jesus taught to love your neighbor as yourself, which is one of the greatest commandments.",
      },
      {
        id: 2,
        question: "What is the Golden Rule?",
        options: [
          "Do unto others as you would have them do unto you",
          "The wealthy shall inherit the earth",
          "Money is the root of all good",
          "Seek first the kingdom of gold",
        ],
        correctAnswer: 0,
        explanation:
          "The Golden Rule is found in Matthew 7:12 and teaches treating others the way you want to be treated.",
      },
      {
        id: 3,
        question: "In the Sermon on the Mount, what did Jesus say about peacemakers?",
        options: [
          "They will be punished",
          "They will be called children of God",
          "They will be forgotten",
          "They will become rich",
        ],
        correctAnswer: 1,
        explanation: "Jesus said, 'Blessed are the peacemakers, for they will be called children of God.'",
      },
    ],
    "Old Testament": [
      {
        id: 1,
        question: "Who was the first human created according to the Bible?",
        options: ["Noah", "Adam", "Moses", "Abraham"],
        correctAnswer: 1,
        explanation: "According to Genesis, Adam was the first human created by God.",
      },
      {
        id: 2,
        question: "How many days did God work to create the world?",
        options: ["5 days", "6 days", "7 days", "10 days"],
        correctAnswer: 1,
        explanation: "According to Genesis, God created the world in 6 days and rested on the 7th.",
      },
      {
        id: 3,
        question: "What did God give Moses on Mount Sinai?",
        options: ["The Ten Commandments", "The Torah", "The Ark of Covenant", "The Tablets of Wisdom"],
        correctAnswer: 0,
        explanation: "God gave Moses the Ten Commandments written on two stone tablets.",
      },
    ],
  }

  const baseQuestions = questionBanks[topic] || questionBanks["Jesus's Teachings"]
  const questions = []
  for (let i = 0; i < count; i++) {
    const baseQ = baseQuestions[i % baseQuestions.length]
    questions.push({
      ...baseQ,
      id: i + 1,
    })
  }
  return questions
}

export function QuizContainer({ topic, difficulty, numQuestions, timeLimit, nickname, onBack }: QuizContainerProps) {
  const [started, setStarted] = useState(false)
  const [finished, setFinished] = useState(false)
  const [score, setScore] = useState(0)
  const [timeSpent, setTimeSpent] = useState(0)
  const [startTime, setStartTime] = useState(0)

  const questions = generateMockQuestions(topic, numQuestions)

  const handleFinish = (finalScore: number, totalQuestions: number) => {
    const elapsed = Math.round((Date.now() - startTime) / 1000)
    setTimeSpent(elapsed)
    setScore(finalScore)
    setFinished(true)
  }

  const handleRetry = () => {
    setFinished(false)
    setStarted(false)
    setScore(0)
    setTimeSpent(0)
  }

  if (!started) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-background/95 p-4 md:p-8 flex items-center justify-center">
        <div className="max-w-2xl mx-auto text-center space-y-6 fade-in-up">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold text-primary">Ready to start?</h1>
            <p className="text-lg text-muted-foreground">Test your knowledge on {topic}</p>
          </div>

          <div className="bg-card rounded-lg p-6 space-y-4 border border-border">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Questions</p>
                <p className="text-2xl font-bold text-primary">{numQuestions}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Time Limit</p>
                <p className="text-2xl font-bold text-accent">{timeLimit}s each</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => {
                setStartTime(Date.now())
                setStarted(true)
              }}
              className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
            >
              Start Quiz
            </button>
            <button
              onClick={onBack}
              className="flex-1 px-6 py-3 border border-border rounded-lg font-semibold hover:bg-muted transition-all duration-200"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (finished) {
    return (
      <QuizResults
        score={score}
        totalQuestions={numQuestions}
        topic={topic}
        difficulty={difficulty}
        nickname={nickname}
        timeSpent={timeSpent}
        onRetry={handleRetry}
        onHome={onBack}
      />
    )
  }

  return (
    <QuizPlay
      topic={topic}
      difficulty={difficulty}
      questions={questions}
      timeLimit={timeLimit}
      nickname={nickname}
      onFinish={handleFinish}
    />
  )
}
