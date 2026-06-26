import { route, type RouteConfig } from '@react-router/dev/routes'

export default [
  route('/', 'routes/Game/index.tsx', { id: 'game' }),
  route('/:catalogSlug', 'routes/Catalog/index.tsx', { id: 'catalogSlug' }),
] satisfies RouteConfig
