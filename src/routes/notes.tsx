import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/notes')({
  component: NotesPage,
})

function NotesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Notes</h1>
        <p className="mt-1 text-zinc-400">Shared knowledge the specialists can recall.</p>
      </div>

      <div className="space-y-4">
        <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-5">
          <div className="mb-2 text-sm font-medium text-zinc-300">Release policy</div>
          <p className="text-sm text-zinc-400">
            Thursday ships need a written rollback and an owner. Friday ships are frozen unless the severity is critical.
          </p>
        </div>
        <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-5">
          <div className="mb-2 text-sm font-medium text-zinc-300">Pricing</div>
          <p className="text-sm text-zinc-400">
            Desk plan is 18 per seat. Floor plan is 42 per seat. Annual billing drops two months, so a year is ten months.
          </p>
        </div>
        <div className="rounded-lg border border-zinc-800 bg-zinc-900/40 p-5">
          <div className="mb-2 text-sm font-medium text-zinc-300">On-call</div>
          <p className="text-sm text-zinc-400">
            Primary this week is Idris. Escalation after 20 minutes goes to Mara.
          </p>
        </div>
      </div>
    </div>
  )
}
