import { db } from '../config/database.js'

function toGame(row) {
  if (!row) {
    return null
  }

  return {
    id: row.id,
    puzzleName: row.puzzle_name,
    catalogSlug: row.catalog_slug,
    puzzleNumber: row.puzzle_number,
    puzzleDate: row.puzzle_date,
    axis: row.axis,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

export function upsertGame(game) {
  db.prepare(`
    INSERT INTO games (puzzle_name, catalog_slug, puzzle_number, puzzle_date, axis)
    VALUES (@puzzleName, @catalogSlug, @puzzleNumber, @puzzleDate, @axis)
    ON CONFLICT(puzzle_name) DO UPDATE SET
      catalog_slug = excluded.catalog_slug,
      puzzle_number = excluded.puzzle_number,
      puzzle_date = excluded.puzzle_date,
      axis = excluded.axis,
      updated_at = CURRENT_TIMESTAMP
  `).run(game)

  return getGameByPuzzleName(game.puzzleName)
}

export function getGameByPuzzleName(puzzleName) {
  return toGame(db.prepare(`
    SELECT id, puzzle_name, catalog_slug, puzzle_number, puzzle_date, axis, created_at, updated_at
    FROM games
    WHERE puzzle_name = ?
  `).get(puzzleName))
}
