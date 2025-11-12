"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Share2, RotateCcw, Home } from "lucide-react"
import { useState, useEffect } from "react"
import { SuccessAnimation } from "@/components/animations/success-animation"

interface QuizResultsProps {
  score: number
  totalQuestions: number
  topic: string
  difficulty: string
  nickname?: string
  timeSpent: number
  onRetry: () => void
  onHome: () => void
}

export function QuizResults({
  score,
  totalQuestions,
  topic,
  difficulty,
  nickname,
  timeSpent,
  onRetry,
  onHome,
}: QuizResultsProps) {
  const percentage = Math.round((score / totalQuestions) * 100)
  const isPerfect = score === totalQuestions
  const isGood = percentage >= 70
  const isPoor = percentage < 50

  const getGradeMessage = () => {
    if (isPerfect) return { grade: "A+", message: "Outstanding! Perfect score!", color: "text-green-600" }
    if (isGood) return { grade: "A", message: "Great job! Well done!", color: "text-green-600" }
    if (percentage >= 60) return { grade: "B", message: "Good effort! Keep practicing!", color: "text-blue-600" }
    return { grade: "C", message: "Nice try! Study and try again!", color: "text-orange-600" }
  }

  const gradeInfo = getGradeMessage()
  const [showAnimation, setShowAnimation] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowAnimation(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/95 p-4 md:p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="fade-in-up space-y-6">
          {showAnimation && (
            <div className="flex justify-center">
              <SuccessAnimation className="w-32 h-32" />
            </div>
          )}

          {/* Trophy Icon */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 animate-bounce">
              <Trophy size={48} className="text-accent" />
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground">Quiz Complete!</h1>
              <p className="text-lg text-muted-foreground">
                {topic} - {difficulty}
              </p>
            </div>
          </div>

          {/* Main Score Card */}
          <Card className="p-8 shadow-lg bg-gradient-to-br from-card to-card/50 space-y-6">
            <div className="text-center space-y-3">
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Your Score</p>
              <div className="flex items-center justify-center gap-4">
                <div className="text-center">
                  <p className="text-6xl md:text-7xl font-bold text-accent">{score}</p>
                  <p className="text-2xl text-muted-foreground">/ {totalQuestions}</p>
                </div>
                <div className="border-l-2 border-border h-24 flex items-center px-4">
                  <div className="text-center">
                    <p className={`text-5xl font-bold ${gradeInfo.color}`}>{gradeInfo.grade}</p>
                    <p className="text-sm font-semibold text-foreground mt-2">{percentage}%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="bg-muted/50 rounded-lg p-4 text-center">
              <p className={`text-lg font-semibold ${gradeInfo.color}`}>{gradeInfo.message}</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-primary/5 rounded-lg p-4 text-center space-y-2">
                <p className="text-xs text-muted-foreground uppercase">Correct</p>
                <p className="text-2xl font-bold text-primary">{score}</p>
              </div>
              <div className="bg-red-500/5 rounded-lg p-4 text-center space-y-2">
                <p className="text-xs text-muted-foreground uppercase">Wrong</p>
                <p className="text-2xl font-bold text-red-600">{totalQuestions - score}</p>
              </div>
              <div className="bg-accent/5 rounded-lg p-4 text-center space-y-2">
                <p className="text-xs text-muted-foreground uppercase">Time</p>
                <p className="text-2xl font-bold text-accent">{timeSpent}s</p>
              </div>
            </div>

            {nickname && (
              <div className="pt-4 border-t border-border">
                <p className="text-sm text-center text-muted-foreground">
                  Great work, <span className="font-semibold text-foreground">{nickname}</span>!
                </p>
              </div>
            )}
          </Card>

          {/* Achievement Badges */}
          {(isPerfect || isGood) && (
            <Card className="p-6 bg-accent/5 border border-accent/20 space-y-3">
              <p className="text-sm font-semibold text-foreground">Achievements</p>
              <div className="flex flex-wrap gap-2">
                {isPerfect && <Badge className="bg-green-600 hover:bg-green-700 text-white">Perfect Score</Badge>}
                {score >= totalQuestions * 0.9 && !isPerfect && (
                  <Badge className="bg-blue-600 hover:bg-blue-700 text-white">Nearly Perfect</Badge>
                )}
                {timeSpent < totalQuestions * 20 && (
                  <Badge className="bg-purple-600 hover:bg-purple-700 text-white">Speed Racer</Badge>
                )}
              </div>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={onRetry}
              className="w-full h-12 gap-2 font-semibold transition-all duration-200 hover:shadow-lg"
            >
              <RotateCcw size={18} />
              Try Again
            </Button>
            <Button
              onClick={onHome}
              variant="outline"
              className="w-full h-12 gap-2 transition-all duration-200 bg-transparent"
            >
              <Home size={18} />
              Back to Home
            </Button>
            <Button variant="outline" className="w-full h-12 gap-2 transition-all duration-200 bg-transparent">
              <Share2 size={18} />
              Share Results
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
