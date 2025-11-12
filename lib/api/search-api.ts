export interface SearchVerseParams {
  query: string
  limit?: number
}

export interface VerseResult {
  id: number
  book: string
  chapter: number
  verse: number
  text: string
  explanation: string
}

/**
 * Search for Bible verses by topic, phrase, or story
 */
export async function searchVerses(params: SearchVerseParams): Promise<VerseResult[]> {
  try {
    // Simulate API call with mock data
    // In production, this would call a real API endpoint
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const mockResults: VerseResult[] = [
      {
        id: 1,
        book: "John",
        chapter: 3,
        verse: 16,
        text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
        explanation: "This verse expresses God's infinite love and the gift of salvation through Christ.",
      },
      {
        id: 2,
        book: "Proverbs",
        chapter: 3,
        verse: 5,
        text: "Trust in the Lord with all your heart and lean not on your own understanding.",
        explanation: "This verse encourages complete faith and reliance on God's wisdom.",
      },
      {
        id: 3,
        book: "Psalms",
        chapter: 23,
        verse: 1,
        text: "The Lord is my shepherd, I lack nothing.",
        explanation: "A comforting verse about divine care and protection.",
      },
    ]

    return mockResults.filter(
      (verse) =>
        verse.text.toLowerCase().includes(params.query.toLowerCase()) ||
        verse.book.toLowerCase().includes(params.query.toLowerCase()) ||
        verse.explanation.toLowerCase().includes(params.query.toLowerCase()),
    )
  } catch (error) {
    console.error("Error searching verses:", error)
    throw error
  }
}

/**
 * Get related verses based on a topic
 */
export async function getRelatedVerses(topic: string): Promise<VerseResult[]> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const relatedTopics: Record<string, VerseResult[]> = {
      love: [
        {
          id: 1,
          book: "1 John",
          chapter: 4,
          verse: 7,
          text: "Dear friends, let us love one another, for love comes from God.",
          explanation: "A reminder that love is divine in nature.",
        },
      ],
      faith: [
        {
          id: 2,
          book: "Hebrews",
          chapter: 11,
          verse: 1,
          text: "Now faith is confidence in what we hope for and assurance about what we do not see.",
          explanation: "A definition of faith that emphasizes trust and belief.",
        },
      ],
    }

    return relatedTopics[topic.toLowerCase()] || []
  } catch (error) {
    console.error("Error getting related verses:", error)
    throw error
  }
}
