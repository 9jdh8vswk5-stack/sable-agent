import { specialists } from './specialists'

export type Crew = {
  id: string
  name: string
  type: 'Handoff' | 'Roundtable'
  description: string
  specialistIds: string[]
  costNote: string
}

export const crews: Crew[] = [
  {
    id: 'desk-check',
    name: 'Desk check',
    type: 'Handoff',
    description: 'One specialist. Fast and cheap.',
    specialistIds: ['noor'],
    costNote: 'One specialist',
  },
  {
    id: 'morning-brief',
    name: 'Morning brief',
    type: 'Handoff',
    description: 'Three specialists in sequence. Higher cost, richer answer.',
    specialistIds: ['noor', 'idris', 'mara'],
    costNote: 'Three specialists',
  },
  {
    id: 'decision-room',
    name: 'Decision room',
    type: 'Roundtable',
    description: 'Roundtable discussion between three specialists.',
    specialistIds: ['idris', 'soren', 'mara'],
    costNote: 'Three specialists (roundtable)',
  },
]

export function getCrew(id: string) {
  return crews.find((c) => c.id === id)
}

export function getCrewSpecialists(crewId: string) {
  const crew = getCrew(crewId)
  if (!crew) return []
  return crew.specialistIds
    .map((id) => specialists.find((s) => s.id === id))
    .filter(Boolean)
}
