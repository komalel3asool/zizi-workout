import { Program, DayLog } from '../types'
import { toDateKey, addDays, weekdayIndex, startOfWeek } from './dateUtils'

function isScheduled(program: Program, d: Date): boolean {
  const day = program.days[weekdayIndex(d)]
  return !!day && !day.restDay && day.exercises.length > 0
}

function isCompleted(logs: Record<string, DayLog>, d: Date): boolean {
  const log = logs[toDateKey(d)]
  return !!log && log.completed
}

// Current streak: consecutive scheduled workouts completed, counting back from
// today (an unfinished *today* doesn't break the streak; rest days never break it).
export function currentStreak(program: Program, logs: Record<string, DayLog>): number {
  let streak = 0
  let d = new Date()
  if (isScheduled(program, d) && !isCompleted(logs, d)) d = addDays(d, -1)
  for (let i = 0; i < 730; i++) {
    if (isScheduled(program, d)) {
      if (isCompleted(logs, d)) streak++
      else break
    }
    d = addDays(d, -1)
  }
  return streak
}

export function longestStreak(program: Program, logs: Record<string, DayLog>): number {
  const dates = Object.keys(logs).sort()
  if (dates.length === 0) return 0
  const [y, m, day] = dates[0].split('-').map(Number)
  let d = new Date(y, m - 1, day)
  const today = new Date()
  let best = 0
  let run = 0
  while (d <= today) {
    if (isScheduled(program, d)) {
      if (isCompleted(logs, d)) {
        run++
        best = Math.max(best, run)
      } else if (toDateKey(d) !== toDateKey(today)) {
        run = 0
      }
    }
    d = addDays(d, 1)
  }
  return best
}

export interface WeekStat {
  label: string
  workouts: number
  sets: number
}

// Last n weeks (oldest first)
export function weeklyStats(logs: Record<string, DayLog>, n = 8): WeekStat[] {
  const weeks: WeekStat[] = []
  const thisWeekStart = startOfWeek(new Date())
  for (let w = n - 1; w >= 0; w--) {
    const ws = addDays(thisWeekStart, -7 * w)
    let workouts = 0
    let sets = 0
    for (let i = 0; i < 7; i++) {
      const log = logs[toDateKey(addDays(ws, i))]
      if (!log) continue
      if (log.completed) workouts++
      for (const ex of Object.values(log.exercises)) sets += ex.setsDone.length
    }
    weeks.push({
      label: ws.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      workouts,
      sets
    })
  }
  return weeks
}
