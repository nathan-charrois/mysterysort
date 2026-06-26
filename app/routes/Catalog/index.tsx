import { type MetaArgs, useParams } from 'react-router'

import AppProvider from '~/components/Providers/AppProvider'

export function meta({ }: MetaArgs) {
  return [
    { title: 'Myster Sort - Guess the hidden sort!' },
  ]
}

export default function Catalog() {
  const { catalogId } = useParams()

  return (
    <AppProvider catalogId={catalogId}>
      Catalog
    </AppProvider>
  )
}
