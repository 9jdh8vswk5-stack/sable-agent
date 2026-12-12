import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { crews } from '~/lib/crews'
import { getCrewSpecialists } from '~/lib/crews'

export const Route = createFileRoute('/')({
  component: RunPage,
})

function RunPage() {
  const [selectedCrew, setSelectedCrew] = useState('morning-brief')
  const [mission, setMission] = useState(
    'A billing fix is ready. Can we ship it on Friday? Price a 6-seat Floor plan for a year, and name who owns the call if it breaks.'
  )
  const [running, setRunning] = useState(false)

  const crew = crews.find((c) => c.id === selectedCrew)
  const specialists = getCrewSpecialists(selectedCrew)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Run</h1>
        <p className="mt-1 text-zinc-400">
          Pick a crew and a mission. Desk check is one specialist. Morning brief is three, so it costs more.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Crew selection */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-zinc-300">Crew</label>
          <div className="space-y-2">
            {crews.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCrew(c.id)}
                className={`w-full rounded-lg border px-4 py-3 text-left transition ${
                  selectedCrew === c.id
                    ? 'border-emerald-500/50 bg-emerald-500/10'
                    : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700'
                }`}
              >
                <div className="font-medium">{c.name}</div>
                <div className="text-sm text-zinc-500">
                  {c.type} · {c.specialistIds.length} specialist{c.specialistIds.length > 1 ? 's' : ''}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Mission */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-zinc-300">Mission</label>
          <textarea
            value={mission}
            onChange={(e) => setMission(e.target.value)}
            rows={6}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-sm outline-none focus:border-zinc-600"
            placeholder="Describe the mission..."
          />
          <button
            disabled={running || !mission.trim()}
            onClick={() => setRunning(true)}
            className="w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-500 disabled:opacity-50"
          >
            {running ? 'Running...' : 'Run mission'}
          </button>
        </div>
      </div>

      {/* Selected crew preview */}
      {crew && (
        <div className="rounded-lg border border-zinc-800 bg-zinc-900/30 p-5">
          <div className="mb-3 text-sm text-zinc-400">
            {crew.name} · {crew.type}
          </div>
          <div className="flex flex-wrap gap-3">
            {specialists.map((s) =>
              s ? (
                <div
                  key={s.id}
                  className="rounded-md border border-zinc-700 bg-zinc-800/50 px-3 py-2 text-sm"
                >
                  <div className="font-medium">{s.name}</div>
                  <div className="text-xs text-zinc-500">{s.role}</div>
                </div>
              ) : null
            )}
          </div>
        </div>
      )}

      {running && (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-5 text-sm text-amber-200/80">
          Mission execution is stubbed in this scaffold. Next step: wire real Grok calls + tool use.
        </div>
      )}
    </div>
  )
}
