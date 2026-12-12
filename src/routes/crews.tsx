import { createFileRoute } from '@tanstack/react-router'
import { crews, getCrewSpecialists } from '~/lib/crews'

export const Route = createFileRoute('/crews')({
  component: CrewsPage,
})

function CrewsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Crews</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Pre-defined teams of specialists for different kinds of missions.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {crews.map((crew) => {
          const specialists = getCrewSpecialists(crew.id)
          return (
            <div
              key={crew.id}
              className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5 transition hover:border-zinc-700 hover:bg-zinc-900/60"
            >
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <div className="text-lg font-medium text-zinc-100">{crew.name}</div>
                  <div className="mt-0.5 text-xs text-zinc-500">
                    {crew.type} · {crew.costNote}
                  </div>
                </div>
                <div className="rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-zinc-400">
                  {crew.type}
                </div>
              </div>

              <p className="mb-5 text-sm leading-relaxed text-zinc-400">{crew.description}</p>

              <div className="space-y-2.5 border-t border-zinc-800/80 pt-4">
                {specialists.map((s) =>
                  s ? (
                    <div key={s.id} className="flex items-center gap-2.5">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-800 text-[10px] font-medium text-zinc-400">
                        {s.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm text-zinc-200">{s.name}</div>
                        <div className="text-[11px] text-zinc-500">{s.role}</div>
                      </div>
                    </div>
                  ) : null
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
