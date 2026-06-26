import { db } from '../config/database.js'
import { upsertGame } from './gameModel.js'

const LEADERBOARD_LIMIT = 15

function toScore(row) {
  if (!row) {
    return null
  }

  return {
    id: row.id,
    playerId: row.player_id,
    gameId: row.game_id,
    status: row.status,
    guessCount: row.guess_count,
    maxGuesses: row.max_guesses,
    score: row.score,
    startedAt: row.started_at,
    completedAt: row.completed_at,
    payload: JSON.parse(row.payload),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    game: {
      id: row.game_id,
      puzzleName: row.puzzle_name,
      catalogSlug: row.catalog_slug,
      puzzleNumber: row.puzzle_number,
      puzzleDate: row.puzzle_date,
      axis: row.axis,
    },
  }
}

function toLeaderboardEntry(row) {
  if (!row) {
    return null
  }

  return {
    rank: row.rank,
    playerId: row.player_id,
    username: row.username,
    score: row.score,
    guessCount: row.guess_count,
    maxGuesses: row.max_guesses,
    completedAt: row.completed_at,
  }
}

export function upsertScore(scoreInput) {
  const game = upsertGame(scoreInput.game)

  db.prepare(`
    INSERT INTO play_scores (
      player_id,
      game_id,
      status,
      guess_count,
      max_guesses,
      score,
      started_at,
      completed_at,
      payload
    )
    VALUES (
      @playerId,
      @gameId,
      @status,
      @guessCount,
      @maxGuesses,
      @score,
      @startedAt,
      @completedAt,
      @payload
    )
    ON CONFLICT(player_id, game_id) DO UPDATE SET
      status = excluded.status,
      guess_count = excluded.guess_count,
      max_guesses = excluded.max_guesses,
      score = excluded.score,
      started_at = excluded.started_at,
      completed_at = excluded.completed_at,
      payload = excluded.payload,
      updated_at = CURRENT_TIMESTAMP
  `).run({
    playerId: scoreInput.playerId,
    gameId: game.id,
    status: scoreInput.status,
    guessCount: scoreInput.guessCount,
    maxGuesses: scoreInput.maxGuesses,
    score: scoreInput.score,
    startedAt: scoreInput.startedAt,
    completedAt: scoreInput.completedAt ?? null,
    payload: JSON.stringify(scoreInput.payload ?? {}),
  })

  return getScore(scoreInput.playerId, game.id)
}

export function getScore(playerId, gameId) {
  return toScore(db.prepare(`
    SELECT
      play_scores.id,
      play_scores.player_id,
      play_scores.game_id,
      play_scores.status,
      play_scores.guess_count,
      play_scores.max_guesses,
      play_scores.score,
      play_scores.started_at,
      play_scores.completed_at,
      play_scores.payload,
      play_scores.created_at,
      play_scores.updated_at,
      games.puzzle_name,
      games.catalog_slug,
      games.puzzle_number,
      games.puzzle_date,
      games.axis
    FROM play_scores
    INNER JOIN games ON games.id = play_scores.game_id
    WHERE play_scores.player_id = ? AND play_scores.game_id = ?
  `).get(playerId, gameId))
}

export function listScoresByPlayer(playerId) {
  return db.prepare(`
    SELECT
      play_scores.id,
      play_scores.player_id,
      play_scores.game_id,
      play_scores.status,
      play_scores.guess_count,
      play_scores.max_guesses,
      play_scores.score,
      play_scores.started_at,
      play_scores.completed_at,
      play_scores.payload,
      play_scores.created_at,
      play_scores.updated_at,
      games.puzzle_name,
      games.catalog_slug,
      games.puzzle_number,
      games.puzzle_date,
      games.axis
    FROM play_scores
    INNER JOIN games ON games.id = play_scores.game_id
    WHERE play_scores.player_id = ?
    ORDER BY games.puzzle_date DESC
  `).all(playerId).map(toScore)
}

export function getLeaderboard(catalogSlug, currentPlayerId) {
  const rankedScoresQuery = `
    WITH ranked_scores AS (
      SELECT
        ROW_NUMBER() OVER (
          ORDER BY
            play_scores.score DESC,
            play_scores.guess_count ASC,
            play_scores.completed_at ASC,
            play_scores.updated_at ASC
        ) AS rank,
        play_scores.player_id,
        players.username,
        play_scores.score,
        play_scores.guess_count,
        play_scores.max_guesses,
        play_scores.completed_at
      FROM play_scores
      INNER JOIN games ON games.id = play_scores.game_id
      INNER JOIN players ON players.id = play_scores.player_id
      WHERE games.catalog_slug = ? AND play_scores.status = 'won'
    )
  `

  const entries = db.prepare(`
    ${rankedScoresQuery}
    SELECT rank, player_id, username, score, guess_count, max_guesses, completed_at
    FROM ranked_scores
    WHERE rank <= ?
    ORDER BY rank ASC
  `).all(catalogSlug, LEADERBOARD_LIMIT).map(toLeaderboardEntry)

  const currentPlayerEntry = currentPlayerId
    ? toLeaderboardEntry(db.prepare(`
        ${rankedScoresQuery}
        SELECT rank, player_id, username, score, guess_count, max_guesses, completed_at
        FROM ranked_scores
        WHERE player_id = ?
      `).get(catalogSlug, currentPlayerId))
    : null

  return {
    entries,
    currentPlayerEntry,
    limit: LEADERBOARD_LIMIT,
  }
}
