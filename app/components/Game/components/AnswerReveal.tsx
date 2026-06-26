import { Badge, Box, Stack, Text, Title } from '@mantine/core'

import { useGame } from '~/components/Game/hooks/useGame'
import {
  getEndStateLabel,
  getStatusColor,
} from '~/components/Game/logic/game'
import { getPuzzleAxisDefinition } from '~/data/axes'

export function AnswerReveal() {
  const { puzzle, save } = useGame()
  const axis = getPuzzleAxisDefinition(puzzle)

  return (
    <Stack gap="md">
      <Box>
        <Badge color={getStatusColor(save.status)} mb="xs">
          {getEndStateLabel(save.status)}
        </Badge>
        <Title order={2}>{axis.label}</Title>
        <Text c="dimmed" size="sm">{axis.answerLabel}</Text>
        <Text mt="sm">{puzzle.explanation}</Text>
      </Box>
    </Stack>
  )
}
