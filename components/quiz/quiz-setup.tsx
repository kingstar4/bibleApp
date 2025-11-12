"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import { QuizLobby } from "./quiz-lobby"

interface QuizSetupProps {
  onBack: () => void
}

export function QuizSetup({ onBack }: QuizSetupProps) {
  const [formData, setFormData] = useState({
    topic: "",
    difficulty: "medium" as const,
    numQuestions: 10,
    timeLimit: 30,
  })
  const [pin, setPin] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const handleCreate = () => {
    const newPin = Math.random().toString(36).substr(2, 6).toUpperCase()
    setPin(newPin)
  }

  const handleCopyPin = () => {
    navigator.clipboard.writeText(pin!)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (pin) {
    return (
      <QuizLobby
        pin={pin}
        formData={formData}
        onBack={onBack}
        onReset={() => {
          setPin(null)
          setFormData({ topic: "", difficulty: "medium", numQuestions: 10, timeLimit: 30 })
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
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-3">Create Quiz</h1>
            <p className="text-lg text-muted-foreground">Set up your Bible quiz parameters</p>
          </div>

          <Card className="p-8 space-y-6 shadow-lg">
            <div className="space-y-3">
              <label className="text-sm font-semibold text-foreground block">Quiz Topic</label>
              <Input
                placeholder="e.g., Jesus's Teachings, Old Testament"
                value={formData.topic}
                onChange={(e) => handleInputChange("topic", e.target.value)}
                className="transition-all duration-200 border-primary/20 focus:border-primary h-11"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-sm font-semibold text-foreground block">Difficulty Level</label>
                <select
                  value={formData.difficulty}
                  onChange={(e) => handleInputChange("difficulty", e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground transition-all duration-200 hover:border-primary focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-semibold text-foreground block">Number of Questions</label>
                <Input
                  type="number"
                  min="5"
                  max="50"
                  value={formData.numQuestions}
                  onChange={(e) => handleInputChange("numQuestions", Number.parseInt(e.target.value))}
                  className="transition-all duration-200 border-primary/20 focus:border-primary h-11"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-foreground block">Seconds per Question</label>
              <Input
                type="number"
                min="10"
                max="120"
                value={formData.timeLimit}
                onChange={(e) => handleInputChange("timeLimit", Number.parseInt(e.target.value))}
                className="transition-all duration-200 border-primary/20 focus:border-primary h-11"
              />
            </div>

            <Button
              className="w-full h-12 text-base font-semibold transition-all duration-200 hover:shadow-lg"
              size="lg"
              onClick={handleCreate}
              disabled={!formData.topic.trim()}
            >
              Create Quiz
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
