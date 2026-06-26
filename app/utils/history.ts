import {
  type PuzzleSave,
  type SortPuzzle,
  type StoredHistory,
  type StoredStats,
} from '~/components/Game/context/GameContext'
import {
  HISTORY_STORAGE_KEY,
  HISTORY_VERSION,
} from '~/constants'

type LegacyPuzzleSave = PuzzleSave & {
  puzzleId?: string
}

const EMPTY_STATS: StoredStats = {
  played: 0,
  won: 0,
  currentStreak: 0,
  longestStreak: 0,
}

export const EMPTY_HISTORY: StoredHistory = {
  version: HISTORY_VERSION,
  games: {},
  sortedPuzzleNames: [],
  stats: EMPTY_STATS,
}

export function readStoredHistory(puzzles: SortPuzzle[]) {
  if (typeof window === 'undefined') {
    return EMPTY_HISTORY
  }

  const rawHistory = window.localStorage.getItem(HISTORY_STORAGE_KEY)

  if (!rawHistory) {
    return EMPTY_HISTORY
  }

  try {
    const parsed = JSON.parse(rawHistory) as StoredHistory

    if (parsed.version !== HISTORY_VERSION || typeof parsed.games !== 'object') {
      return EMPTY_HISTORY
    }

    return buildStoredHistory(parsed.games, puzzles)
  }
  catch {
    return EMPTY_HISTORY
  }
}

export function writeStoredHistory(history: StoredHistory) {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history))
}

export function buildStoredHistory(games: Record<string, PuzzleSave>, puzzles: SortPuzzle[]) {
  const normalizedGames = normalizeStoredGames(games, puzzles)
  const puzzleByName = new Map(puzzles.map(puzzle => [puzzle.name, puzzle]))
  const sortedPuzzleNames = Object.keys(normalizedGames)
    .filter(puzzleName => puzzleByName.has(puzzleName))
    .sort((leftName, rightName) => {
      const leftPuzzle = puzzleByName.get(leftName)
      const rightPuzzle = puzzleByName.get(rightName)

      return (rightPuzzle?.date ?? '').localeCompare(leftPuzzle?.date ?? '')
    })

  return {
    version: HISTORY_VERSION,
    games: normalizedGames,
    sortedPuzzleNames,
    stats: calculateStats(normalizedGames, puzzles),
  } satisfies StoredHistory
}

function normalizeStoredGames(games: Record<string, PuzzleSave>, puzzles: SortPuzzle[]) {
  return puzzles.reduce<Record<string, PuzzleSave>>((normalizedGames, puzzle) => {
    const savedGame = findStoredGameForPuzzle(games, puzzle)

    if (savedGame) {
      normalizedGames[puzzle.name] = normalizePuzzleName(savedGame, puzzle)
    }

    return normalizedGames
  }, {})
}

function findStoredGameForPuzzle(games: Record<string, PuzzleSave>, puzzle: SortPuzzle) {
  return games[puzzle.name]
    ?? games[puzzle.catalogSlug]
    ?? Object.values(games).find((game) => {
      const legacyGame = game as LegacyPuzzleSave

      return game.puzzleName === puzzle.name || legacyGame.puzzleId === puzzle.catalogSlug
    })
}

function normalizePuzzleName(save: PuzzleSave, puzzle: SortPuzzle) {
  const legacySave = save as LegacyPuzzleSave
  const nextSave = { ...legacySave }

  delete nextSave.puzzleId

  return {
    ...nextSave,
    puzzleName: puzzle.name,
  }
}

function calculateStats(games: Record<string, PuzzleSave>, puzzles: SortPuzzle[]): StoredStats {
  const completedGames = Object.values(games).filter(isCompletedGame)
  const won = completedGames.filter(game => game.status === 'won').length
  const gamesByPuzzleName = new Map(Object.entries(games))
  let currentStreak = 0
  let longestStreak = 0
  let runningStreak = 0

  for (const puzzle of [...puzzles].sort((left, right) => left.date.localeCompare(right.date))) {
    const game = gamesByPuzzleName.get(puzzle.name)

    if (!game || game.status === 'playing') {
      continue
    }

    if (game.status === 'won') {
      runningStreak += 1
      longestStreak = Math.max(longestStreak, runningStreak)
      currentStreak = runningStreak
    }
    else {
      runningStreak = 0
      currentStreak = 0
    }
  }

  return {
    played: completedGames.length,
    won,
    currentStreak,
    longestStreak,
    updatedAt: new Date().toISOString(),
  }
}

function isCompletedGame(game: PuzzleSave) {
  return game.status === 'won' || game.status === 'lost' || game.status === 'revealed'
}
