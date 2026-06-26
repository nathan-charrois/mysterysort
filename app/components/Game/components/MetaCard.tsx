import { Paper, Text } from '@mantine/core'

type MetaCardProps = {
  label: string
  value: number | string
  tone?: string
}

export function MetaCard({ label, value, tone = 'dimmed' }: MetaCardProps) {
  return (
    <Paper
      p="sm"
      withBorder
      style={theme => ({
        backgroundColor: theme.other.surface as string,
      })}
    >
      <Text size="xs" c="dimmed">{label}</Text>
      <Text fw={700} c={tone}>{value}</Text>
    </Paper>
  )
}
