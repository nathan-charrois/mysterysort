import {
  createPlayer,
  getPlayer,
  getPlayerStats,
  updatePlayer,
} from '../models/playerModel.js'

export function createPlayerController(request, response) {
  const player = createPlayer(request.body?.username)

  response.status(201).json({ player })
}

export function getPlayerController(request, response) {
  const player = getPlayer(request.params.playerId)

  if (!player) {
    response.status(404).json({ error: 'Player not found.' })
    return
  }

  response.json({ player })
}

export function getPlayerStatsController(request, response) {
  if (!getPlayer(request.params.playerId)) {
    response.status(404).json({ error: 'Player not found.' })
    return
  }

  response.json({ stats: getPlayerStats(request.params.playerId) })
}

export function updatePlayerController(request, response) {
  if (typeof request.body?.username !== 'string') {
    response.status(400).json({ error: 'Username is required.' })
    return
  }

  const player = updatePlayer(request.params.playerId, request.body.username)

  if (!player) {
    response.status(400).json({ error: 'Username is required.' })
    return
  }

  response.json({ player })
}
