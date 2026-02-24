import { env } from '@/env'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {
  console.log('env', { ...env })
  console.log('import meta env', { ...import.meta.env })
  return <h1 style={{ fontWeight: 700 }}>Hello world</h1>
}
