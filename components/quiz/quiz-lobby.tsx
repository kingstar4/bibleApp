"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Copy, Check, Crown, Users } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface QuizLobbyProps {
  pin: string
  formData?: any
  nickname?: string
  isPlayer?: boolean
  onBack: () => void
  onReset?: () => void
}

export function QuizLobby({ pin, formData, nickname, isPlayer = false, onBack, onReset }: QuizLobbyProps) {
  const [copied, setCopied] = useState(false)
  const [players, setPlayers] = useState(isPlayer ? 1 : 0)

  // Simulate players joining
  useEffect(() => {
    if (!isPlayer) {
      const interval = setInterval(() => {
        setPlayers((prev) => Math.min(prev + Math.random() > 0.7 ? 1 : 0, 8))
      }, 3000)
      return () => clearInterval(interval)
    }
  }, [isPlayer])

  const handleCopyPin = () => {
    navigator.clipboard.writeText(pin)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gradient-to-b from-background to-background/95">
      <div className="max-w-2xl mx-auto">
        <div className="fade-in-up space-y-6">
          {/* Header */}
          <div>
            <Button variant="ghost" onClick={onBack} className="mb-6 gap-2 hover:bg-muted transition-all">
              <ArrowLeft size={18} />
              Back
            </Button>

            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-2">
              {isPlayer ? `Waiting for Quiz to Start` : `Quiz Lobby`}
            </h1>
            <p className="text-lg text-muted-foreground">
              {isPlayer ? `Get ready, ${nickname}!` : "Share the PIN with your friends"}
            </p>
          </div>

          {/* PIN Card */}
          <Card className="p-8 shadow-lg">
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Quiz PIN</p>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <p className="text-5xl md:text-6xl font-bold text-accent tracking-widest pulse-glow">{pin}</p>
                  </div>
                  {!isPlayer && (
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={handleCopyPin}
                      className="transition-all duration-200 hover:bg-primary/10 bg-transparent"
                    >
                      {copied ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
                    </Button>
                  )}
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users size={18} className="text-primary" />
                    <span className="font-semibold text-foreground">Players in Lobby</span>
                  </div>
                  <Badge className="bg-accent text-accent-foreground text-lg px-4 py-2 animate-pulse">{players}</Badge>
                </div>
              </div>
            </div>
          </Card>

          {/* Quiz Settings */}
          {formData && !isPlayer && (
            <Card className="p-6 bg-muted/50 space-y-4">
              <p className="text-sm font-semibold text-foreground uppercase tracking-wider">Quiz Settings</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Topic</p>
                  <p className="font-semibold text-foreground truncate">{formData.topic}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Difficulty</p>
                  <p className="font-semibold text-foreground capitalize">{formData.difficulty}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Questions</p>
                  <p className="font-semibold text-foreground">{formData.numQuestions}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Time/Question</p>
                  <p className="font-semibold text-foreground">{formData.timeLimit}s</p>
                </div>
              </div>
            </Card>
          )}

          {/* Player Specific Info */}
          {isPlayer && (
            <Card className="p-6 bg-accent/5 border border-accent/20 space-y-4">
              <div className="flex items-center gap-2">
                <Crown size={18} className="text-accent" />
                <p className="text-sm font-semibold text-foreground">Your Status</p>
              </div>
              <p className="text-muted-foreground">Waiting for the host to start the quiz...</p>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            {!isPlayer ? (
              <>
                <Button
                  className="w-full h-12 text-base font-semibold transition-all duration-200 hover:shadow-lg"
                  size="lg"
                >
                  Start Quiz
                </Button>
                <Button
                  variant="outline"
                  className="w-full bg-transparent transition-all duration-200"
                  onClick={onReset}
                >
                  Create Another Quiz
                </Button>
              </>
            ) : (
              <Button variant="outline" className="w-full bg-transparent transition-all duration-200" onClick={onBack}>
                Leave Lobby
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
