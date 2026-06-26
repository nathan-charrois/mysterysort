import { route, type RouteConfig } from '@react-router/dev/routes'

export default [
  route('/', 'routes/Game/index.tsx', { id: 'game' }),
  route('/:catalogId', 'routes/Catalog/index.tsx', { id: 'catalogId' }),
] satisfies RouteConfig
