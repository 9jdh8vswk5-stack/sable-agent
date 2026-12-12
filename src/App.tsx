import { Routes, Route, NavLink } from 'react-router-dom'
import RunPage from './pages/RunPage'
import CrewsPage from './pages/CrewsPage'
import AgentsPage from './pages/AgentsPage'
import NotesPage from './pages/NotesPage'

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 ring-1 ring-emerald-500/30">
              <span className="text-sm font-bold text-emerald-400">S</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-[15px] font-semibold tracking-tight">Sable</span>
              <span className="hidden text-xs text-zinc-500 sm:inline">Agent platform</span>
            </div>
          </div>

          <nav className="flex items-center gap-1">
            {[
              { to: '/', label: 'Run' },
              { to: '/crews', label: 'Crews' },
              { to: '/agents', label: 'Agents' },
              { to: '/notes', label: 'Notes' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-md px-3 py-1.5 text-sm transition ${
                    isActive
                      ? 'bg-zinc-800 text-white'
                      : 'text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10">
        <Routes>
          <Route path="/" element={<RunPage />} />
          <Route path="/crews" element={<CrewsPage />} />
          <Route path="/agents" element={<AgentsPage />} />
          <Route path="/notes" element={<NotesPage />} />
        </Routes>
      </main>
    </div>
  )
}
