"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Users } from "lucide-react"
import { QuizLobby } from "./quiz-lobby"

interface QuizJoinProps {
  onBack: () => void
}

export function QuizJoin({ onBack }: QuizJoinProps) {
  const [nickname, setNickname] = useState("")
  const [pin, setPin] = useState("")
  const [joined, setJoined] = useState(false)

  const handleJoin = () => {
    if (nickname.trim() && pin.trim()) {
      setJoined(true)
    }
  }

  if (joined) {
    return (
      <QuizLobby
        pin={pin}
        nickname={nickname}
        isPlayer={true}
        onBack={() => {
          setJoined(false)
          setNickname("")
          setPin("")
        }}
      />
    )
  }

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gradient-to-b from-background to-background/95">
      <div className="max-w-2xl mx-auto">
        <Button variant="ghost" onClick={onBack} className="mb-8 gap-2 hover:bg-muted transition-all">
          <ArrowLeft size={18} />
          Back
        </Button>

        <div className="fade-in-up space-y-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-3">Join Quiz</h1>
            <p className="text-lg text-muted-foreground">Enter your details to join a quiz session</p>
          </div>

          <Card className="p-8 space-y-6 shadow-lg">
            <div className="space-y-3">
              <label className="text-sm font-semibold text-foreground block">Your Nickname</label>
              <Input
                placeholder="Enter your name"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="transition-all duration-200 border-primary/20 focus:border-primary h-11"
                maxLength={20}
              />
              <p className="text-xs text-muted-foreground">{nickname.length}/20 characters</p>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-foreground block">Quiz PIN</label>
              <Input
                placeholder="Enter 6-digit PIN"
                value={pin}
                onChange={(e) => setPin(e.target.value.toUpperCase())}
                maxLength={6}
                className="transition-all duration-200 border-primary/20 focus:border-primary h-11 text-center text-lg tracking-widest font-semibold"
              />
              <p className="text-xs text-muted-foreground">Ask the host for the PIN code</p>
            </div>

            <Button
              className="w-full h-12 text-base font-semibold transition-all duration-200 hover:shadow-lg"
              size="lg"
              onClick={handleJoin}
              disabled={!nickname.trim() || pin.length !== 6}
            >
              Join Quiz
            </Button>
          </Card>

          {/* Help section */}
          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <div className="flex gap-2 items-start">
              <Users size={18} className="text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-foreground">How it works</p>
                <p className="text-sm text-muted-foreground">
                  Get a PIN from a friend hosting a quiz, enter it here, and wait in the lobby for the quiz to start.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
