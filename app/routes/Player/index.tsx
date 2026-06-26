import { type MetaArgs, useNavigate, useParams, useSearchParams } from 'react-router'

import { AppLayout } from '~/components/AppLayout/AppLayout'
import { CatalogButton } from '~/components/Game/components/CatalogButton'
import { GameBadges } from '~/components/Game/components/GameBadges'
import GameComponent from '~/components/Game/Game'
import { GameProvider } from '~/components/Game/GameProvider'
import { PlayerModal } from '~/components/Player/PlayerModal'
import AppProvider from '~/components/Providers/AppProvider'
import {
  APP_TAGLINE,
  CATALOG_QUERY_OPEN_VALUE,
  CATALOG_QUERY_PARAM,
} from '~/constants'

export function meta({ params }: MetaArgs) {
  return [
    { title: params.playerId ? 'Mystery Sort - Player' : 'Mystery Sort - Guess the hidden sort!' },
  ]
}

export default function Player() {
  const { playerId } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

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
          {playerId ? <PlayerModal opened playerId={playerId} onClose={() => navigate('/')} /> : null}
        </AppLayout>
      </GameProvider>
    </AppProvider>
  )
}
