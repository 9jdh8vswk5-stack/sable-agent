import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { crews, getCrewSpecialists } from '~/lib/crews'

export const Route = createFileRoute('/')({
  component: RunPage,
})

const SAMPLE_MISSIONS = [
  'Who is on call, and when do we escalate?',
  'Can we ship the billing fix on Friday?',
  'Price a 6-seat Floor plan for a year.',
  'A billing fix is ready. Can we ship it on Friday? Price a 6-seat Floor plan for a year, and name who owns the call if it breaks.',
]

function RunPage() {
  const [selectedCrew, setSelectedCrew] = useState('morning-brief')
  const [mission, setMission] = useState(SAMPLE_MISSIONS[3])
  const [running, setRunning] = useState(false)

  const crew = crews.find((c) => c.id === selectedCrew)
  const specialists = getCrewSpecialists(selectedCrew)

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Run</h1>
        <p className="text-sm text-zinc-400">
          Pick a crew and a mission. Desk check is one specialist. Morning brief is three, so it costs more.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
        {/* Left: Crew picker */}
        <div className="space-y-3">
          <div className="text-xs font-medium uppercase tracking-wider text-zinc-500">Crew</div>
          <div className="space-y-2">
            {crews.map((c) => {
              const isActive = selectedCrew === c.id
              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedCrew(c.id)}
                  className={`group w-full rounded-xl border px-4 py-3.5 text-left transition ${
                    isActive
                      ? 'border-emerald-500/40 bg-emerald-500/10 shadow-[0_0_0_1px_rgba(16,185,129,0.15)]'
                      : 'border-zinc-800/80 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900/70'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-medium ${
                      isActive ? 'text-emerald-300' : 'text-zinc-200'
                    }`}>
                      {c.name}
                    </span>
                    <span className="text-[11px] text-zinc-500">{c.type}</span>
                  </div>
                  <div className="mt-1 text-xs text-zinc-500">{c.costNote}</div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right: Mission + preview */}
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-medium uppercase tracking-wider text-zinc-500">Mission</div>
              <div className="flex gap-1.5">
                {SAMPLE_MISSIONS.slice(0, 3).map((m, i) => (
                  <button
                    key={i}
                    onClick={() => setMission(m)}
                    className="rounded-md border border-zinc-800 px-2 py-1 text-[11px] text-zinc-500 transition hover:border-zinc-600 hover:text-zinc-300"
                  >
                    Sample {i + 1}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              value={mission}
              onChange={(e) => setMission(e.target.value)}
              rows={5}
              className="w-full resize-none rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3.5 text-sm leading-relaxed text-zinc-200 outline-none transition placeholder:text-zinc-600 focus:border-zinc-600 focus:ring-1 focus:ring-zinc-700"
              placeholder="Describe the mission..."
            />

            <button
              disabled={running || !mission.trim()}
              onClick={() => setRunning(true)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {running ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Running mission...
                </>
              ) : (
                'Run mission'
              )}
            </button>
          </div>

          {/* Selected crew strip */}
          {crew && (
            <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  {crew.name} · {crew.type}
                </span>
                <span className="text-xs text-zinc-600">{specialists.length} specialist{specialists.length > 1 ? 's' : ''}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {specialists.map((s) =>
                  s ? (
                    <div
                      key={s.id}
                      className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2"
                    >
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-800 text-[10px] font-medium text-zinc-400">
                        {s.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-zinc-200">{s.name}</div>
                        <div className="text-[11px] text-zinc-500">{s.role}</div>
                      </div>
                    </div>
                  ) : null
                )}
              </div>
            </div>
          )}

          {running && (
            <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.04] p-4 text-sm text-amber-200/70">
              <div className="mb-1 font-medium text-amber-300/90">Mission execution is stubbed</div>
              <p>This scaffold shows the UI only. Next step: wire real specialist calls + tool use (Calculate, Recall note) to produce a live trace.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
