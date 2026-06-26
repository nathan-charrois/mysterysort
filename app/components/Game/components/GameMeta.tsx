import { SimpleGrid } from '@mantine/core'

import { MetaCard } from '~/components/Game/components/MetaCard'
import { useGame } from '~/components/Game/hooks/useGame'
import { LOW_GUESSES_LEFT } from '~/constants'

export function GameMeta() {
  const { guessesLeft, puzzle, save } = useGame()

  return (
    <SimpleGrid cols={{ base: 1, xs: 3 }} spacing="xs">
      <MetaCard label="Items" value={puzzle.items.length} />
      <MetaCard label="Guesses used" value={`${save.guessCount} / ${save.maxGuesses}`} />
      <MetaCard label="Guesses left" value={guessesLeft} tone={guessesLeft === LOW_GUESSES_LEFT ? 'red' : 'dimmed'} />
    </SimpleGrid>
  )
}
