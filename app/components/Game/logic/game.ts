import {
  type FeedbackKind,
  type GameStatus,
  type GuessResult,
  type GuessSummary,
  type ItemFeedback,
  type PuzzleItem,
  type PuzzleSave,
  type SortPuzzle,
} from '~/components/Game/context/GameContext'
import { getPairAfterItemIds } from '~/components/Sort/logic/sort'
import {
  CATALOG_ROUTE_SLUG,
  FEEDBACK_CLOSE_DISTANCE,
} from '~/constants'
import {
  getAnswerItemIds,
  getDailyPuzzle,
  getPuzzleByCatalogSlug,
} from '~/data/puzzles'

export { getAnswerItemIds, getDailyPuzzle, getPuzzleByCatalogSlug }

export function isCatalogRouteSlug(catalogSlug?: string) {
  return catalogSlug === CATALOG_ROUTE_SLUG
}

export function resolvePuzzle(catalogSlug?: string) {
  const dailyPuzzle = getDailyPuzzle()
  const selectedPuzzle = catalogSlug && !isCatalogRouteSlug(catalogSlug)
    ? getPuzzleByCatalogSlug(catalogSlug)
    : undefined

  return {
    dailyPuzzle,
    selectedPuzzle,
    puzzle: selectedPuzzle ?? dailyPuzzle,
    puzzleNotFound: Boolean(catalogSlug && !isCatalogRouteSlug(catalogSlug) && !selectedPuzzle),
  }
}

export function evaluateGuess(order: string[], answerOrder: string[], submittedAt = new Date().toISOString()): GuessResult {
  const correctIndexById = new Map(answerOrder.map((itemId, index) => [itemId, index]))
  const feedbackEntries = order.map((itemId, guessIndex) => {
    const correctIndex = correctIndexById.get(itemId) ?? guessIndex
    const distance = Math.abs(guessIndex - correctIndex)
    const kind: FeedbackKind = distance === 0 ? 'exact' : distance <= FEEDBACK_CLOSE_DISTANCE ? 'close' : 'far'

    return [
      itemId,
      {
        itemId,
        kind,
        guessIndex,
        correctIndex,
        distance,
      },
    ] as const
  })

  const feedback = Object.fromEntries(feedbackEntries)
  const pairAfterItemIds = getPairAfterItemIds(order, answerOrder)
  const summary = feedbackEntries.reduce<GuessSummary>((counts, [, itemFeedback]) => {
    counts[itemFeedback.kind] += 1
    return counts
  }, { exact: 0, close: 0, far: 0, pairs: pairAfterItemIds.length })

  return {
    order,
    feedback,
    pairAfterItemIds,
    summary,
    submittedAt,
  }
}

export function isSolvedOrder(order: string[], answerOrder: string[]) {
  return order.length === answerOrder.length && order.every((itemId, index) => itemId === answerOrder[index])
}

export function getLatestGuess(save: PuzzleSave) {
  return save.guesses.at(-1)
}

export function getLockedItemIds(save: PuzzleSave) {
  const latestGuess = getLatestGuess(save)

  if (!latestGuess) {
    return new Set<string>()
  }

  return new Set(Object.values(latestGuess.feedback)
    .filter(feedback => feedback.kind === 'exact')
    .map(feedback => feedback.itemId))
}

export function getVisibleFeedback(save: PuzzleSave) {
  const latestGuess = getLatestGuess(save)

  if (!latestGuess) {
    return {}
  }

  if (!save.feedbackCleared) {
    return latestGuess.feedback
  }

  return Object.fromEntries(
    Object.entries(latestGuess.feedback).filter(([, feedback]) => feedback.kind === 'exact'),
  ) as Record<string, ItemFeedback>
}

export function getVisiblePairAfterItemIds(save: PuzzleSave) {
  const latestGuess = getLatestGuess(save)

  return new Set(latestGuess && !save.feedbackCleared ? latestGuess.pairAfterItemIds : [])
}

export function getOrderedItems(order: string[], puzzle: SortPuzzle) {
  const itemById = new Map(puzzle.items.map(item => [item.id, item]))

  return order
    .map(itemId => itemById.get(itemId))
    .filter((item): item is PuzzleItem => Boolean(item))
}

export function getStatusLabel(status: GameStatus) {
  switch (status) {
    case 'won':
      return 'Solved'
    case 'lost':
      return 'Failed'
    case 'revealed':
      return 'Revealed'
    case 'playing':
      return 'Playing'
  }
}

export function getEndStateLabel(status: GameStatus) {
  switch (status) {
    case 'won':
      return 'Solved'
    case 'lost':
      return 'Answer revealed'
    case 'revealed':
      return 'Revealed'
    case 'playing':
      return 'In progress'
  }
}

export function getStatusColor(status: GameStatus) {
  switch (status) {
    case 'won':
      return 'exact'
    case 'lost':
      return 'red'
    case 'revealed':
      return 'close'
    case 'playing':
      return 'far'
  }
}
