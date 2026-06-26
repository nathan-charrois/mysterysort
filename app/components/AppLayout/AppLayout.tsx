import { type ReactNode } from 'react'
import { Box, Container, Group, Stack, Text, Title } from '@mantine/core'

import { Logo } from '~/components/AppLayout/Logo'
import { PlayerProfile } from '~/components/AppLayout/PlayerProfile'
import {
  APP_CONTAINER_SIZE,
  APP_TAGLINE,
} from '~/constants'

type AppLayoutProps = {
  children: ReactNode
  badges?: ReactNode
  nav?: ReactNode
  title?: string
  subtitle?: string
}

export function AppLayout({ children, badges, nav, title, subtitle = APP_TAGLINE }: AppLayoutProps) {
  return (
    <Box
      mih="100vh"
      style={theme => ({
        backgroundColor: theme.other.appBackground as string,
        color: theme.other.text as string,
      })}
    >
      <Container size={APP_CONTAINER_SIZE} px="md" py={{ base: 'md', sm: 'xl' }}>
        <Stack gap="lg">
          <Group justify="space-between" align="flex-start" gap="md">
            <Stack gap="xs">
              <Logo />
              {badges}
              {title
                ? (
                    <Box>
                      <Title order={1}>{title}</Title>
                      <Text c="dimmed" size="sm">{subtitle}</Text>
                    </Box>
                  )
                : null}
            </Stack>
            <Group gap="xs" justify="flex-end">
              <PlayerProfile />
              {nav}
            </Group>
          </Group>
          {children}
        </Stack>
      </Container>
    </Box>
  )
}
