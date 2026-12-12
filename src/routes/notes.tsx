import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/notes')({
  component: NotesPage,
})

const notes = [
  {
    title: 'Release policy',
    body: 'Thursday ships need a written rollback and an owner. Friday ships are frozen unless the severity is critical.',
    tag: 'Policy',
  },
  {
    title: 'Pricing',
    body: 'Desk plan is 18 per seat. Floor plan is 42 per seat. Annual billing drops two months, so a year is ten months.',
    tag: 'Pricing',
  },
  {
    title: 'On-call',
    body: 'Primary this week is Idris. Escalation after 20 minutes goes to Mara.',
    tag: 'Ops',
  },
]

function NotesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Notes</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Shared knowledge the specialists can recall during a mission.
        </p>
      </div>

      <div className="space-y-3">
        {notes.map((note) => (
          <div
            key={note.title}
            className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5 transition hover:border-zinc-700"
          >
            <div className="mb-2 flex items-center justify-between">
              <div className="font-medium text-zinc-100">{note.title}</div>
              <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-zinc-400">
                {note.tag}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-zinc-400">{note.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
