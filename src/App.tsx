import { useState, useEffect } from 'react'
import { useWorkoutData } from './hooks/useWorkoutData'
import { supabase } from './lib/supabase'
import Auth from './components/Auth'
import TodayView from './pages/TodayView'
import ProgramView from './pages/ProgramView'
import TrendsView from './pages/TrendsView'
import './App.css'

type View = 'today' | 'program' | 'trends'

export default function App() {
  const { data, loading, update } = useWorkoutData()
  const [view, setView] = useState<View>('today')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showMenu, setShowMenu] = useState(false)

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setIsAuthenticated(!!session)
    }
    checkAuth()
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session)
    })
    return () => subscription?.unsubscribe()
  }, [])

  if (!isAuthenticated) {
    return <Auth onSuccess={() => window.location.reload()} />
  }

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <p>Loading your workouts...</p>
      </div>
    )
  }

  const getIcon = (v: View) => {
    const icons: Record<View, string> = { today: '🏋️', program: '📋', trends: '📈' }
    return icons[v]
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setIsAuthenticated(false)
  }

  return (
    <div className="app">
      <div className="nav-bar">
        <div className="nav-title">💪 Zizi</div>
        <div className="nav-buttons">
          {(['today', 'program', 'trends'] as View[]).map(v => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`nav-btn ${view === v ? 'active' : ''}`}
              title={v}
            >
              {getIcon(v)}
            </button>
          ))}
          <button className="nav-btn" onClick={() => setShowMenu(!showMenu)} title="menu">⋮</button>
        </div>
        {showMenu && (
          <div className="menu-dropdown">
            <button onClick={handleLogout} className="menu-item">Sign Out</button>
          </div>
        )}
      </div>

      <main className="main-content">
        {view === 'today' && <TodayView data={data} update={update} />}
        {view === 'program' && <ProgramView data={data} update={update} />}
        {view === 'trends' && <TrendsView data={data} />}
      </main>
    </div>
  )
}
