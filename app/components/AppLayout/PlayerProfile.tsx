import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import {
  CheckmarkCircle02Icon,
  Edit01Icon,
  User02Icon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { ActionIcon, Group, Text, TextInput, UnstyledButton } from '@mantine/core'

import {
  ICON_SIZE,
  ICON_STROKE_WIDTH,
} from '~/constants'
import {
  getOrCreateStoredPlayer,
  type Player,
  updatePlayerUsername,
} from '~/utils/api'

const PROFILE_ICON_SIZE = 16

export function PlayerProfile() {
  const navigate = useNavigate()
  const [player, setPlayer] = useState<Player | null>(null)
  const [draftUsername, setDraftUsername] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    let isMounted = true

    getOrCreateStoredPlayer()
      .then((nextPlayer) => {
        if (!isMounted) {
          return
        }

        setPlayer(nextPlayer)
        setDraftUsername(nextPlayer.username)
      })
      .catch(() => {
        if (isMounted) {
          setPlayer(null)
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  async function saveUsername() {
    const trimmedUsername = draftUsername.trim()

    if (!player || !trimmedUsername || trimmedUsername === player.username) {
      setIsEditing(false)
      setDraftUsername(player?.username ?? '')
      return
    }

    setIsSaving(true)

    try {
      const updatedPlayer = await updatePlayerUsername(player.id, trimmedUsername)

      setPlayer(updatedPlayer)
      setDraftUsername(updatedPlayer.username)
      setIsEditing(false)
    }
    finally {
      setIsSaving(false)
    }
  }

  if (!player) {
    return null
  }

  if (isEditing) {
    return (
      <Group gap={4} wrap="nowrap">
        <TextInput
          aria-label="Username"
          value={draftUsername}
          size="xs"
          maw={150}
          onChange={event => setDraftUsername(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              void saveUsername()
            }
          }}
        />
        <ActionIcon
          aria-label="Save username"
          color="mystery"
          variant="light"
          loading={isSaving}
          onClick={() => void saveUsername()}
        >
          <HugeiconsIcon icon={CheckmarkCircle02Icon} size={ICON_SIZE} strokeWidth={ICON_STROKE_WIDTH} />
        </ActionIcon>
      </Group>
    )
  }

  return (
    <Group gap={6} wrap="nowrap">
      <UnstyledButton onClick={() => navigate(`/player/${player.id}`)}>
        <Group gap={6} wrap="nowrap">
          <HugeiconsIcon icon={User02Icon} size={PROFILE_ICON_SIZE} strokeWidth={ICON_STROKE_WIDTH} />
          <Text size="sm" fw={650}>{player.username}</Text>
        </Group>
      </UnstyledButton>
      <ActionIcon
        aria-label="Edit username"
        size="sm"
        color="mystery"
        variant="subtle"
        onClick={() => setIsEditing(true)}
      >
        <HugeiconsIcon icon={Edit01Icon} size={PROFILE_ICON_SIZE} strokeWidth={ICON_STROKE_WIDTH} />
      </ActionIcon>
    </Group>
  )
}
