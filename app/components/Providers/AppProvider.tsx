import { MantineProvider } from '@mantine/core'

type Props = {
  children: React.ReactNode
  catalogId?: string
}

export default function AppProvider({ children, catalogId }: Props) {
  return (
    <MantineProvider>
      {children}
      {catalogId}
    </MantineProvider>
  )
}
