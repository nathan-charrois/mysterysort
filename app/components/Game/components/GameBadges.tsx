import { Badge, Group } from '@mantine/core'

import { useGame } from '~/components/Game/hooks/useGame'
import {
  getStatusColor,
  getStatusLabel,
} from '~/components/Game/logic/game'
import { PUZZLE_NUMBER_PAD_LENGTH } from '~/constants'

export function GameBadges() {
  const { puzzle, save } = useGame()

  return (
    <Group gap="xs">
      <Badge variant="light" color="mystery">
        Puzzle #
        {puzzle.number.toString().padStart(PUZZLE_NUMBER_PAD_LENGTH, '0')}
      </Badge>
      <Badge variant="light" color={getStatusColor(save.status)}>{getStatusLabel(save.status)}</Badge>
    </Group>
  )
}
