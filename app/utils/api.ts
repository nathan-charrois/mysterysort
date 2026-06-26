import {
  type GameStatus,
  type PuzzleSave,
  type SortPuzzle,
} from '~/components/Game/context/GameContext'

export const PLAYER_STORAGE_KEY = 'mysterysort.playerId'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''
const MIN_WIN_SCORE = 1
const SCORE_BONUS_OFFSET = 1

export type Player = {
  id: string
  username: string
  createdAt: string
  updatedAt: string
}

export type ApiGameInput = {
  puzzleName: string
  catalogSlug: string
  puzzleNumber: number
  puzzleDate: string
  axis: string
}

export type ApiScoreInput = {
  playerId: string
  game: ApiGameInput
  status: GameStatus
  guessCount: number
  maxGuesses: number
  score: number
  startedAt: string
  completedAt?: string
  payload: unknown
}

export type LeaderboardEntry = {
  rank: number
  playerId: string
  username: string
  score: number
  guessCount: number
  maxGuesses: number
  completedAt: string
}

export type Leaderboard = {
  entries: LeaderboardEntry[]
  currentPlayerEntry: LeaderboardEntry | null
  limit: number
}

type PlayerResponse = {
  player: Player
}

type LeaderboardResponse = {
  leaderboard: Leaderboard
}

async function requestJson<T>(path: string, options: RequestInit = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`)
  }

  return response.json() as Promise<T>
}

export function getStoredPlayerId() {
  if (typeof window === 'undefined') {
    return undefined
  }

  return window.localStorage.getItem(PLAYER_STORAGE_KEY) ?? undefined
}

function setStoredPlayerId(playerId: string) {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(PLAYER_STORAGE_KEY, playerId)
}

export async function createPlayer(username?: string) {
  const { player } = await requestJson<PlayerResponse>('/api/players', {
    method: 'POST',
    body: JSON.stringify({ username }),
  })

  setStoredPlayerId(player.id)

  return player
}

export async function getPlayer(playerId: string) {
  const { player } = await requestJson<PlayerResponse>(`/api/players/${playerId}`)

  return player
}

export async function updatePlayerUsername(playerId: string, username: string) {
  const { player } = await requestJson<PlayerResponse>(`/api/players/${playerId}`, {
    method: 'PATCH',
    body: JSON.stringify({ username }),
  })

  return player
}

export async function getOrCreateStoredPlayer() {
  const playerId = getStoredPlayerId()

  if (!playerId) {
    return createPlayer()
  }

  try {
    return await getPlayer(playerId)
  }
  catch {
    return createPlayer()
  }
}

export async function savePlayScore(score: ApiScoreInput) {
  return requestJson('/api/scores', {
    method: 'POST',
    body: JSON.stringify(score),
  })
}

export async function getLeaderboard(catalogSlug: string, playerId?: string) {
  const searchParams = new URLSearchParams()

  if (playerId) {
    searchParams.set('playerId', playerId)
  }

  const queryString = searchParams.toString()
  const { leaderboard } = await requestJson<LeaderboardResponse>(
    `/api/games/${catalogSlug}/leaderboard${queryString ? `?${queryString}` : ''}`,
  )

  return leaderboard
}

export function buildGameInput(puzzle: SortPuzzle): ApiGameInput {
  return {
    puzzleName: puzzle.name,
    catalogSlug: puzzle.catalogSlug,
    puzzleNumber: puzzle.number,
    puzzleDate: puzzle.date,
    axis: puzzle.axis,
  }
}

export function buildScoreInput(playerId: string, puzzle: SortPuzzle, save: PuzzleSave): ApiScoreInput {
  return {
    playerId,
    game: buildGameInput(puzzle),
    status: save.status,
    guessCount: save.guessCount,
    maxGuesses: save.maxGuesses,
    score: calculateScore(save),
    startedAt: save.startedAt,
    completedAt: save.completedAt,
    payload: {
      order: save.order,
      guesses: save.guesses,
      pinnedItemIds: save.pinnedItemIds,
      updatedAt: save.updatedAt,
    },
  }
}

function calculateScore(save: PuzzleSave) {
  if (save.status !== 'won') {
    return 0
  }

  return Math.max(MIN_WIN_SCORE, save.maxGuesses - save.guessCount + SCORE_BONUS_OFFSET)
}
