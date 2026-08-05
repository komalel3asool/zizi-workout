export interface Exercise {
  id: string
  name: string
  description: string
  videoUrl: string
  sets: number
  reps: number // numeric target used by the set counter (reps, seconds, steps or minutes)
  repsLabel?: string // display label, e.g. "10-12 reps", "45 sec / side", "5 min"
  section?: string // grouping title, e.g. "Pilates Core"
}

export interface ProgramDay {
  id: string
  name: string
  restDay: boolean
  exercises: Exercise[]
}

// Program: 7 days, index 0 = Monday ... 6 = Sunday
export interface Program {
  days: ProgramDay[]
}

export interface ExerciseLog {
  // amount completed for each finished set, e.g. [10, 10, 8]
  setsDone: number[]
}

export interface DayLog {
  date: string // YYYY-MM-DD
  dayId: string
  exercises: Record<string, ExerciseLog>
  completed: boolean
}

export interface WorkoutData {
  program: Program
  logs: Record<string, DayLog> // keyed by date
}
