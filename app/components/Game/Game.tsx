import { Alert, Stack } from '@mantine/core'

import { AnswerReveal } from '~/components/Game/components/AnswerReveal'
import { CatalogModal } from '~/components/Game/components/CatalogModal'
import { GameActions } from '~/components/Game/components/GameActions'
import { GameLeaderboard } from '~/components/Game/components/GameLeaderboard'
import { LastGuessStrip } from '~/components/Game/components/LastGuessStrip'
import { useGame } from '~/components/Game/hooks/useGame'
import { Sort } from '~/components/Sort/Sort'

const EMPTY_FEEDBACK = {}
const EMPTY_ITEM_IDS = new Set<string>()

export default function Game() {
  const game = useGame()
  const sortItems = game.isPlaying ? game.orderedItems : game.puzzle.items
  const visibleFeedback = game.isPlaying ? game.visibleFeedback : EMPTY_FEEDBACK
  const visiblePairAfterItemIds = game.isPlaying ? game.visiblePairAfterItemIds : EMPTY_ITEM_IDS
  const lockedItemIds = game.isPlaying ? game.lockedItemIds : EMPTY_ITEM_IDS
  const pinnedItemIds = game.isPlaying ? game.pinnedItemIds : EMPTY_ITEM_IDS

  return (
    <>
      <Stack gap="lg">
        {game.puzzleNotFound && (
          <Alert color="close" variant="light">
            That puzzle slug was not found, so today's puzzle is showing.
          </Alert>
        )}

        {game.isPlaying ? <LastGuessStrip /> : <AnswerReveal />}

        <Sort
          items={sortItems}
          visibleFeedback={visibleFeedback}
          visiblePairAfterItemIds={visiblePairAfterItemIds}
          lockedItemIds={lockedItemIds}
          pinnedItemIds={pinnedItemIds}
          isDisabled={!game.isPlaying}
          showAnswerDetails={!game.isPlaying}
          onReorderItem={game.reorderItem}
          onMoveItem={game.moveItem}
          onTogglePinnedItem={game.togglePinnedItem}
        />

        {game.isPlaying ? <GameActions /> : <GameLeaderboard />}
      </Stack>
      <CatalogModal />
    </>
  )
}
