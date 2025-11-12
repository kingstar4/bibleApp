"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, XCircle, Clock } from "lucide-react"

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

interface QuizPlayProps {
  topic: string
  difficulty: string
  questions: Question[]
  timeLimit: number
  nickname?: string
  onFinish: (score: number, totalQuestions: number) => void
}

export function QuizPlay({ topic, difficulty, questions, timeLimit, nickname, onFinish }: QuizPlayProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(timeLimit)
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null))

  const currentQuestion = questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100
  const isLastQuestion = currentQuestionIndex === questions.length - 1

  // Timer effect
  useEffect(() => {
    if (timeRemaining <= 0 && !answered) {
      handleSkipQuestion()
      return
    }

    const timer = setTimeout(() => {
      setTimeRemaining((prev) => prev - 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [timeRemaining, answered])

  // Reset timer for new question
  useEffect(() => {
    setTimeRemaining(timeLimit)
    setSelectedAnswer(null)
    setAnswered(false)
  }, [currentQuestionIndex, timeLimit])

  const handleSelectAnswer = (optionIndex: number) => {
    if (!answered) {
      setSelectedAnswer(optionIndex)
    }
  }

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer
    if (isCorrect) {
      setScore((prev) => prev + 1)
    }

    setAnswers((prev) => {
      const newAnswers = [...prev]
      newAnswers[currentQuestionIndex] = selectedAnswer
      return newAnswers
    })

    setAnswered(true)
  }

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      onFinish(score + (selectedAnswer === currentQuestion.correctAnswer ? 1 : 0), questions.length)
    } else {
      setCurrentQuestionIndex((prev) => prev + 1)
    }
  }

  const handleSkipQuestion = () => {
    if (isLastQuestion) {
      onFinish(score, questions.length)
    } else {
      setCurrentQuestionIndex((prev) => prev + 1)
    }
  }

  const isAnswerCorrect = selectedAnswer === currentQuestion.correctAnswer

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/95 p-4 md:p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="fade-in-up space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-primary">{topic}</h1>
              {nickname && <p className="text-sm text-muted-foreground">Playing as: {nickname}</p>}
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Score</p>
              <p className="text-3xl font-bold text-accent">
                {score}/{questions.length}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-foreground">
                Question {currentQuestionIndex + 1} of {questions.length}
              </span>
              <Badge variant="outline" className="text-xs">
                {difficulty}
              </Badge>
            </div>
            <Progress value={progress} className="h-3" />
          </div>
        </div>

        {/* Question Card */}
        <Card className="p-8 shadow-lg animate-in fade-in">
          <div className="space-y-6">
            {/* Question Text */}
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h2 className="text-xl md:text-2xl font-semibold text-foreground leading-relaxed">
                    {currentQuestion.question}
                  </h2>
                </div>
                <div
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
                    timeRemaining <= 5 ? "bg-red-500/10 text-red-600" : "bg-primary/10 text-primary"
                  } transition-colors duration-300`}
                >
                  <Clock size={18} />
                  <span className="font-semibold text-sm">{timeRemaining}s</span>
                </div>
              </div>
            </div>

            {/* Answer Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedAnswer === index
                const isCorrectOption = index === currentQuestion.correctAnswer
                let optionClass = "border-2 transition-all duration-200 cursor-pointer hover:border-primary/50"

                if (answered) {
                  if (isCorrectOption) {
                    optionClass = "border-2 border-green-500 bg-green-50 dark:bg-green-500/10"
                  } else if (isSelected && !isCorrectOption) {
                    optionClass = "border-2 border-red-500 bg-red-50 dark:bg-red-500/10"
                  } else {
                    optionClass = "border-2 border-border opacity-50"
                  }
                } else if (isSelected) {
                  optionClass = "border-2 border-primary bg-primary/5"
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleSelectAnswer(index)}
                    disabled={answered}
                    className={`w-full p-4 md:p-5 rounded-lg text-left font-medium ${optionClass}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span>{option}</span>
                      {answered && (
                        <>
                          {isCorrectOption && <CheckCircle2 size={20} className="text-green-500 flex-shrink-0" />}
                          {isSelected && !isCorrectOption && (
                            <XCircle size={20} className="text-red-500 flex-shrink-0" />
                          )}
                        </>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Explanation (shown after answer) */}
            {answered && (
              <div
                className={`p-4 rounded-lg ${isAnswerCorrect ? "bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/30" : "bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/30"}`}
              >
                <p className="text-sm font-semibold mb-2">{isAnswerCorrect ? "Correct! ✓" : "Explanation:"}</p>
                <p className="text-sm leading-relaxed text-foreground">{currentQuestion.explanation}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              {!answered ? (
                <>
                  <Button
                    onClick={handleSubmitAnswer}
                    disabled={selectedAnswer === null}
                    className="flex-1 h-12 font-semibold transition-all duration-200 hover:shadow-lg"
                  >
                    Submit Answer
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleSkipQuestion}
                    className="h-12 transition-all duration-200 bg-transparent"
                  >
                    Skip
                  </Button>
                </>
              ) : (
                <Button
                  onClick={handleNextQuestion}
                  className="w-full h-12 font-semibold transition-all duration-200 hover:shadow-lg"
                >
                  {isLastQuestion ? "View Results" : "Next Question"}
                </Button>
              )}
            </div>
          </div>
        </Card>

        {/* Question Indicator Dots */}
        <div className="flex justify-center gap-2 flex-wrap">
          {questions.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentQuestionIndex
                  ? "bg-primary w-8"
                  : index < currentQuestionIndex
                    ? "bg-green-500"
                    : "bg-muted"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
