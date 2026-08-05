import { useState } from 'react'
import { WorkoutData, Exercise, ProgramDay } from '../types'
import { genId } from '../utils/id'
import { parseVideo } from '../utils/youtube'

interface Props {
  data: WorkoutData
  update: (fn: (d: WorkoutData) => WorkoutData) => void
}

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const emptyExercise = (): Exercise => ({
  id: genId(),
  name: '',
  description: '',
  videoUrl: '',
  sets: 3,
  reps: 10,
  repsLabel: '',
  section: ''
})

export default function ProgramView({ data, update }: Props) {
  const [openDay, setOpenDay] = useState<number | null>(null)
  const [editing, setEditing] = useState<{ dayIndex: number; exercise: Exercise; isNew: boolean } | null>(null)

  const mutateDay = (dayIndex: number, fn: (day: ProgramDay) => ProgramDay) => {
    update(d => {
      const days = d.program.days.map((day, i) => (i === dayIndex ? fn(day) : day))
      return { ...d, program: { days } }
    })
  }

  const saveExercise = () => {
    if (!editing || !editing.exercise.name.trim()) return
    const { dayIndex, exercise, isNew } = editing
    mutateDay(dayIndex, day => ({
      ...day,
      restDay: false,
      exercises: isNew
        ? [...day.exercises, exercise]
        : day.exercises.map(e => (e.id === exercise.id ? exercise : e))
    }))
    setEditing(null)
  }

  const deleteExercise = (dayIndex: number, exId: string) => {
    if (!confirm('Delete this exercise?')) return
    mutateDay(dayIndex, day => ({ ...day, exercises: day.exercises.filter(e => e.id !== exId) }))
  }

  const moveExercise = (dayIndex: number, exIndex: number, dir: -1 | 1) => {
    mutateDay(dayIndex, day => {
      const list = [...day.exercises]
      const target = exIndex + dir
      if (target < 0 || target >= list.length) return day
      ;[list[exIndex], list[target]] = [list[target], list[exIndex]]
      return { ...day, exercises: list }
    })
  }

  return (
    <div className="program-view">
      <h2>Program</h2>
      <p className="view-sub">Tap a day to edit its workouts. Changes sync instantly.</p>

      {data.program.days.map((day, i) => (
        <div key={day.id} className="program-day-card">
          <button className="program-day-head" onClick={() => setOpenDay(openDay === i ? null : i)}>
            <span className="program-weekday">{WEEKDAYS[i]}</span>
            <span className={`program-day-name ${day.restDay ? 'rest' : ''}`}>
              {day.restDay ? '😴 Rest' : `${day.name} · ${day.exercises.length} exercises`}
            </span>
            <span>{openDay === i ? '▲' : '▼'}</span>
          </button>

          {openDay === i && (
            <div className="program-day-body">
              <div className="field-row">
                <input
                  className="input"
                  value={day.name}
                  placeholder="Day name (e.g. Lower Body A)"
                  onChange={e => mutateDay(i, d => ({ ...d, name: e.target.value }))}
                />
                <label className="rest-toggle">
                  <input
                    type="checkbox"
                    checked={day.restDay}
                    onChange={e => mutateDay(i, d => ({ ...d, restDay: e.target.checked }))}
                  />
                  Rest day
                </label>
              </div>

              {!day.restDay && (
                <>
                  {day.exercises.map((ex, j) => (
                    <div key={ex.id} className="program-exercise-row">
                      <div className="program-exercise-info">
                        <strong>{ex.name}</strong>
                        <span className="exercise-target">
                          {ex.section ? `${ex.section} · ` : ''}{ex.sets} × {ex.repsLabel || `${ex.reps} reps`}{parseVideo(ex.videoUrl) ? ' · 🎬' : ''}
                        </span>
                      </div>
                      <div className="program-exercise-actions">
                        <button className="icon-btn small" onClick={() => moveExercise(i, j, -1)} disabled={j === 0}>↑</button>
                        <button className="icon-btn small" onClick={() => moveExercise(i, j, 1)} disabled={j === day.exercises.length - 1}>↓</button>
                        <button className="icon-btn small" onClick={() => setEditing({ dayIndex: i, exercise: { ...ex }, isNew: false })}>✏️</button>
                        <button className="icon-btn small" onClick={() => deleteExercise(i, ex.id)}>🗑</button>
                      </div>
                    </div>
                  ))}
                  <button
                    className="button secondary add-exercise-btn"
                    onClick={() => setEditing({ dayIndex: i, exercise: emptyExercise(), isNew: true })}
                  >
                    + Add exercise
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      ))}

      {editing && (
        <div className="modal-overlay" onClick={() => setEditing(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>{editing.isNew ? 'Add exercise' : 'Edit exercise'}</h3>
            <label className="field-label">Name</label>
            <input
              className="input"
              value={editing.exercise.name}
              placeholder="e.g. Goblet Squat"
              onChange={e => setEditing({ ...editing, exercise: { ...editing.exercise, name: e.target.value } })}
            />
            <label className="field-label">Description / form cues</label>
            <textarea
              className="input"
              rows={4}
              value={editing.exercise.description}
              placeholder="How to perform it..."
              onChange={e => setEditing({ ...editing, exercise: { ...editing.exercise, description: e.target.value } })}
            />
            <label className="field-label">Section (optional grouping, e.g. "Pilates Core")</label>
            <input
              className="input"
              value={editing.exercise.section ?? ''}
              placeholder="e.g. Glute Activation & Strength"
              onChange={e => setEditing({ ...editing, exercise: { ...editing.exercise, section: e.target.value } })}
            />
            <label className="field-label">Reference video (TikTok or YouTube URL)</label>
            <input
              className="input"
              value={editing.exercise.videoUrl}
              placeholder="https://www.tiktok.com/@user/video/..."
              onChange={e => setEditing({ ...editing, exercise: { ...editing.exercise, videoUrl: e.target.value } })}
            />
            {editing.exercise.videoUrl && !parseVideo(editing.exercise.videoUrl) && (
              <p className="error">Not a recognizable TikTok/YouTube link — it will open as a plain link.</p>
            )}
            <div className="field-row">
              <div className="field-half">
                <label className="field-label">Sets</label>
                <input
                  className="input"
                  type="number"
                  min={1}
                  value={editing.exercise.sets}
                  onChange={e => setEditing({ ...editing, exercise: { ...editing.exercise, sets: Math.max(1, Number(e.target.value) || 1) } })}
                />
              </div>
              <div className="field-half">
                <label className="field-label">Reps (number)</label>
                <input
                  className="input"
                  type="number"
                  min={1}
                  value={editing.exercise.reps}
                  onChange={e => setEditing({ ...editing, exercise: { ...editing.exercise, reps: Math.max(1, Number(e.target.value) || 1) } })}
                />
              </div>
            </div>
            <label className="field-label">Reps display label (optional — e.g. "10-12 reps", "45 sec / side", "5 min")</label>
            <input
              className="input"
              value={editing.exercise.repsLabel ?? ''}
              placeholder="Leave empty to show the number"
              onChange={e => setEditing({ ...editing, exercise: { ...editing.exercise, repsLabel: e.target.value } })}
            />
            <div className="modal-actions">
              <button className="button secondary" onClick={() => setEditing(null)}>Cancel</button>
              <button className="button" onClick={saveExercise} disabled={!editing.exercise.name.trim()}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
