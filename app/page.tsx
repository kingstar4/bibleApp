"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { SearchSection } from "@/components/search/search-section"
import { QuizHomeSection } from "@/components/quiz/quiz-home-section"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export default function Home() {
  const [activeTab, setActiveTab] = useState<"home" | "search" | "quiz">("home")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-border bg-card">
          <h1 className="text-xl font-bold text-primary">Bible App</h1>
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          {activeTab === "home" && <HomeContent />}
          {activeTab === "search" && <SearchSection />}
          {activeTab === "quiz" && <QuizHomeSection />}
        </div>
      </main>
    </div>
  )
}

function HomeContent() {
  return (
    <div className="p-4 md:p-8 fade-in-up">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-primary">Welcome to Bible App</h1>
          <p className="text-lg text-muted-foreground">Explore scripture and engage with interactive Bible quizzes</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-card rounded-xl p-8 border border-border hover:shadow-lg transition-shadow">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">Search Scripture</h2>
              <p className="text-muted-foreground">
                Find Bible verses by topic, phrase, or story using AI-powered search
              </p>
            </div>
          </div>

          <div className="bg-card rounded-xl p-8 border border-border hover:shadow-lg transition-shadow">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-accent">Quiz Challenge</h2>
              <p className="text-muted-foreground">Create or join multiplayer Bible quizzes with friends</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
