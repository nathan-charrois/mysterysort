import { Alert, Stack } from '@mantine/core'

import { AnswerReveal } from '~/components/Game/components/AnswerReveal'
import { CatalogModal } from '~/components/Game/components/CatalogModal'
import { GameActions } from '~/components/Game/components/GameActions'
import { GameMeta } from '~/components/Game/components/GameMeta'
import { LastGuessStrip } from '~/components/Game/components/LastGuessStrip'
import { useGame } from '~/components/Game/hooks/useGame'
import { Sort } from '~/components/Sort/Sort'

export default function Game() {
  const game = useGame()

  return (
    <>
      <Stack gap="lg">
        {game.puzzleNotFound
          ? (
              <Alert color="close" variant="light">
                That puzzle slug was not found, so today's puzzle is showing.
              </Alert>
            )
          : null}

        <GameMeta />
        <LastGuessStrip />

        <Sort
          items={game.orderedItems}
          visibleFeedback={game.visibleFeedback}
          visiblePairAfterItemIds={game.visiblePairAfterItemIds}
          lockedItemIds={game.lockedItemIds}
          pinnedItemIds={game.pinnedItemIds}
          isDisabled={!game.isPlaying}
          onReorderItem={game.reorderItem}
          onMoveItem={game.moveItem}
          onTogglePinnedItem={game.togglePinnedItem}
        />

        {game.isPlaying ? <GameActions /> : <AnswerReveal />}
      </Stack>
      <CatalogModal />
    </>
  )
}
