import { getPlayer } from '../models/playerModel.js'
import {
  getLeaderboard,
  listScoresByPlayer,
  upsertScore,
} from '../models/scoreModel.js'

const VALID_STATUSES = new Set(['playing', 'won', 'lost', 'revealed'])

function isGameInput(game) {
  return game
    && typeof game.puzzleName === 'string'
    && typeof game.catalogSlug === 'string'
    && Number.isInteger(game.puzzleNumber)
    && typeof game.puzzleDate === 'string'
    && typeof game.axis === 'string'
}

function isScoreInput(body) {
  return typeof body?.playerId === 'string'
    && isGameInput(body.game)
    && VALID_STATUSES.has(body.status)
    && Number.isInteger(body.guessCount)
    && Number.isInteger(body.maxGuesses)
    && Number.isInteger(body.score)
    && typeof body.startedAt === 'string'
}

export function upsertScoreController(request, response) {
  if (!isScoreInput(request.body)) {
    response.status(400).json({ error: 'Valid score payload is required.' })
    return
  }

  if (!getPlayer(request.body.playerId)) {
    response.status(404).json({ error: 'Player not found.' })
    return
  }

  const score = upsertScore(request.body)

  response.status(201).json({ score })
}

export function listScoresByPlayerController(request, response) {
  if (!getPlayer(request.params.playerId)) {
    response.status(404).json({ error: 'Player not found.' })
    return
  }

  response.json({ scores: listScoresByPlayer(request.params.playerId) })
}

export function getLeaderboardController(request, response) {
  const currentPlayerId = typeof request.query.playerId === 'string'
    ? request.query.playerId
    : undefined

  response.json({
    leaderboard: getLeaderboard(request.params.catalogSlug, currentPlayerId),
  })
}
