"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { QuizSetup } from "./quiz-setup"
import { QuizJoin } from "./quiz-join"
import { Zap, Users } from "lucide-react"

export function QuizHomeSection() {
  const [mode, setMode] = useState<"home" | "host" | "join" | null>(null)

  if (mode === "host") {
    return <QuizSetup onBack={() => setMode(null)} />
  }

  if (mode === "join") {
    return <QuizJoin onBack={() => setMode(null)} />
  }

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gradient-to-b from-background to-background/95">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="fade-in-up space-y-3">
          <h1 className="text-4xl md:text-5xl font-bold text-primary">Bible Quiz Challenge</h1>
          <p className="text-lg text-muted-foreground">Test your knowledge with multiplayer quizzes</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Host Quiz Card */}
          <Card
            className="p-8 cursor-pointer hover:shadow-2xl hover:border-primary transition-all duration-300 group animate-in fade-in slide-in-from-bottom-4"
            onClick={() => setMode("host")}
            style={{ animationDelay: "0ms" }}
          >
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                <Zap size={32} className="text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-primary">Host Quiz</h2>
              <p className="text-muted-foreground leading-relaxed">
                Create and host a new Bible quiz for your friends. Set the difficulty, number of questions, and time
                limits.
              </p>
              <Button className="w-full mt-4 transition-all duration-200 hover:shadow-lg">Create Quiz</Button>
            </div>
          </Card>

          {/* Join Quiz Card */}
          <Card
            className="p-8 cursor-pointer hover:shadow-2xl hover:border-accent transition-all duration-300 group animate-in fade-in slide-in-from-bottom-4"
            onClick={() => setMode("join")}
            style={{ animationDelay: "100ms" }}
          >
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 group-hover:bg-accent/20 transition-colors duration-300">
                <Users size={32} className="text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-accent">Join Quiz</h2>
              <p className="text-muted-foreground leading-relaxed">
                Join a quiz session with a PIN code. Compete with friends and climb the leaderboard.
              </p>
              <Button className="w-full mt-4 bg-accent hover:bg-accent/90 transition-all duration-200 hover:shadow-lg">
                Join Quiz
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
