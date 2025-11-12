import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface QuizState {
  // Quiz creation
  currentQuizPin: string | null
  currentTopic: string
  currentDifficulty: "easy" | "medium" | "hard"
  currentNumQuestions: number
  currentTimeLimit: number

  // Quiz session
  currentScore: number
  currentQuestionIndex: number
  currentAnswers: (number | null)[]
  currentTimeSpent: number
  isQuizActive: boolean

  // Player info
  playerNickname: string
  playersInLobby: number

  // Actions
  createQuiz: (topic: string, difficulty: string, numQuestions: number, timeLimit: number) => void
  joinQuiz: (pin: string, nickname: string) => void
  startQuiz: () => void
  submitAnswer: (questionIndex: number, answerIndex: number, isCorrect: boolean) => void
  finishQuiz: () => void
  resetQuiz: () => void
  updatePlayerCount: (count: number) => void
  setTimeSpent: (time: number) => void
}

export const useQuizStore = create<QuizState>()(
  persist(
    (set) => ({
      currentQuizPin: null,
      currentTopic: "",
      currentDifficulty: "medium",
      currentNumQuestions: 10,
      currentTimeLimit: 30,
      currentScore: 0,
      currentQuestionIndex: 0,
      currentAnswers: [],
      currentTimeSpent: 0,
      isQuizActive: false,
      playerNickname: "",
      playersInLobby: 0,

      createQuiz: (topic, difficulty, numQuestions, timeLimit) => {
        const pin = Math.random().toString(36).substr(2, 6).toUpperCase()
        set({
          currentQuizPin: pin,
          currentTopic: topic,
          currentDifficulty: difficulty as "easy" | "medium" | "hard",
          currentNumQuestions: numQuestions,
          currentTimeLimit: timeLimit,
          playersInLobby: 1,
        })
      },

      joinQuiz: (pin, nickname) => {
        set({
          currentQuizPin: pin,
          playerNickname: nickname,
          playersInLobby: Math.floor(Math.random() * 4) + 1,
        })
      },

      startQuiz: () => {
        set((state) => ({
          isQuizActive: true,
          currentScore: 0,
          currentQuestionIndex: 0,
          currentAnswers: new Array(state.currentNumQuestions).fill(null),
        }))
      },

      submitAnswer: (questionIndex, answerIndex, isCorrect) => {
        set((state) => {
          const newAnswers = [...state.currentAnswers]
          newAnswers[questionIndex] = answerIndex
          return {
            currentAnswers: newAnswers,
            currentScore: isCorrect ? state.currentScore + 1 : state.currentScore,
          }
        })
      },

      finishQuiz: () => {
        set({
          isQuizActive: false,
        })
      },

      resetQuiz: () => {
        set({
          currentQuizPin: null,
          currentTopic: "",
          currentDifficulty: "medium",
          currentNumQuestions: 10,
          currentTimeLimit: 30,
          currentScore: 0,
          currentQuestionIndex: 0,
          currentAnswers: [],
          currentTimeSpent: 0,
          isQuizActive: false,
          playerNickname: "",
          playersInLobby: 0,
        })
      },

      updatePlayerCount: (count) => {
        set({ playersInLobby: count })
      },

      setTimeSpent: (time) => {
        set({ currentTimeSpent: time })
      },
    }),
    {
      name: "quiz-store",
      partialize: (state) => ({
        // Only persist non-sensitive data
        playerNickname: state.playerNickname,
      }),
    },
  ),
)
