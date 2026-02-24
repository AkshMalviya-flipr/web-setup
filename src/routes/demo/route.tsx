import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/demo')({
  component: RouteComponent,
})

function RouteComponent() {
  console.log('first', import.meta.env.BASE_URL)
  return <div>Hello "/demo"!</div>
}
