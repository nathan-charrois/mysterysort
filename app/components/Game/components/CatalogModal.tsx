import { Badge, Box, Group, Modal, Paper, Stack, Text } from '@mantine/core'

import { useGame } from '~/components/Game/hooks/useGame'
import {
  getStatusColor,
  getStatusLabel,
} from '~/components/Game/logic/game'
import {
  ACTIVE_ITEM_INSET_SHADOW_WIDTH,
  PUZZLE_NUMBER_PAD_LENGTH,
} from '~/constants'
import { PUZZLES } from '~/data/puzzles'
import { formatPuzzleDate } from '~/utils/date'

export function CatalogModal() {
  const {
    catalogOpened,
    closeCatalog,
    history,
    puzzle: activePuzzle,
    selectPuzzle,
  } = useGame()

  return (
    <Modal opened={catalogOpened} onClose={closeCatalog} title="Puzzle catalog" size="lg" centered>
      <Stack gap="md">
        <Group grow>
          <CatalogStat label="Played" value={history.stats.played} />
          <CatalogStat label="Won" value={history.stats.won} />
          <CatalogStat label="Streak" value={history.stats.currentStreak} />
        </Group>

        <Stack gap="xs">
          {PUZZLES.map((puzzle) => {
            const save = history.games[puzzle.name]
            const isActive = puzzle.name === activePuzzle.name

            return (
              <Paper
                component="button"
                type="button"
                key={puzzle.name}
                onClick={() => selectPuzzle(puzzle)}
                p="sm"
                withBorder
                style={theme => ({
                  backgroundColor: theme.other.surface as string,
                  borderColor: isActive ? theme.colors.exact[6] : theme.other.border as string,
                  boxShadow: isActive ? `inset ${ACTIVE_ITEM_INSET_SHADOW_WIDTH}px 0 0 ${theme.colors.exact[6]}` : undefined,
                  color: theme.other.text as string,
                  cursor: 'pointer',
                  textAlign: 'left',
                  width: '100%',
                })}
              >
                <Group justify="space-between" align="center" gap="md">
                  <Box>
                    <Group gap="xs" mb="xs">
                      <Badge variant="light" color="mystery">
                        #
                        {puzzle.number.toString().padStart(PUZZLE_NUMBER_PAD_LENGTH, '0')}
                      </Badge>
                      <Text size="xs" c="dimmed">{formatPuzzleDate(puzzle.date)}</Text>
                    </Group>
                    <Text fw={650}>{puzzle.name}</Text>
                    <Text size="xs" c="dimmed">
                      {puzzle.items.length}
                      {' '}
                      item mystery
                    </Text>
                  </Box>
                  <Box ta="right">
                    <Badge color={getStatusColor(save?.status ?? 'playing')} variant={save ? 'light' : 'outline'}>
                      {save ? getStatusLabel(save.status) : 'New'}
                    </Badge>
                    {save
                      ? (
                          <Text size="xs" c="dimmed" mt="xs">
                            {save.guessCount}
                            {' '}
                            guesses
                          </Text>
                        )
                      : null}
                  </Box>
                </Group>
              </Paper>
            )
          })}
        </Stack>
      </Stack>
    </Modal>
  )
}

function CatalogStat({ label, value }: { label: string, value: number }) {
  return (
    <Paper
      p="sm"
      withBorder
      style={theme => ({
        backgroundColor: theme.other.surface as string,
      })}
    >
      <Text size="xs" c="dimmed">{label}</Text>
      <Text fw={700}>{value}</Text>
    </Paper>
  )
}
