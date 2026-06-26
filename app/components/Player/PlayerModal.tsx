import { useEffect, useState } from 'react'
import { Group, Modal, Paper, Stack, Text, Title } from '@mantine/core'

import {
  getPlayer,
  getPlayerStats,
  type Player,
  type PlayerStats,
} from '~/utils/api'

type PlayerModalProps = {
  opened: boolean
  playerId: string
  onClose: () => void
}

export function PlayerModal({ opened, playerId, onClose }: PlayerModalProps) {
  const [player, setPlayer] = useState<Player | null>(null)
  const [stats, setStats] = useState<PlayerStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [loadFailed, setLoadFailed] = useState(false)

  useEffect(() => {
    let isMounted = true

    async function loadPlayer() {
      setIsLoading(true)
      setLoadFailed(false)

      try {
        const [nextPlayer, nextStats] = await Promise.all([
          getPlayer(playerId),
          getPlayerStats(playerId),
        ])

        if (!isMounted) {
          return
        }

        setPlayer(nextPlayer)
        setStats(nextStats)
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

    void loadPlayer()

    return () => {
      isMounted = false
    }
  }, [playerId])

  return (
    <Modal opened={opened} onClose={onClose} title="Player" centered>
      {isLoading
        ? <Text size="sm" c="dimmed">Loading player...</Text>
        : null}

      {!isLoading && loadFailed
        ? <Text size="sm" c="dimmed">Player unavailable.</Text>
        : null}

      {!isLoading && !loadFailed && player && stats
        ? (
            <Stack gap="md">
              <Title order={2} size="h3">{player.username}</Title>
              <Group grow>
                <PlayerStat label="Games played" value={stats.played} />
                <PlayerStat label="Won" value={stats.won} />
                <PlayerStat label="Streak" value={stats.currentStreak} />
              </Group>
            </Stack>
          )
        : null}
    </Modal>
  )
}

function PlayerStat({ label, value }: { label: string, value: number }) {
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
