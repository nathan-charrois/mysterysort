import { type SortPuzzle } from '~/components/Game/context/GameContext'
import {
  HASH_OFFSET_BASIS,
  HASH_PRIME,
  INDEX_NOT_FOUND,
  NEXT_INDEX_OFFSET,
  RANDOM_DIVISOR,
  RANDOM_FIRST_MULTIPLIER,
  RANDOM_SECOND_MULTIPLIER,
  RANDOM_STATE_INCREMENT,
  STARTING_ORDER_ADJACENT_PAIR_PENALTY,
  STARTING_ORDER_ALPHABETICAL_MATCH_PENALTY,
  STARTING_ORDER_ATTEMPTS,
  STARTING_ORDER_EXACT_PENALTY,
  STARTING_ORDER_MAX_EXACT,
  STARTING_ORDER_MAX_ORDERED_PAIRS,
  STARTING_ORDER_ORDERED_PAIR_PENALTY,
} from '~/constants'
import { getAnswerItemIds } from '~/data/puzzles'

export function buildFixedPositions(order: string[], answerOrder: string[], lockedItemIds: Set<string>, pinnedItemIds: Set<string>) {
  const fixedPositions = new Map<number, string>()
  const answerIndexById = new Map(answerOrder.map((itemId, index) => [itemId, index]))

  for (const itemId of lockedItemIds) {
    const answerIndex = answerIndexById.get(itemId)

    if (answerIndex !== undefined) {
      fixedPositions.set(answerIndex, itemId)
    }
  }

  order.forEach((itemId, index) => {
    if (pinnedItemIds.has(itemId) && !lockedItemIds.has(itemId)) {
      fixedPositions.set(index, itemId)
    }
  })

  return fixedPositions
}

export function moveLooseItem(order: string[], fromIndex: number, toIndex: number, fixedPositions: Map<number, string>) {
  const looseSlots = getLooseSlots(order, fixedPositions)
  const fromSlot = looseSlots.indexOf(fromIndex)

  if (fromSlot === INDEX_NOT_FOUND) {
    return order
  }

  const targetSlot = getTargetLooseSlot(looseSlots, toIndex)

  if (targetSlot === INDEX_NOT_FOUND || targetSlot === fromSlot) {
    return order
  }

  const looseItemIds = getLooseItemIds(order, fixedPositions)
  const [movedItemId] = looseItemIds.splice(fromSlot, 1)

  looseItemIds.splice(targetSlot, 0, movedItemId)

  return fillLooseSlots(order.length, fixedPositions, looseItemIds)
}

export function moveLooseItemByStep(order: string[], fromIndex: number, direction: -1 | 1, fixedPositions: Map<number, string>) {
  const looseSlots = getLooseSlots(order, fixedPositions)
  const fromSlot = looseSlots.indexOf(fromIndex)
  const targetSlot = fromSlot + direction

  if (fromSlot === INDEX_NOT_FOUND || targetSlot < 0 || targetSlot >= looseSlots.length) {
    return order
  }

  return moveLooseItem(order, fromIndex, looseSlots[targetSlot], fixedPositions)
}

export function shuffleLooseItems(order: string[], fixedPositions: Map<number, string>, seed = Date.now()) {
  const looseItemIds = getLooseItemIds(order, fixedPositions)
  const shuffledItemIds = seededShuffle(looseItemIds, seed)

  return fillLooseSlots(order.length, fixedPositions, shuffledItemIds)
}

export function getOptimizedStartingOrder(puzzle: SortPuzzle) {
  const answerOrder = getAnswerItemIds(puzzle)
  const alphabeticalOrder = [...puzzle.items]
    .sort((left, right) => left.label.localeCompare(right.label))
    .map(item => item.id)
  const rng = createSeededRandom(hashString(puzzle.catalogSlug))
  let bestOrder = seededShuffle(answerOrder, nextSeed(rng))
  let bestScore = Number.NEGATIVE_INFINITY

  for (let attempt = 0; attempt < STARTING_ORDER_ATTEMPTS; attempt += 1) {
    const candidate = seededShuffle(answerOrder, nextSeed(rng))
    const exactCount = countExact(candidate, answerOrder)
    const orderedPairCount = getPairAfterItemIds(candidate, answerOrder).length
    const adjacentPairCount = countAdjacentAnswerPairs(candidate, answerOrder)
    const alphaMatchCount = countExact(candidate, alphabeticalOrder)
    const displacement = sumDisplacement(candidate, answerOrder)
    const score = getStartingOrderScore(displacement, exactCount, orderedPairCount, adjacentPairCount, alphaMatchCount)

    if (score > bestScore && exactCount <= STARTING_ORDER_MAX_EXACT && orderedPairCount <= STARTING_ORDER_MAX_ORDERED_PAIRS) {
      bestOrder = candidate
      bestScore = score
    }
  }

  return bestOrder
}

export function getPairAfterItemIds(order: string[], answerOrder: string[]) {
  const correctIndexById = new Map(answerOrder.map((itemId, index) => [itemId, index]))
  const pairAfterItemIds: string[] = []

  for (let index = 0; index < order.length - NEXT_INDEX_OFFSET; index += NEXT_INDEX_OFFSET) {
    const currentCorrectIndex = correctIndexById.get(order[index])
    const nextCorrectIndex = correctIndexById.get(order[index + NEXT_INDEX_OFFSET])

    if (currentCorrectIndex !== undefined && nextCorrectIndex === currentCorrectIndex + NEXT_INDEX_OFFSET) {
      pairAfterItemIds.push(order[index])
    }
  }

  return pairAfterItemIds
}

function getTargetLooseSlot(looseSlots: number[], targetIndex: number) {
  const directSlot = looseSlots.indexOf(targetIndex)

  if (directSlot !== INDEX_NOT_FOUND) {
    return directSlot
  }

  return findNearestLooseSlot(looseSlots, targetIndex)
}

function getLooseSlots(order: string[], fixedPositions: Map<number, string>) {
  return order
    .map((_, index) => index)
    .filter(index => !fixedPositions.has(index))
}

function getLooseItemIds(order: string[], fixedPositions: Map<number, string>) {
  const fixedItemIds = new Set(fixedPositions.values())

  return order.filter(itemId => !fixedItemIds.has(itemId))
}

function findNearestLooseSlot(looseSlots: number[], targetIndex: number) {
  if (looseSlots.length === 0) {
    return INDEX_NOT_FOUND
  }

  const nextLooseSlot = looseSlots.findIndex(slot => slot > targetIndex)

  if (nextLooseSlot !== INDEX_NOT_FOUND) {
    return nextLooseSlot
  }

  return looseSlots.length - NEXT_INDEX_OFFSET
}

function fillLooseSlots(length: number, fixedPositions: Map<number, string>, looseItemIds: string[]) {
  const nextOrder: string[] = []
  let looseCursor = 0

  for (let index = 0; index < length; index += 1) {
    const fixedItemId = fixedPositions.get(index)

    if (fixedItemId) {
      nextOrder.push(fixedItemId)
    }
    else {
      nextOrder.push(looseItemIds[looseCursor])
      looseCursor += 1
    }
  }

  return nextOrder
}

function getStartingOrderScore(
  displacement: number,
  exactCount: number,
  orderedPairCount: number,
  adjacentPairCount: number,
  alphaMatchCount: number,
) {
  return displacement
    - exactCount * STARTING_ORDER_EXACT_PENALTY
    - orderedPairCount * STARTING_ORDER_ORDERED_PAIR_PENALTY
    - adjacentPairCount * STARTING_ORDER_ADJACENT_PAIR_PENALTY
    - alphaMatchCount * STARTING_ORDER_ALPHABETICAL_MATCH_PENALTY
}

function seededShuffle(itemIds: string[], seed: number) {
  const rng = createSeededRandom(seed)
  const shuffled = [...itemIds]

  for (let index = shuffled.length - NEXT_INDEX_OFFSET; index > 0; index -= NEXT_INDEX_OFFSET) {
    const swapIndex = Math.floor(rng() * (index + NEXT_INDEX_OFFSET))
    const itemId = shuffled[index]

    shuffled[index] = shuffled[swapIndex]
    shuffled[swapIndex] = itemId
  }

  return shuffled
}

function createSeededRandom(seed: number) {
  let state = seed || RANDOM_FIRST_MULTIPLIER

  return () => {
    state |= 0
    state = state + RANDOM_STATE_INCREMENT | 0

    let next = Math.imul(state ^ state >>> 15, RANDOM_FIRST_MULTIPLIER | state)

    next = next + Math.imul(next ^ next >>> 7, RANDOM_SECOND_MULTIPLIER | next) ^ next

    return ((next ^ next >>> 14) >>> 0) / RANDOM_DIVISOR
  }
}

function hashString(value: string) {
  let hash = HASH_OFFSET_BASIS

  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, HASH_PRIME)
  }

  return hash >>> 0
}

function nextSeed(rng: () => number) {
  return Math.floor(rng() * RANDOM_DIVISOR)
}

function countExact(order: string[], answerOrder: string[]) {
  return order.filter((itemId, index) => itemId === answerOrder[index]).length
}

function countAdjacentAnswerPairs(order: string[], answerOrder: string[]) {
  const correctIndexById = new Map(answerOrder.map((itemId, index) => [itemId, index]))
  let count = 0

  for (let index = 0; index < order.length - NEXT_INDEX_OFFSET; index += NEXT_INDEX_OFFSET) {
    const currentCorrectIndex = correctIndexById.get(order[index])
    const nextCorrectIndex = correctIndexById.get(order[index + NEXT_INDEX_OFFSET])

    if (currentCorrectIndex !== undefined && nextCorrectIndex !== undefined && Math.abs(currentCorrectIndex - nextCorrectIndex) === 1) {
      count += 1
    }
  }

  return count
}

function sumDisplacement(order: string[], answerOrder: string[]) {
  const correctIndexById = new Map(answerOrder.map((itemId, index) => [itemId, index]))

  return order.reduce((total, itemId, guessIndex) => {
    const correctIndex = correctIndexById.get(itemId) ?? guessIndex

    return total + Math.abs(guessIndex - correctIndex)
  }, 0)
}
