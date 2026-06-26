import { useCallback, useEffect, useMemo, useState } from 'react'

import {
  type PuzzleSave,
  type SortPuzzle,
  type StoredHistory,
} from '~/components/Game/context/GameContext'
import {
  createPuzzleSave,
  normalizePuzzleSave,
  touchPuzzleSave,
} from '~/components/Game/logic/session'
import { PUZZLES } from '~/data/puzzles'
import {
  buildStoredHistory,
  EMPTY_HISTORY,
  readStoredHistory,
  writeStoredHistory,
} from '~/utils/history'

export function useSession(puzzle: SortPuzzle) {
  const [history, setHistory] = useState<StoredHistory>(EMPTY_HISTORY)

  useEffect(() => {
    setHistory(readStoredHistory(PUZZLES))
  }, [])

  useEffect(() => {
    setHistory((currentHistory) => {
      if (currentHistory.games[puzzle.name]) {
        return currentHistory
      }

      const nextHistory = buildStoredHistory({
        ...currentHistory.games,
        [puzzle.name]: createPuzzleSave(puzzle),
      }, PUZZLES)

      writeStoredHistory(nextHistory)

      return nextHistory
    })
  }, [puzzle])

  const save = useMemo(() => {
    const savedGame = history.games[puzzle.name] ?? createPuzzleSave(puzzle)

    return normalizePuzzleSave(savedGame, puzzle)
  }, [history.games, puzzle])

  const updateSave = useCallback((updater: (currentSave: PuzzleSave) => PuzzleSave) => {
    setHistory((currentHistory) => {
      const currentSave = normalizePuzzleSave(
        currentHistory.games[puzzle.name] ?? createPuzzleSave(puzzle),
        puzzle,
      )
      const updatedSave = touchPuzzleSave(updater(currentSave))
      const nextHistory = buildStoredHistory({
        ...currentHistory.games,
        [puzzle.name]: updatedSave,
      }, PUZZLES)

      writeStoredHistory(nextHistory)

      return nextHistory
    })
  }, [puzzle])

  return {
    history,
    save,
    updateSave,
  }
}
