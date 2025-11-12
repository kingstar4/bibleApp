export interface VerseResult {
  id: number
  query: string
  reference?: string
  passage?: string
  commentary?: string
  fullResponse: string
  cached?: boolean
  savedAt?: Date
}
