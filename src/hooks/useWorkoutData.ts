import { useState, useEffect, useCallback, useRef } from 'react'
import { WorkoutData, DayLog } from '../types'
import { buildDefaultProgram } from '../utils/defaultProgram'
import { supabase } from '../lib/supabase'

export function useWorkoutData() {
  const [data, setData] = useState<WorkoutData>({ program: buildDefaultProgram(), logs: {} })
  const [loading, setLoading] = useState(true)
  const [userId, setUserId] = useState<string | null>(null)
  const lastLocalUpdateRef = useRef(0)
  const dataRef = useRef(data)
  dataRef.current = data

  // Fetch program + logs
  useEffect(() => {
    const getUser = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
          setLoading(false)
          return
        }
        setUserId(user.id)

        const next: WorkoutData = { program: buildDefaultProgram(), logs: {} }

        try {
          const { data: programRow, error } = await supabase
            .from('workout_program')
            .select('*')
            .eq('user_id', user.id)
            .maybeSingle()
          if (error && error.code !== 'PGRST116') throw error
          if (programRow && Array.isArray(programRow.days) && programRow.days.length === 7) {
            next.program = { days: programRow.days }
          } else {
            // First run: seed the default program so it's editable/synced from day one
            await supabase.from('workout_program').upsert({
              user_id: user.id,
              days: next.program.days
            })
          }
        } catch (err) {
          console.error('Error loading program:', err)
        }

        try {
          const { data: logRows, error } = await supabase
            .from('workout_logs')
            .select('*')
            .eq('user_id', user.id)
          if (error) throw error
          if (logRows) {
            logRows.forEach((r: any) => {
              next.logs[r.date] = {
                date: r.date,
                dayId: r.day_id,
                exercises: r.exercises || {},
                completed: !!r.completed
              }
            })
          }
        } catch (err) {
          console.error('Error loading logs:', err)
        }

        setData(next)
      } catch (err) {
        console.error('Error fetching user:', err)
      } finally {
        setLoading(false)
      }
    }
    getUser()
  }, [])

  // Realtime listeners
  useEffect(() => {
    if (!userId) return
    const DEBOUNCE_MS = 300
    const channels: any[] = []

    const programChannel = supabase
      .channel(`workout_program-${userId}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'workout_program', filter: `user_id=eq.${userId}` }, (payload) => {
        if (Date.now() - lastLocalUpdateRef.current < DEBOUNCE_MS) return
        const row = payload.new as any
        if (row && Array.isArray(row.days)) {
          setData(d => ({ ...d, program: { days: row.days } }))
        }
      })
      .subscribe()
    channels.push(programChannel)

    const logsChannel = supabase
      .channel(`workout_logs-${userId}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'workout_logs', filter: `user_id=eq.${userId}` }, (payload) => {
        if (Date.now() - lastLocalUpdateRef.current < DEBOUNCE_MS) return
        if (payload.eventType === 'DELETE') {
          const old = payload.old as any
          setData(d => {
            const logs = { ...d.logs }
            delete logs[old.date]
            return { ...d, logs }
          })
        } else {
          const row = payload.new as any
          setData(d => ({
            ...d,
            logs: {
              ...d.logs,
              [row.date]: { date: row.date, dayId: row.day_id, exercises: row.exercises || {}, completed: !!row.completed }
            }
          }))
        }
      })
      .subscribe()
    channels.push(logsChannel)

    return () => { channels.forEach(ch => ch.unsubscribe()) }
  }, [userId])

  const update = useCallback((fn: (d: WorkoutData) => WorkoutData) => {
    const prev = dataRef.current
    const newData = fn(prev)
    setData(newData)
    if (!userId) return

    const sync = async () => {
      try {
        lastLocalUpdateRef.current = Date.now()

        if (newData.program !== prev.program) {
          const { error } = await supabase.from('workout_program').upsert({
            user_id: userId,
            days: newData.program.days,
            updated_at: new Date().toISOString()
          })
          if (error) console.error('Error syncing program:', error)
        }

        if (newData.logs !== prev.logs) {
          const changed: DayLog[] = []
          for (const [date, log] of Object.entries(newData.logs)) {
            if (prev.logs[date] !== log) changed.push(log)
          }
          if (changed.length > 0) {
            const { error } = await supabase.from('workout_logs').upsert(
              changed.map(l => ({
                user_id: userId,
                date: l.date,
                day_id: l.dayId,
                exercises: l.exercises,
                completed: l.completed,
                updated_at: new Date().toISOString()
              })),
              { onConflict: 'user_id,date' }
            )
            if (error) console.error('Error syncing logs:', error)
          }
          const deleted = Object.keys(prev.logs).filter(date => !newData.logs[date])
          if (deleted.length > 0) {
            await supabase.from('workout_logs').delete().eq('user_id', userId).in('date', deleted)
          }
        }
      } catch (err) {
        console.error('Error syncing:', err)
      }
    }
    sync()
  }, [userId])

  return { data, loading, update, userId }
}
