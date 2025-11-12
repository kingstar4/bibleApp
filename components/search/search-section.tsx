"use client"

import { useState } from "react"
import { SearchBar } from "./search-bar"
import { SearchResults } from "./search-results"
import { SavedVerses } from "./saved-verses"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { VerseResult } from "./types"

const buildVerseResult = (rawResponse: string, query: string, cached?: boolean): VerseResult => {
  const trimmed = rawResponse.trim()

  const [potentialReference, ...rest] = trimmed.split(" - ")
  const hasReference = rest.length > 0
  const remainder = hasReference ? rest.join(" - ").trim() : trimmed

  const [primaryPassage, ...commentaryParts] = remainder.split(/\n{2,}/)
  const passage = primaryPassage?.trim() ?? trimmed
  const commentary = commentaryParts.join("\n\n").trim()

  return {
    id: Date.now(),
    query,
    reference: hasReference ? potentialReference.trim() : undefined,
    passage: passage || trimmed,
    commentary: commentary || undefined,
    fullResponse: trimmed,
    cached,
  }
}

export function SearchSection() {
  const [results, setResults] = useState<VerseResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [savedVerses, setSavedVerses] = useState<VerseResult[]>([])
  const [activeTab, setActiveTab] = useState("search")
  const [error, setError] = useState<string | null>(null)

  const handleSearch = async (query: string) => {
    setIsLoading(true)
    setError(null)
    setResults([])

    try {
      const response = await fetch("https://amaha-bible.duckdns.org/v1/search_scripture", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
        cache: "no-store",
      })

      if (!response.ok) {
        throw new Error("Unable to fetch scripture")
      }

      const data = await response.json()
      const rawResponse = typeof data?.response === "string" ? data.response : ""

      if (!rawResponse.trim()) {
        throw new Error("Empty response from scripture service")
      }

      const verseResult = buildVerseResult(rawResponse, query, Boolean(data?.cached))
      setResults([verseResult])
    } catch (err) {
      console.error(err)
      setError("Unable to fetch scripture right now. Please try again in a moment.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSaveVerse = (verse: VerseResult) => {
    const alreadySaved = savedVerses.some((saved) => saved.fullResponse === verse.fullResponse)
    if (!alreadySaved) {
      setSavedVerses([...savedVerses, { ...verse, savedAt: new Date() }])
    }
  }

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gradient-to-b from-background to-background/95">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header with animation */}
        <div className="fade-in-up space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold text-primary">Search Scripture</h1>
          <p className="text-lg text-muted-foreground">Find Bible verses by topic, phrase, or story</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-sm grid-cols-2 mb-6">
            <TabsTrigger value="search" className="transition-all duration-200">
              Search
            </TabsTrigger>
            <TabsTrigger value="saved" className="relative transition-all duration-200">
              Saved
              {savedVerses.length > 0 && (
                <span className="ml-2 inline-flex items-center justify-center w-5 h-5 bg-accent text-accent-foreground text-xs rounded-full pulse-glow">
                  {savedVerses.length}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Search Tab */}
          <TabsContent value="search" className="space-y-6 animate-in fade-in duration-300">
            <SearchBar onSearch={handleSearch} isLoading={isLoading} />
            <SearchResults
              results={results}
              isLoading={isLoading}
              onSaveVerse={handleSaveVerse}
              savedVerses={savedVerses}
              error={error}
            />
          </TabsContent>

          {/* Saved Tab */}
          <TabsContent value="saved" className="animate-in fade-in duration-300">
            <SavedVerses
              verses={savedVerses}
              onRemoveVerse={(id) => {
                setSavedVerses(savedVerses.filter((v) => v.id !== id))
              }}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
