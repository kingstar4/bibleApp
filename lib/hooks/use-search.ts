"use client"

import { useState } from "react"
import { searchVerses, getRelatedVerses, type SearchVerseParams } from "@/lib/api/search-api"
import { useSearchStore } from "@/lib/stores/search-store"

/**
 * Hook for searching Bible verses
 */
export function useSearch() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { addSearchHistory } = useSearchStore()

  const search = async (params: SearchVerseParams) => {
    setIsLoading(true)
    setError(null)

    try {
      const results = await searchVerses(params)
      addSearchHistory(params.query)
      return results
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to search verses"
      setError(message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const getRelated = async (topic: string) => {
    setIsLoading(true)
    setError(null)

    try {
      return await getRelatedVerses(topic)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to get related verses"
      setError(message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  return {
    search,
    getRelated,
    isLoading,
    error,
  }
}
