import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface SavedVerse {
  id: number
  book: string
  chapter: number
  verse: number
  text: string
  explanation: string
  savedAt: Date
}

export interface SearchState {
  savedVerses: SavedVerse[]
  searchHistory: string[]
  lastSearchQuery: string

  // Actions
  addSavedVerse: (verse: Omit<SavedVerse, "savedAt">) => void
  removeSavedVerse: (id: number) => void
  addSearchHistory: (query: string) => void
  clearSearchHistory: () => void
  getSavedVerseCount: () => number
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set, get) => ({
      savedVerses: [],
      searchHistory: [],
      lastSearchQuery: "",

      addSavedVerse: (verse) => {
        set((state) => ({
          savedVerses: [...state.savedVerses, { ...verse, savedAt: new Date() } as SavedVerse],
        }))
      },

      removeSavedVerse: (id) => {
        set((state) => ({
          savedVerses: state.savedVerses.filter((v) => v.id !== id),
        }))
      },

      addSearchHistory: (query) => {
        set((state) => ({
          searchHistory: [query, ...state.searchHistory.filter((q) => q !== query)].slice(0, 10),
          lastSearchQuery: query,
        }))
      },

      clearSearchHistory: () => {
        set({ searchHistory: [] })
      },

      getSavedVerseCount: () => {
        return get().savedVerses.length
      },
    }),
    {
      name: "search-store",
      partialize: (state) => ({
        // Persist saved verses and search history
        savedVerses: state.savedVerses,
        searchHistory: state.searchHistory,
      }),
    },
  ),
)
