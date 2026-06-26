import { useContext } from 'react'

import { GameContext } from '~/components/Game/context/GameContext'

export function useGame() {
  const game = useContext(GameContext)

  if (!game) {
    throw new Error('useGame must be used within GameProvider')
  }

  return game
}
