import { randomUUID } from 'node:crypto'

import { db } from '../config/database.js'

const DEFAULT_USERNAME_PREFIX = 'Player'
const DEFAULT_USERNAME_MIN = 1000
const DEFAULT_USERNAME_RANGE = 9000

function buildDefaultUsername() {
  return `${DEFAULT_USERNAME_PREFIX} ${Math.floor(DEFAULT_USERNAME_MIN + Math.random() * DEFAULT_USERNAME_RANGE)}`
}

function toPlayer(row) {
  if (!row) {
    return null
  }

  return {
    id: row.id,
    username: row.username,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

function isCompletedStatus(status) {
  return status === 'won' || status === 'lost' || status === 'revealed'
}

export function createPlayer(username = buildDefaultUsername()) {
  const id = randomUUID()
  const trimmedUsername = username.trim() || buildDefaultUsername()

  db.prepare(`
    INSERT INTO players (id, username)
    VALUES (?, ?)
  `).run(id, trimmedUsername)

  return getPlayer(id)
}

export function getPlayerStats(id) {
  const scores = db.prepare(`
    SELECT
      play_scores.status,
      games.puzzle_date
    FROM play_scores
    INNER JOIN games ON games.id = play_scores.game_id
    WHERE play_scores.player_id = ? AND play_scores.status IN ('won', 'lost', 'revealed')
    ORDER BY games.puzzle_date ASC
  `).all(id)

  let currentStreak = 0
  let longestStreak = 0
  let runningStreak = 0

  for (const score of scores) {
    if (score.status === 'won') {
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
    played: scores.filter(score => isCompletedStatus(score.status)).length,
    won: scores.filter(score => score.status === 'won').length,
    currentStreak,
    longestStreak,
  }
}

export function getPlayer(id) {
  return toPlayer(db.prepare(`
    SELECT id, username, created_at, updated_at
    FROM players
    WHERE id = ?
  `).get(id))
}

export function updatePlayer(id, username) {
  const trimmedUsername = username.trim()

  if (!trimmedUsername) {
    return null
  }

  db.prepare(`
    UPDATE players
    SET username = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `).run(trimmedUsername, id)

  return getPlayer(id)
}
