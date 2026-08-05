export interface Exercise {
  id: string
  name: string
  description: string
  videoUrl: string
  sets: number
  reps: number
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
  // reps completed for each finished set, e.g. [10, 10, 8]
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
