import { type MetaArgs, useSearchParams } from 'react-router'

import { AppLayout } from '~/components/AppLayout/AppLayout'
import { CatalogButton } from '~/components/Game/components/CatalogButton'
import { GameBadges } from '~/components/Game/components/GameBadges'
import GameComponent from '~/components/Game/Game'
import { GameProvider } from '~/components/Game/GameProvider'
import AppProvider from '~/components/Providers/AppProvider'
import {
  APP_TAGLINE,
  CATALOG_QUERY_OPEN_VALUE,
  CATALOG_QUERY_PARAM,
} from '~/constants'

export function meta({ }: MetaArgs) {
  return [
    { title: 'Mystery Sort - Guess the hidden sort!' },
  ]
}

export default function Game() {
  const [searchParams] = useSearchParams()

  return (
    <AppProvider>
      <GameProvider catalogOpenFromRoute={searchParams.get(CATALOG_QUERY_PARAM) === CATALOG_QUERY_OPEN_VALUE}>
        <AppLayout
          badges={<GameBadges />}
          nav={<CatalogButton />}
          title="Daily puzzle"
          subtitle={APP_TAGLINE}
        >
          <GameComponent />
        </AppLayout>
      </GameProvider>
    </AppProvider>
  )
}
