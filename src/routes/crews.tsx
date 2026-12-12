import { createFileRoute } from '@tanstack/react-router'
import { crews, getCrewSpecialists } from '~/lib/crews'

export const Route = createFileRoute('/crews')({
  component: CrewsPage,
})

function CrewsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Crews</h1>
        <p className="mt-1 text-zinc-400">Pre-defined teams of specialists for different kinds of missions.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {crews.map((crew) => {
          const specialists = getCrewSpecialists(crew.id)
          return (
            <div
              key={crew.id}
              className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5"
            >
              <div className="mb-1 text-lg font-medium">{crew.name}</div>
              <div className="mb-3 text-sm text-zinc-500">
                {crew.type} · {crew.costNote}
              </div>
              <p className="mb-4 text-sm text-zinc-400">{crew.description}</p>
              <div className="space-y-2">
                {specialists.map((s) =>
                  s ? (
                    <div key={s.id} className="flex items-center gap-2 text-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span>{s.name}</span>
                      <span className="text-zinc-600">· {s.role}</span>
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
