const LABELS = {
  once: 'Once',
  hourly: 'Hourly',
  daily: 'Daily',
  weekly: 'Weekly',
}

export function recurrenceLabel(recurrence) {
  const key = String(recurrence ?? '').toLowerCase()
  return LABELS[key] ?? recurrence ?? '—'
}