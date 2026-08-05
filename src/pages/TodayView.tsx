import { useState } from 'react'
import { WorkoutData, DayLog, Exercise, ProgramDay } from '../types'
import { toDateKey, addDays, weekdayIndex, formatNice } from '../utils/dateUtils'
import { currentStreak } from '../utils/stats'
import VideoEmbed from '../components/VideoEmbed'

interface Props {
  data: WorkoutData
  update: (fn: (d: WorkoutData) => WorkoutData) => void
}

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function TodayView({ data, update }: Props) {
  const [dayOffset, setDayOffset] = useState(0)
  const [openDesc, setOpenDesc] = useState<Record<string, boolean>>({})

  const viewDate = addDays(new Date(), dayOffset)
  const dateKey = toDateKey(viewDate)
  const programDay: ProgramDay | undefined = data.program.days[weekdayIndex(viewDate)]
  const log: DayLog | undefined = data.logs[dateKey]
  const streak = currentStreak(data.program, data.logs)

  const setsDoneFor = (exId: string): number[] => log?.exercises[exId]?.setsDone ?? []

  const isDayComplete = (l: DayLog | undefined, pd: ProgramDay): boolean =>
    pd.exercises.length > 0 &&
    pd.exercises.every(ex => (l?.exercises[ex.id]?.setsDone.length ?? 0) >= ex.sets)

  const mutateLog = (fn: (l: DayLog) => void) => {
    if (!programDay) return
    update(d => {
      const existing = d.logs[dateKey]
      const next: DayLog = existing
        ? { ...existing, exercises: { ...existing.exercises } }
        : { date: dateKey, dayId: programDay.id, exercises: {}, completed: false }
      fn(next)
      next.completed = isDayComplete(next, programDay)
      return { ...d, logs: { ...d.logs, [dateKey]: next } }
    })
  }

  const toggleSet = (ex: Exercise, setIndex: number) => {
    mutateLog(l => {
      const done = [...(l.exercises[ex.id]?.setsDone ?? [])]
      if (setIndex < done.length) {
        done.length = setIndex // undo this set (and any after it)
      } else {
        while (done.length <= setIndex) done.push(ex.reps)
      }
      l.exercises[ex.id] = { setsDone: done }
    })
  }

  const adjustLastReps = (ex: Exercise, delta: number) => {
    mutateLog(l => {
      const done = [...(l.exercises[ex.id]?.setsDone ?? [])]
      if (done.length === 0) return
      done[done.length - 1] = Math.max(0, done[done.length - 1] + delta)
      l.exercises[ex.id] = { setsDone: done }
    })
  }

  const totalSets = programDay?.exercises.reduce((s, e) => s + e.sets, 0) ?? 0
  const doneSets = programDay?.exercises.reduce((s, e) => s + Math.min(setsDoneFor(e.id).length, e.sets), 0) ?? 0
  const complete = programDay ? isDayComplete(log, programDay) : false

  return (
    <div className="today-view">
      <div className="day-header">
        <button className="icon-btn" onClick={() => setDayOffset(o => o - 1)}>←</button>
        <div className="day-header-center">
          <h2>{dayOffset === 0 ? 'Today' : formatNice(viewDate)}</h2>
          <p className="day-sub">
            {WEEKDAYS[weekdayIndex(viewDate)]} · {programDay?.name || '—'}
            {streak > 0 && <span className="streak-pill">🔥 {streak}</span>}
          </p>
        </div>
        <button className="icon-btn" onClick={() => setDayOffset(o => o + 1)} disabled={dayOffset >= 0}>→</button>
      </div>

      {!programDay || programDay.restDay ? (
        <div className="rest-card">
          <div className="rest-emoji">😴</div>
          <h3>Rest day</h3>
          <p>Recovery is part of the program. See you tomorrow!</p>
        </div>
      ) : (
        <>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: totalSets ? `${(doneSets / totalSets) * 100}%` : '0%' }} />
          </div>
          <p className="progress-label">
            {complete ? '🎉 Workout complete!' : `${doneSets} / ${totalSets} sets done`}
          </p>

          {programDay.exercises.map((ex, exIndex) => {
            const done = setsDoneFor(ex.id)
            const exDone = done.length >= ex.sets
            const prevSection = exIndex > 0 ? programDay.exercises[exIndex - 1].section : undefined
            const showSection = ex.section && ex.section !== prevSection
            return (
              <div key={ex.id}>
              {showSection && <h4 className="section-header">{ex.section}</h4>}
              <div className={`exercise-card ${exDone ? 'done' : ''}`}>
                <div className="exercise-head">
                  <div>
                    <h3>{exDone ? '✅ ' : ''}{ex.name}</h3>
                    <p className="exercise-target">{ex.sets} × {ex.repsLabel ?? `${ex.reps} reps`}</p>
                  </div>
                  <button
                    className="icon-btn small"
                    onClick={() => setOpenDesc(o => ({ ...o, [ex.id]: !o[ex.id] }))}
                    title="How to do it"
                  >
                    {openDesc[ex.id] ? '▲' : 'ℹ️'}
                  </button>
                </div>

                {openDesc[ex.id] && <p className="exercise-desc">{ex.description}</p>}

                <VideoEmbed url={ex.videoUrl} title={ex.name} />

                <div className="set-row">
                  {Array.from({ length: ex.sets }, (_, i) => {
                    const isDone = i < done.length
                    return (
                      <button
                        key={i}
                        className={`set-chip ${isDone ? 'done' : ''}`}
                        onClick={() => toggleSet(ex, i)}
                      >
                        {isDone ? `${done[i]}` : `Set ${i + 1}`}
                      </button>
                    )
                  })}
                  {done.length > 0 && !complete && (
                    <span className="rep-adjust">
                      <button className="icon-btn small" onClick={() => adjustLastReps(ex, -1)}>−</button>
                      <span className="rep-adjust-label">reps</span>
                      <button className="icon-btn small" onClick={() => adjustLastReps(ex, 1)}>+</button>
                    </span>
                  )}
                </div>
              </div>
              </div>
            )
          })}
        </>
      )}
    </div>
  )
}
