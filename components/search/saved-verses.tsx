"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { EmptyState } from "@/components/search/empty-state"
import type { VerseResult } from "./types"

interface SavedVersesProps {
  verses: VerseResult[]
  onRemoveVerse: (id: number) => void
}

export function SavedVerses({ verses, onRemoveVerse }: SavedVersesProps) {
  if (verses.length === 0) {
    return <EmptyState />
  }

  return (
    <div className="space-y-4">
      {verses.map((verse, index) => {
        const savedDate =
          verse.savedAt instanceof Date
            ? verse.savedAt
            : verse.savedAt
              ? new Date(verse.savedAt)
              : null

        return (
          <Card
            key={verse.id}
            className="p-6 hover:shadow-xl transition-all duration-300 animate-in fade-in"
            style={{
              animationDelay: `${index * 100}ms`,
              animationFillMode: "both",
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-3">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-semibold">
                  {verse.reference ?? verse.query}
                </div>
                <p className="text-foreground leading-relaxed text-lg italic">
                  {verse.passage || verse.fullResponse}
                </p>
                {verse.commentary && <p className="text-sm text-muted-foreground">{verse.commentary}</p>}
                {savedDate && (
                  <p className="text-xs text-muted-foreground">
                    Saved on{" "}
                    {savedDate.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                  </p>
                )}
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onRemoveVerse(verse.id)}
                className="transition-all duration-200 hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 size={16} />
              </Button>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
