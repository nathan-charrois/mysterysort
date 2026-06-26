import { route, type RouteConfig } from '@react-router/dev/routes'

export default [
  route('/', 'routes/Game/index.tsx', { id: 'game' }),
  route('/catalog', 'routes/Catalog/index.tsx', { id: 'catalog' }),
  route('/catalog/:entryId', 'routes/Catalog/index.tsx', { id: 'catalogEntry' }),
  route('/player/:playerId', 'routes/Player/index.tsx', { id: 'player' }),
] satisfies RouteConfig
