import { createFileRoute } from '@tanstack/react-router'
import { specialists } from '~/lib/specialists'

export const Route = createFileRoute('/agents')({
  component: AgentsPage,
})

function AgentsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Agents</h1>
        <p className="mt-1 text-zinc-400">Individual specialists that can be composed into crews.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {specialists.map((s) => (
          <div
            key={s.id}
            className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5"
          >
            <div className="mb-1 text-lg font-medium">{s.name}</div>
            <div className="mb-3 text-sm text-emerald-400/80">{s.role}</div>
            <p className="mb-4 text-sm text-zinc-400">{s.description}</p>
            {s.tools.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {s.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-zinc-700 bg-zinc-800 px-2.5 py-0.5 text-xs text-zinc-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
