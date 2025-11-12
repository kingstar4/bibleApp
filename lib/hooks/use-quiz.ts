"use client"

import { useState } from "react"
import {
  createQuizSession,
  joinQuizSession,
  submitQuizResults,
  getQuizLeaderboard,
  type QuizSessionData,
  type QuizResult,
} from "@/lib/api/quiz-api"
import { useQuizStore } from "@/lib/stores/quiz-store"

/**
 * Hook for quiz operations
 */
export function useQuiz() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { createQuiz, joinQuiz, submitAnswer, startQuiz, finishQuiz, resetQuiz } = useQuizStore()

  const createSession = async (
    topic: string,
    difficulty: string,
    numQuestions: number,
  ): Promise<QuizSessionData | null> => {
    setIsLoading(true)
    setError(null)

    try {
      const session = await createQuizSession(topic, difficulty, numQuestions)
      createQuiz(topic, difficulty, numQuestions, 30)
      return session
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to create quiz"
      setError(message)
      return null
    } finally {
      setIsLoading(false)
    }
  }

  const joinSession = async (pin: string, nickname: string): Promise<QuizSessionData | null> => {
    setIsLoading(true)
    setError(null)

    try {
      const session = await joinQuizSession(pin, nickname)
      joinQuiz(pin, nickname)
      return session
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to join quiz"
      setError(message)
      return null
    } finally {
      setIsLoading(false)
    }
  }

  const submitResult = async (result: QuizResult) => {
    setIsLoading(true)
    setError(null)

    try {
      return await submitQuizResults(result)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to submit results"
      setError(message)
      return null
    } finally {
      setIsLoading(false)
    }
  }

  const getLeaderboard = async (topic: string) => {
    setIsLoading(true)
    setError(null)

    try {
      return await getQuizLeaderboard(topic)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to get leaderboard"
      setError(message)
      return null
    } finally {
      setIsLoading(false)
    }
  }

  return {
    createSession,
    joinSession,
    submitResult,
    getLeaderboard,
    startQuiz,
    finishQuiz,
    submitAnswer,
    resetQuiz,
    isLoading,
    error,
  }
}
