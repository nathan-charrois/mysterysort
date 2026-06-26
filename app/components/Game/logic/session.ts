import {
  type PuzzleSave,
  type SortPuzzle,
} from '~/components/Game/context/GameContext'
import {
  evaluateGuess,
  isSolvedOrder,
} from '~/components/Game/logic/game'
import { getOptimizedStartingOrder } from '~/components/Sort/logic/sort'
import {
  GUESS_INCREMENT,
  MAX_GUESSES,
} from '~/constants'
import { getAnswerItemIds } from '~/data/puzzles'

export function createPuzzleSave(puzzle: SortPuzzle, now = new Date()): PuzzleSave {
  const timestamp = now.toISOString()

  return {
    puzzleName: puzzle.name,
    order: getOptimizedStartingOrder(puzzle),
    pinnedItemIds: [],
    guesses: [],
    feedbackCleared: true,
    status: 'playing',
    guessCount: 0,
    maxGuesses: MAX_GUESSES,
    startedAt: timestamp,
    updatedAt: timestamp,
  }
}

export function normalizePuzzleSave(save: PuzzleSave, puzzle: SortPuzzle) {
  const answerItemIds = getAnswerItemIds(puzzle)
  const puzzleItemIds = new Set(answerItemIds)
  const validOrder = save.order.filter(itemId => puzzleItemIds.has(itemId))
  const missingItemIds = answerItemIds.filter(itemId => !validOrder.includes(itemId))

  return {
    ...save,
    puzzleName: puzzle.name,
    order: [...validOrder, ...missingItemIds],
    pinnedItemIds: save.pinnedItemIds.filter(itemId => puzzleItemIds.has(itemId)),
    maxGuesses: MAX_GUESSES,
  }
}

export function touchPuzzleSave(save: PuzzleSave, now = new Date()) {
  return {
    ...save,
    updatedAt: now.toISOString(),
  }
}

export function applyOrderChange(save: PuzzleSave, order: string[]) {
  return {
    ...save,
    order,
    feedbackCleared: true,
  }
}

export function submitGuess(save: PuzzleSave, puzzle: SortPuzzle, now = new Date()) {
  const answerOrder = getAnswerItemIds(puzzle)
  const submittedAt = now.toISOString()
  const guess = evaluateGuess(save.order, answerOrder, submittedAt)
  const guessCount = save.guessCount + GUESS_INCREMENT
  const solved = isSolvedOrder(save.order, answerOrder)
  const status = solved ? 'won' : guessCount >= save.maxGuesses ? 'lost' : 'playing'

  return {
    ...save,
    guesses: [...save.guesses, guess],
    feedbackCleared: false,
    status,
    guessCount,
    completedAt: status === 'playing' ? undefined : submittedAt,
  } satisfies PuzzleSave
}

export function revealAnswer(save: PuzzleSave, now = new Date()) {
  return {
    ...save,
    status: 'revealed',
    feedbackCleared: true,
    completedAt: now.toISOString(),
  } satisfies PuzzleSave
}

export function togglePinnedItem(save: PuzzleSave, itemId: string) {
  const pinnedItemIds = new Set(save.pinnedItemIds)

  if (pinnedItemIds.has(itemId)) {
    pinnedItemIds.delete(itemId)
  }
  else {
    pinnedItemIds.add(itemId)
  }

  return {
    ...save,
    pinnedItemIds: Array.from(pinnedItemIds),
  }
}
