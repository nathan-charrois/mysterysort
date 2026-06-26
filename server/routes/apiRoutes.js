import { Router } from 'express'

import {
  createPlayerController,
  getPlayerController,
  getPlayerStatsController,
  updatePlayerController,
} from '../controllers/playerController.js'
import {
  getLeaderboardController,
  listScoresByPlayerController,
  upsertScoreController,
} from '../controllers/scoreController.js'

export const apiRoutes = Router()

apiRoutes.get('/health', (_request, response) => {
  response.json({ ok: true })
})

apiRoutes.post('/players', createPlayerController)
apiRoutes.get('/players/:playerId', getPlayerController)
apiRoutes.patch('/players/:playerId', updatePlayerController)
apiRoutes.get('/players/:playerId/stats', getPlayerStatsController)
apiRoutes.get('/players/:playerId/scores', listScoresByPlayerController)
apiRoutes.get('/games/:catalogSlug/leaderboard', getLeaderboardController)
apiRoutes.post('/scores', upsertScoreController)
