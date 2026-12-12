import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800 px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xl font-semibold tracking-tight">Sable</span>
            <span className="text-sm text-zinc-500">Agent platform</span>
          </div>
          <nav className="flex gap-6 text-sm">
            <Link to="/" className="text-zinc-400 hover:text-white [&.active]:text-white">
              Run
            </Link>
            <Link to="/crews" className="text-zinc-400 hover:text-white [&.active]:text-white">
              Crews
            </Link>
            <Link to="/agents" className="text-zinc-400 hover:text-white [&.active]:text-white">
              Agents
            </Link>
            <Link to="/notes" className="text-zinc-400 hover:text-white [&.active]:text-white">
              Notes
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}
