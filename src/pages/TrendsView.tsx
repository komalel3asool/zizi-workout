import { WorkoutData } from '../types'
import { currentStreak, longestStreak, weeklyStats } from '../utils/stats'

interface Props {
  data: WorkoutData
}

export default function TrendsView({ data }: Props) {
  const streak = currentStreak(data.program, data.logs)
  const longest = longestStreak(data.program, data.logs)
  const weeks = weeklyStats(data.logs, 8)
  const totalWorkouts = Object.values(data.logs).filter(l => l.completed).length
  const maxWorkouts = Math.max(1, ...weeks.map(w => w.workouts))

  const scheduledPerWeek = data.program.days.filter(d => !d.restDay && d.exercises.length > 0).length

  return (
    <div className="trends-view">
      <h2>Trends</h2>

      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-value">🔥 {streak}</div>
          <div className="stat-label">Current streak</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">🏆 {longest}</div>
          <div className="stat-label">Longest streak</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">💪 {totalWorkouts}</div>
          <div className="stat-label">Total workouts</div>
        </div>
      </div>

      <div className="chart-card">
        <h3>Workouts per week</h3>
        <p className="view-sub">Goal: {scheduledPerWeek} per week</p>
        <div className="bar-chart">
          {weeks.map((w, i) => (
            <div key={i} className="bar-col">
              <div className="bar-value">{w.workouts > 0 ? w.workouts : ''}</div>
              <div
                className={`bar ${w.workouts >= scheduledPerWeek ? 'bar-full' : ''}`}
                style={{ height: `${(w.workouts / Math.max(maxWorkouts, scheduledPerWeek)) * 120}px` }}
              />
              <div className="bar-label">{w.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="chart-card">
        <h3>Sets completed per week</h3>
        <div className="bar-chart">
          {(() => {
            const maxSets = Math.max(1, ...weeks.map(w => w.sets))
            return weeks.map((w, i) => (
              <div key={i} className="bar-col">
                <div className="bar-value">{w.sets > 0 ? w.sets : ''}</div>
                <div className="bar bar-alt" style={{ height: `${(w.sets / maxSets) * 120}px` }} />
                <div className="bar-label">{w.label}</div>
              </div>
            ))
          })()}
        </div>
      </div>
    </div>
  )
}
