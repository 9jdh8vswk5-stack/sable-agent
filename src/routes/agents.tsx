import { createFileRoute } from '@tanstack/react-router'
import { specialists } from '~/lib/specialists'

export const Route = createFileRoute('/agents')({
  component: AgentsPage,
})

function AgentsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Agents</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Individual specialists that can be composed into crews.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {specialists.map((s) => (
          <div
            key={s.id}
            className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5 transition hover:border-zinc-700"
          >
            <div className="mb-4 flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-sm font-medium text-zinc-300">
                {s.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div>
                <div className="text-base font-medium text-zinc-100">{s.name}</div>
                <div className="text-sm text-emerald-400/90">{s.role}</div>
              </div>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-zinc-400">{s.description}</p>

            {s.tools.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {s.tools.map((tool) => (
                  <span
                    key={tool}
                    className="inline-flex items-center rounded-full border border-zinc-700/80 bg-zinc-800/60 px-2.5 py-0.5 text-xs text-zinc-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            ) : (
              <div className="text-xs text-zinc-600">No tools</div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
