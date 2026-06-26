import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Anchor, Box, Paper, Stack, Table, Text, Title } from '@mantine/core'

import { useGame } from '~/components/Game/hooks/useGame'
import {
  buildScoreInput,
  getLeaderboard,
  getOrCreateStoredPlayer,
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

export function GameLeaderboard() {
  const { puzzle, save } = useGame()
  const [leaderboard, setLeaderboard] = useState<Leaderboard | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [loadFailed, setLoadFailed] = useState(false)
  const [playerId, setPlayerId] = useState(getStoredPlayerId)

  useEffect(() => {
    let isMounted = true

    async function loadLeaderboard() {
      setIsLoading(true)
      setLoadFailed(false)

      try {
        const player = await getOrCreateStoredPlayer()

        setPlayerId(player.id)
        await savePlayScore(buildScoreInput(player.id, puzzle, save))

        const nextLeaderboard = await getLeaderboard(puzzle.catalogSlug)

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
  }, [puzzle, save])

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

  if (!leaderboard.entries.length) {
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
          <Text size="sm" c="dimmed">All completed scores for this puzzle</Text>
        </Box>
        <Table verticalSpacing="xs" horizontalSpacing="sm">
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Player</Table.Th>
              <Table.Th>Score</Table.Th>
              <Table.Th>Guess #</Table.Th>
              <Table.Th>Rank #</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {leaderboard.entries.map(entry => (
              <LeaderboardRow
                key={entry.playerId}
                entry={entry}
                isHighlighted={isCurrentPlayer(entry, playerId)}
              />
            ))}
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
        <Anchor component={Link} to={`/player/${entry.playerId}`} fw={isHighlighted ? 750 : 500}>
          {entry.username}
        </Anchor>
      </Table.Td>
      <Table.Td>
        <Text fw={isHighlighted ? 750 : 500}>{entry.score}</Text>
      </Table.Td>
      <Table.Td>
        <Text fw={isHighlighted ? 750 : 500}>{formatGuessCount(entry)}</Text>
      </Table.Td>
      <Table.Td>
        <Text fw={isHighlighted ? 750 : 500}>{entry.rank}</Text>
      </Table.Td>
    </Table.Tr>
  )
}
