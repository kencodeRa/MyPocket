import { createFileRoute } from '@tanstack/react-router'
import Login from "@/components/login"

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  return(
    <Login />
  )
}
