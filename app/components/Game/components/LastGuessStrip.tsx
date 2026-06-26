import { Paper, Text } from '@mantine/core'

import { useGame } from '~/components/Game/hooks/useGame'

export function LastGuessStrip() {
  const { latestGuess, save } = useGame()

  if (!latestGuess) {
    return (
      <Paper
        p="sm"
        withBorder
        style={theme => ({
          backgroundColor: theme.other.surface as string,
        })}
      >
        <Text size="sm" c="dimmed" ta="center">No guesses yet.</Text>
      </Paper>
    )
  }

  const { exact, close, far, pairs } = latestGuess.summary

  return (
    <Paper
      p="sm"
      withBorder
      style={theme => ({
        backgroundColor: theme.other.surface as string,
      })}
    >
      <Text size="sm" fw={600}>
        Last guess:
        {' '}
        {exact}
        {' '}
        exact |
        {' '}
        {close}
        {' '}
        close |
        {' '}
        {far}
        {' '}
        far |
        {' '}
        {pairs}
        {' '}
        pairs
      </Text>
      {save.feedbackCleared && save.status === 'playing'
        ? <Text size="xs" c="dimmed">Current close/far feedback has cleared.</Text>
        : null}
    </Paper>
  )
}
