import { Badge, Box, Divider, Group, Paper, Stack, Text, ThemeIcon, Title } from '@mantine/core'

import { GameLeaderboard } from '~/components/Game/components/GameLeaderboard'
import { useGame } from '~/components/Game/hooks/useGame'
import {
  getEndStateLabel,
  getStatusColor,
} from '~/components/Game/logic/game'
import {
  ANSWER_ROW_GRID_COLUMNS,
  DISPLAY_POSITION_OFFSET,
  SORT_TILE_RANK_SIZE,
} from '~/constants'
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
      {save.status === 'won' || save.status === 'lost' ? <GameLeaderboard /> : null}
      <Divider />
      <Stack gap="xs">
        {puzzle.items.map((item, index) => (
          <Paper
            key={item.id}
            p="sm"
            withBorder
            style={theme => ({
              backgroundColor: theme.other.surface as string,
            })}
          >
            <Box
              style={{
                alignItems: 'start',
                display: 'grid',
                gap: 'var(--mantine-spacing-xs)',
                gridTemplateColumns: ANSWER_ROW_GRID_COLUMNS,
              }}
            >
              <ThemeIcon radius="xl" size={SORT_TILE_RANK_SIZE} color="exact" variant="light">
                <Text size="xs" fw={700}>{index + DISPLAY_POSITION_OFFSET}</Text>
              </ThemeIcon>
              <Box miw={0}>
                <Group gap="xs" align="baseline">
                  <Text fw={650}>{item.label}</Text>
                  <Text size="sm" c="dimmed">{item.valueLabel}</Text>
                </Group>
                <Text size="sm" c="dimmed">{item.note}</Text>
              </Box>
            </Box>
          </Paper>
        ))}
      </Stack>
    </Stack>
  )
}
