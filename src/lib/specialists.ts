export type Specialist = {
  id: string
  name: string
  role: string
  description: string
  tools: string[]
}

export const specialists: Specialist[] = [
  {
    id: 'noor',
    name: 'Noor Ellison',
    role: 'Researcher',
    description: 'Gathers context and recalls notes from policy, pricing, and on-call data.',
    tools: ['Recall note'],
  },
  {
    id: 'idris',
    name: 'Idris Chen',
    role: 'Analyst',
    description: 'Performs calculations and quantitative analysis.',
    tools: ['Calculate'],
  },
  {
    id: 'mara',
    name: 'Mara Voss',
    role: 'Briefing lead',
    description: 'Synthesizes findings into clear recommendations and decisions.',
    tools: [],
  },
  {
    id: 'soren',
    name: 'Soren Hale',
    role: 'Decision support',
    description: 'Provides structured decision framing and risk assessment.',
    tools: [],
  },
]

export function getSpecialist(id: string) {
  return specialists.find((s) => s.id === id)
}
