import {
  CheckmarkCircle02Icon,
  EyeIcon,
  ShuffleIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Button, Group } from '@mantine/core'

import { useGame } from '~/components/Game/hooks/useGame'
import {
  ICON_SIZE,
  ICON_STROKE_WIDTH,
} from '~/constants'

export function GameActions() {
  const {
    revealAnswer,
    shuffleLooseItems,
    submitGuess,
  } = useGame()

  return (
    <Group grow align="stretch">
      <Button
        variant="light"
        color="mystery"
        onClick={shuffleLooseItems}
        leftSection={<HugeiconsIcon icon={ShuffleIcon} size={ICON_SIZE} strokeWidth={ICON_STROKE_WIDTH} />}
      >
        Shuffle loose
      </Button>
      <Button
        color="mystery"
        onClick={submitGuess}
        leftSection={<HugeiconsIcon icon={CheckmarkCircle02Icon} size={ICON_SIZE} strokeWidth={ICON_STROKE_WIDTH} />}
      >
        Submit guess
      </Button>
      <Button
        variant="subtle"
        color="red"
        onClick={revealAnswer}
        leftSection={<HugeiconsIcon icon={EyeIcon} size={ICON_SIZE} strokeWidth={ICON_STROKE_WIDTH} />}
      >
        Reveal
      </Button>
    </Group>
  )
}
