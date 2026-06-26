import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'

import {
  GameContext,
  type SortPuzzle,
} from '~/components/Game/context/GameContext'
import { useSession } from '~/components/Game/hooks/useSession'
import {
  getLatestGuess,
  getLockedItemIds,
  getOrderedItems,
  getVisibleFeedback,
  getVisiblePairAfterItemIds,
  resolvePuzzle,
} from '~/components/Game/logic/game'
import {
  applyOrderChange,
  revealAnswer,
  submitGuess,
  togglePinnedItem,
} from '~/components/Game/logic/session'
import {
  buildFixedPositions,
  moveLooseItem,
  moveLooseItemByStep,
  shuffleLooseItems,
} from '~/components/Sort/logic/sort'
import {
  CATALOG_QUERY_OPEN_VALUE,
  CATALOG_QUERY_PARAM,
  CATALOG_ROUTE_SLUG,
  MIN_GUESSES_LEFT,
} from '~/constants'
import { getAnswerItemIds, getPuzzlePath } from '~/data/puzzles'
import {
  buildScoreInput,
  getStoredPlayerId,
  savePlayScore,
} from '~/utils/api'

type GameProviderProps = {
  children: ReactNode
  selectedCatalogSlug?: string
  catalogOpenFromRoute?: boolean
}

export function GameProvider({ children, selectedCatalogSlug, catalogOpenFromRoute = false }: GameProviderProps) {
  const { puzzle, puzzleNotFound } = useMemo(() => resolvePuzzle(selectedCatalogSlug), [selectedCatalogSlug])
  const navigate = useNavigate()
  const location = useLocation()
  const { history, save, updateSave } = useSession(puzzle)
  const [catalogOpened, setCatalogOpened] = useState(catalogOpenFromRoute)
  const lastSyncedScoreKey = useRef<string | undefined>(undefined)

  useEffect(() => {
    setCatalogOpened(catalogOpenFromRoute)
  }, [catalogOpenFromRoute])

  const answerOrder = useMemo(() => getAnswerItemIds(puzzle), [puzzle])
  const latestGuess = getLatestGuess(save)
  const lockedItemIds = useMemo(() => getLockedItemIds(save), [save])
  const pinnedItemIds = useMemo(() => new Set(save.pinnedItemIds), [save.pinnedItemIds])
  const fixedPositions = useMemo(
    () => buildFixedPositions(save.order, answerOrder, lockedItemIds, pinnedItemIds),
    [answerOrder, lockedItemIds, pinnedItemIds, save.order],
  )
  const visibleFeedback = useMemo(() => getVisibleFeedback(save), [save])
  const visiblePairAfterItemIds = useMemo(() => getVisiblePairAfterItemIds(save), [save])
  const orderedItems = useMemo(() => getOrderedItems(save.order, puzzle), [puzzle, save.order])
  const isPlaying = save.status === 'playing'
  const guessesLeft = Math.max(MIN_GUESSES_LEFT, save.maxGuesses - save.guessCount)

  useEffect(() => {
    if (save.status === 'playing') {
      return
    }

    const playerId = getStoredPlayerId()

    if (!playerId) {
      return
    }

    const scoreKey = `${playerId}:${puzzle.name}:${save.updatedAt}`

    if (lastSyncedScoreKey.current === scoreKey) {
      return
    }

    lastSyncedScoreKey.current = scoreKey

    savePlayScore(buildScoreInput(playerId, puzzle, save)).catch(() => {
      lastSyncedScoreKey.current = undefined
    })
  }, [puzzle, save])

  function updateOrder(order: string[]) {
    if (!isPlaying || order.join('|') === save.order.join('|')) {
      return
    }

    updateSave(currentSave => applyOrderChange(currentSave, order))
  }

  function submitCurrentGuess() {
    if (!isPlaying) {
      return
    }

    updateSave(currentSave => submitGuess(currentSave, puzzle))
  }

  function revealCurrentAnswer() {
    if (!isPlaying) {
      return
    }

    updateSave(revealAnswer)
  }

  function shuffleCurrentLooseItems() {
    if (!isPlaying) {
      return
    }

    updateOrder(shuffleLooseItems(save.order, fixedPositions))
  }

  function reorderItem(fromIndex: number, toIndex: number) {
    updateOrder(moveLooseItem(save.order, fromIndex, toIndex, fixedPositions))
  }

  function moveItem(fromIndex: number, direction: -1 | 1) {
    updateOrder(moveLooseItemByStep(save.order, fromIndex, direction, fixedPositions))
  }

  function toggleCurrentPinnedItem(itemId: string) {
    if (!isPlaying || lockedItemIds.has(itemId)) {
      return
    }

    updateSave(currentSave => togglePinnedItem(currentSave, itemId))
  }

  function openCatalog() {
    const searchParams = new URLSearchParams(location.search)

    searchParams.set(CATALOG_QUERY_PARAM, CATALOG_QUERY_OPEN_VALUE)
    navigate(`${location.pathname}?${searchParams.toString()}`)
  }

  function closeCatalog() {
    setCatalogOpened(false)

    if (location.pathname === `/${CATALOG_ROUTE_SLUG}`) {
      navigate('/', { replace: true })
      return
    }

    const searchParams = new URLSearchParams(location.search)

    searchParams.delete(CATALOG_QUERY_PARAM)
    navigate(`${location.pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ''}`, { replace: true })
  }

  function selectPuzzle(nextPuzzle: SortPuzzle) {
    setCatalogOpened(false)
    navigate(getPuzzlePath(nextPuzzle))
  }

  const value = {
    puzzle,
    selectedCatalogSlug,
    puzzleNotFound,
    save,
    history,
    latestGuess,
    orderedItems,
    visibleFeedback,
    visiblePairAfterItemIds,
    lockedItemIds,
    pinnedItemIds,
    catalogOpened,
    isPlaying,
    guessesLeft,
    openCatalog,
    closeCatalog,
    selectPuzzle,
    submitGuess: submitCurrentGuess,
    revealAnswer: revealCurrentAnswer,
    shuffleLooseItems: shuffleCurrentLooseItems,
    moveItem,
    reorderItem,
    togglePinnedItem: toggleCurrentPinnedItem,
  }

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  )
}
