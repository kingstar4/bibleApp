export interface QuizQuestion {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export interface QuizSessionData {
  pin: string
  topic: string
  difficulty: string
  questions: QuizQuestion[]
  totalPlayers: number
}

export interface QuizResult {
  pin: string
  playerNickname: string
  score: number
  totalQuestions: number
  timeSpent: number
  difficulty: string
}

/**
 * Create a new quiz session
 */
export async function createQuizSession(
  topic: string,
  difficulty: string,
  numQuestions: number,
): Promise<QuizSessionData> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 800))

    const pin = Math.random().toString(36).substr(2, 6).toUpperCase()

    const mockQuestions: QuizQuestion[] = [
      {
        id: 1,
        question: "What is the first book of the Bible?",
        options: ["Exodus", "Genesis", "Leviticus", "Numbers"],
        correctAnswer: 1,
        explanation: "Genesis is the first book and tells of creation.",
      },
      {
        id: 2,
        question: "How many disciples did Jesus have?",
        options: ["10", "11", "12", "13"],
        correctAnswer: 2,
        explanation: "Jesus had twelve apostles, also known as disciples.",
      },
    ]

    return {
      pin,
      topic,
      difficulty,
      questions: mockQuestions.slice(0, numQuestions),
      totalPlayers: 1,
    }
  } catch (error) {
    console.error("Error creating quiz session:", error)
    throw error
  }
}

/**
 * Join an existing quiz session
 */
export async function joinQuizSession(pin: string, nickname: string): Promise<QuizSessionData> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 600))

    return {
      pin,
      topic: "Bible Knowledge",
      difficulty: "medium",
      questions: [],
      totalPlayers: Math.floor(Math.random() * 4) + 1,
    }
  } catch (error) {
    console.error("Error joining quiz session:", error)
    throw error
  }
}

/**
 * Submit quiz results
 */
export async function submitQuizResults(result: QuizResult): Promise<{ success: boolean; rank: number }> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return {
      success: true,
      rank: Math.floor(Math.random() * 100) + 1,
    }
  } catch (error) {
    console.error("Error submitting quiz results:", error)
    throw error
  }
}

/**
 * Get quiz leaderboard
 */
export async function getQuizLeaderboard(topic: string): Promise<QuizResult[]> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 800))

    return [
      {
        pin: "ABC123",
        playerNickname: "BibleScholar",
        score: 10,
        totalQuestions: 10,
        timeSpent: 150,
        difficulty: "hard",
      },
      {
        pin: "ABC123",
        playerNickname: "FaithfulOne",
        score: 9,
        totalQuestions: 10,
        timeSpent: 200,
        difficulty: "medium",
      },
    ]
  } catch (error) {
    console.error("Error getting leaderboard:", error)
    throw error
  }
}
