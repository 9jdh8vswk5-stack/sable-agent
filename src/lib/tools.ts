export type ToolResult = {
  name: string
  input: string
  output: string
}

export async function calculate(expression: string): Promise<ToolResult> {
  // Simple safe evaluation for demo (only basic arithmetic)
  const cleaned = expression.replace(/[^0-9+\-*/().\s]/g, '')
  let result: number
  try {
    // eslint-disable-next-line no-new-func
    result = Function(`"use strict"; return (${cleaned})`)()
  } catch {
    result = NaN
  }

  return {
    name: 'Calculate',
    input: expression,
    output: Number.isFinite(result) ? String(result) : 'Error',
  }
}

export async function recallNote(query: string): Promise<ToolResult> {
  // Demo knowledge base
  const knowledge: Record<string, string> = {
    'friday ship': 'Release policy: Thursday ships need a written rollback and an owner. Friday ships are frozen unless the severity is critical.',
    'floor plan': 'Pricing: Desk plan is 18 per seat. Floor plan is 42 per seat. Annual billing drops two months, so a year is ten months.',
    'on-call': 'On-call: Primary this week is Idris. Escalation after 20 minutes goes to Mara.',
  }

  const lower = query.toLowerCase()
  let matched = 'No matching note found.'

  for (const [key, value] of Object.entries(knowledge)) {
    if (lower.includes(key) || key.split(' ').some((w) => lower.includes(w))) {
      matched = value
      break
    }
  }

  // Also return combined if multiple keywords
  if (lower.includes('friday') || lower.includes('ship')) {
    matched = knowledge['friday ship']
  }
  if (lower.includes('floor') || lower.includes('price') || lower.includes('seat')) {
    matched = (matched !== 'No matching note found.' ? matched + ' --- ' : '') + knowledge['floor plan']
  }
  if (lower.includes('on call') || lower.includes('on-call') || lower.includes('escalate')) {
    matched = (matched !== 'No matching note found.' ? matched + ' --- ' : '') + knowledge['on-call']
  }

  return {
    name: 'Recall note',
    input: query,
    output: matched,
  }
}
