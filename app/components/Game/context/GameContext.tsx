import { createContext } from 'react'

import { type AxisKey } from '~/data/axes'

export type PuzzleItem = {
  id: string
  label: string
  value: number
  valueLabel: string
  note: string
}

export type SortPuzzle = {
  name: string
  catalogSlug: string
  number: number
  date: string
  axis: AxisKey
  explanation: string
  items: PuzzleItem[]
}

export type FeedbackKind = 'exact' | 'close' | 'far'
export type GameStatus = 'playing' | 'won' | 'lost' | 'revealed'
export type MoveDirection = -1 | 1

export type ItemFeedback = {
  itemId: string
  kind: FeedbackKind
  guessIndex: number
  correctIndex: number
  distance: number
}

export type GuessSummary = {
  exact: number
  close: number
  far: number
  pairs: number
}

export type GuessResult = {
  order: string[]
  feedback: Record<string, ItemFeedback>
  pairAfterItemIds: string[]
  summary: GuessSummary
  submittedAt: string
}

export type PuzzleSave = {
  puzzleName: string
  order: string[]
  pinnedItemIds: string[]
  guesses: GuessResult[]
  feedbackCleared: boolean
  status: GameStatus
  guessCount: number
  maxGuesses: number
  startedAt: string
  updatedAt: string
  completedAt?: string
  winStreakAtCompletion?: number
}

export type StoredStats = {
  played: number
  won: number
  currentStreak: number
  longestStreak: number
  updatedAt?: string
}

export type StoredHistory = {
  version: 1
  games: Record<string, PuzzleSave>
  sortedPuzzleNames: string[]
  stats: StoredStats
}

export type GameContextValue = {
  puzzle: SortPuzzle
  selectedCatalogSlug?: string
  puzzleNotFound: boolean
  save: PuzzleSave
  history: StoredHistory
  latestGuess?: GuessResult
  orderedItems: PuzzleItem[]
  visibleFeedback: Record<string, ItemFeedback>
  visiblePairAfterItemIds: Set<string>
  lockedItemIds: Set<string>
  pinnedItemIds: Set<string>
  catalogOpened: boolean
  isPlaying: boolean
  guessesLeft: number
  openCatalog: () => void
  closeCatalog: () => void
  selectPuzzle: (puzzle: SortPuzzle) => void
  submitGuess: () => void
  revealAnswer: () => void
  shuffleLooseItems: () => void
  moveItem: (fromIndex: number, direction: MoveDirection) => void
  reorderItem: (fromIndex: number, toIndex: number) => void
  togglePinnedItem: (itemId: string) => void
}

export const GameContext = createContext<GameContextValue | null>(null)
