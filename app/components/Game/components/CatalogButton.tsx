import { CatalogueIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Button } from '@mantine/core'

import { useGame } from '~/components/Game/hooks/useGame'
import {
  ICON_SIZE,
  ICON_STROKE_WIDTH,
} from '~/constants'

export function CatalogButton() {
  const { openCatalog } = useGame()

  return (
    <Button
      variant="subtle"
      color="mystery"
      onClick={openCatalog}
      leftSection={<HugeiconsIcon icon={CatalogueIcon} size={ICON_SIZE} strokeWidth={ICON_STROKE_WIDTH} />}
    >
      Catalog
    </Button>
  )
}
