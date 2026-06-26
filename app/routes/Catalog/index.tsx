import { type MetaArgs, useParams, useSearchParams } from 'react-router'

import { AppLayout } from '~/components/AppLayout/AppLayout'
import { CatalogButton } from '~/components/Game/components/CatalogButton'
import { GameBadges } from '~/components/Game/components/GameBadges'
import Game from '~/components/Game/Game'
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

export default function Catalog() {
  const { entryId } = useParams()
  const [searchParams] = useSearchParams()
  const opensCatalogRoute = !entryId || searchParams.get(CATALOG_QUERY_PARAM) === CATALOG_QUERY_OPEN_VALUE

  return (
    <AppProvider>
      <GameProvider selectedCatalogSlug={entryId} catalogOpenFromRoute={opensCatalogRoute}>
        <AppLayout
          badges={<GameBadges />}
          nav={<CatalogButton />}
          title="Daily puzzle"
          subtitle={APP_TAGLINE}
        >
          <Game />
        </AppLayout>
      </GameProvider>
    </AppProvider>
  )
}
