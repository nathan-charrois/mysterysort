import {
  type GameStatus,
  type PuzzleSave,
  type SortPuzzle,
} from '~/components/Game/context/GameContext'

export const PLAYER_STORAGE_KEY = 'mysterysort.playerId'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''
const MIN_WIN_SCORE = 1
const SCORE_BONUS_OFFSET = 1
const playerRequests = new Map<string, Promise<Player>>()
const leaderboardRequests = new Map<string, Promise<Leaderboard>>()
const scoreRequests = new Map<string, Promise<unknown>>()
let storedPlayerRequest: Promise<Player> | undefined

export type Player = {
  id: string
  username: string
  createdAt: string
  updatedAt: string
}

export type PlayerStats = {
  played: number
  won: number
  currentStreak: number
  longestStreak: number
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
  status: GameStatus
  score: number
  guessCount: number
  maxGuesses: number
  completedAt: string
}

export type Leaderboard = {
  entries: LeaderboardEntry[]
}

type PlayerResponse = {
  player: Player
}

type PlayerStatsResponse = {
  stats: PlayerStats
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
  playerRequests.set(player.id, Promise.resolve(player))

  return player
}

export async function getPlayer(playerId: string) {
  const cachedRequest = playerRequests.get(playerId)

  if (cachedRequest) {
    return cachedRequest
  }

  const playerRequest = requestJson<PlayerResponse>(`/api/players/${playerId}`)
    .then(({ player }) => player)
    .catch((error) => {
      playerRequests.delete(playerId)
      throw error
    })

  playerRequests.set(playerId, playerRequest)

  return playerRequest
}

export async function updatePlayerUsername(playerId: string, username: string) {
  const { player } = await requestJson<PlayerResponse>(`/api/players/${playerId}`, {
    method: 'PATCH',
    body: JSON.stringify({ username }),
  })

  playerRequests.set(player.id, Promise.resolve(player))

  return player
}

export async function getPlayerStats(playerId: string) {
  const { stats } = await requestJson<PlayerStatsResponse>(`/api/players/${playerId}/stats`)

  return stats
}

export async function getOrCreateStoredPlayer() {
  if (storedPlayerRequest) {
    return storedPlayerRequest
  }

  const playerId = getStoredPlayerId()

  if (!playerId) {
    storedPlayerRequest = createPlayer().catch((error) => {
      storedPlayerRequest = undefined
      throw error
    })

    return storedPlayerRequest
  }

  storedPlayerRequest = getPlayer(playerId)
    .catch(() => createPlayer())
    .catch((error) => {
      storedPlayerRequest = undefined
      throw error
    })

  return storedPlayerRequest
}

export async function savePlayScore(score: ApiScoreInput) {
  const scoreKey = getScoreRequestKey(score)
  const cachedRequest = scoreRequests.get(scoreKey)

  if (cachedRequest) {
    return cachedRequest
  }

  const scoreRequest = requestJson('/api/scores', {
    method: 'POST',
    body: JSON.stringify(score),
  })
    .catch((error) => {
      scoreRequests.delete(scoreKey)
      throw error
    })

  scoreRequests.set(scoreKey, scoreRequest)

  return scoreRequest
}

export async function getLeaderboard(catalogSlug: string) {
  const cachedRequest = leaderboardRequests.get(catalogSlug)

  if (cachedRequest) {
    return cachedRequest
  }

  const leaderboardRequest = requestJson<LeaderboardResponse>(`/api/games/${catalogSlug}/leaderboard`)
    .then(({ leaderboard }) => leaderboard)
    .catch((error) => {
      leaderboardRequests.delete(catalogSlug)
      throw error
    })

  leaderboardRequests.set(catalogSlug, leaderboardRequest)

  return leaderboardRequest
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

function getScoreRequestKey(score: ApiScoreInput) {
  return [
    score.playerId,
    score.game.catalogSlug,
    score.status,
    score.guessCount,
    score.maxGuesses,
    score.completedAt ?? '',
    getPayloadUpdatedAt(score.payload),
  ].join('|')
}

function getPayloadUpdatedAt(payload: unknown) {
  if (typeof payload !== 'object' || payload === null || !('updatedAt' in payload)) {
    return ''
  }

  const updatedAt = payload.updatedAt

  return typeof updatedAt === 'string' ? updatedAt : ''
}
