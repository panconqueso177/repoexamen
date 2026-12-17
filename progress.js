// Reglas de avance de horas de un proyecto (sin dependencias del navegador, para poder probarlas).
export function percentUsed(usedMinutes, budgetHours) {
  if (!(budgetHours > 0)) return 0
  return Math.round(100 * usedMinutes / (60 * budgetHours))
}

export function remainingMinutes(usedMinutes, budgetHours) {
  return Math.max(0, Math.round(60 * budgetHours - usedMinutes))
}

// Semáforo del presupuesto: ok (<70 %), warn (70-99 %), over (>=100 %)
export function status(percent) {
  if (percent >= 100) return 'over'
  if (percent >= 70) return 'warn'
  return 'ok'
}
