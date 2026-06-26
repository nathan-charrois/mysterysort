import { useEffect, useMemo, useState } from 'react'
import { Box, Divider, Paper, Stack, Table, Text, Title } from '@mantine/core'

import { useGame } from '~/components/Game/hooks/useGame'
import {
  buildScoreInput,
  getLeaderboard,
  getStoredPlayerId,
  type Leaderboard,
  type LeaderboardEntry,
  savePlayScore,
} from '~/utils/api'

function isCurrentPlayer(entry: LeaderboardEntry, playerId?: string) {
  return Boolean(playerId && entry.playerId === playerId)
}

function formatGuessCount(entry: LeaderboardEntry) {
  return `${entry.guessCount}/${entry.maxGuesses}`
}

function getVisibleEntries(leaderboard: Leaderboard, playerId?: string) {
  const currentPlayerIsRanked = leaderboard.entries.some(entry => isCurrentPlayer(entry, playerId))

  if (!leaderboard.currentPlayerEntry || currentPlayerIsRanked) {
    return {
      entries: leaderboard.entries,
      separatedCurrentPlayerEntry: null,
    }
  }

  return {
    entries: leaderboard.entries,
    separatedCurrentPlayerEntry: leaderboard.currentPlayerEntry,
  }
}

export function GameLeaderboard() {
  const { puzzle, save } = useGame()
  const [leaderboard, setLeaderboard] = useState<Leaderboard | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [loadFailed, setLoadFailed] = useState(false)
  const playerId = getStoredPlayerId()

  useEffect(() => {
    let isMounted = true

    async function loadLeaderboard() {
      setIsLoading(true)
      setLoadFailed(false)

      try {
        if (playerId) {
          await savePlayScore(buildScoreInput(playerId, puzzle, save))
        }

        const nextLeaderboard = await getLeaderboard(puzzle.catalogSlug, playerId)

        if (isMounted) {
          setLeaderboard(nextLeaderboard)
        }
      }
      catch {
        if (isMounted) {
          setLoadFailed(true)
        }
      }
      finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    void loadLeaderboard()

    return () => {
      isMounted = false
    }
  }, [playerId, puzzle, save])

  const visibleEntries = useMemo(() => {
    if (!leaderboard) {
      return {
        entries: [],
        separatedCurrentPlayerEntry: null,
      }
    }

    return getVisibleEntries(leaderboard, playerId)
  }, [leaderboard, playerId])

  if (isLoading) {
    return (
      <Paper p="md" withBorder>
        <Text size="sm" c="dimmed">Loading leaderboard...</Text>
      </Paper>
    )
  }

  if (loadFailed || !leaderboard) {
    return (
      <Paper p="md" withBorder>
        <Text size="sm" c="dimmed">Leaderboard unavailable.</Text>
      </Paper>
    )
  }

  if (!visibleEntries.entries.length && !visibleEntries.separatedCurrentPlayerEntry) {
    return (
      <Paper p="md" withBorder>
        <Title order={3} size="h4">Leaderboard</Title>
        <Text size="sm" c="dimmed" mt={4}>No scores yet.</Text>
      </Paper>
    )
  }

  return (
    <Paper p="md" withBorder>
      <Stack gap="sm">
        <Box>
          <Title order={3} size="h4">Leaderboard</Title>
          <Text size="sm" c="dimmed">{`Top ${leaderboard.limit} solved scores`}</Text>
        </Box>
        <Table verticalSpacing="xs" horizontalSpacing="sm">
          <Table.Thead>
            <Table.Tr>
              <Table.Th>#</Table.Th>
              <Table.Th>Player</Table.Th>
              <Table.Th>Score</Table.Th>
              <Table.Th>Guesses</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {visibleEntries.entries.map(entry => (
              <LeaderboardRow
                key={entry.playerId}
                entry={entry}
                isHighlighted={isCurrentPlayer(entry, playerId)}
              />
            ))}
            {visibleEntries.separatedCurrentPlayerEntry
              ? (
                  <>
                    <Table.Tr>
                      <Table.Td colSpan={4}>
                        <Divider label="Your rank" labelPosition="center" />
                      </Table.Td>
                    </Table.Tr>
                    <LeaderboardRow entry={visibleEntries.separatedCurrentPlayerEntry} isHighlighted />
                  </>
                )
              : null}
          </Table.Tbody>
        </Table>
      </Stack>
    </Paper>
  )
}

function LeaderboardRow({ entry, isHighlighted }: { entry: LeaderboardEntry, isHighlighted: boolean }) {
  return (
    <Table.Tr
      style={theme => ({
        backgroundColor: isHighlighted ? theme.colors.exact[0] : undefined,
      })}
    >
      <Table.Td>
        <Text fw={isHighlighted ? 750 : 500}>{entry.rank}</Text>
      </Table.Td>
      <Table.Td>
        <Text fw={isHighlighted ? 750 : 500}>{entry.username}</Text>
      </Table.Td>
      <Table.Td>
        <Text fw={isHighlighted ? 750 : 500}>{entry.score}</Text>
      </Table.Td>
      <Table.Td>
        <Text fw={isHighlighted ? 750 : 500}>{formatGuessCount(entry)}</Text>
      </Table.Td>
    </Table.Tr>
  )
}
