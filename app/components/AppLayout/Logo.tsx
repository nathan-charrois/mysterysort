import { ArrangeByNumbers19Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Group, Text, ThemeIcon } from '@mantine/core'

import {
  APP_NAME,
  ICON_SIZE,
  ICON_STROKE_WIDTH,
  LOGO_SIZE,
} from '~/constants'

export function Logo() {
  return (
    <Group gap="sm" wrap="nowrap">
      <ThemeIcon color="mystery" size={LOGO_SIZE} radius="md">
        <HugeiconsIcon icon={ArrangeByNumbers19Icon} size={ICON_SIZE} strokeWidth={ICON_STROKE_WIDTH} />
      </ThemeIcon>
      <Text fw={750} size="lg">{APP_NAME}</Text>
    </Group>
  )
}
