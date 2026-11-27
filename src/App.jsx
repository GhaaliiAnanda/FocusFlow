import { useCallback, useEffect, useMemo, useState } from 'react'
import Header from './components/Header'
import SettingsModal from './components/SettingsModal'
import StatsCards from './components/StatsCards'
import TaskList from './components/TaskList'
import TimerPanel from './components/TimerPanel'
import { usePomodoroTimer } from './hooks/usePomodoroTimer'
import { MODES } from './utils/constants'
import { playAlarmSound } from './utils/sound'
import {
  createEmptyStats,
  getTodayKey,
  loadActiveTaskId,
  loadDailyStats,
  loadSettings,
  loadTasks,
  saveActiveTaskId,
  saveDailyStats,
  saveSettings,
  saveTasks,
} from './utils/storage'

export default function App() {
  const [settings, setSettings] = useState(() => loadSettings())
  const [tasks, setTasks] = useState(() => loadTasks())
  const [activeTaskId, setActiveTaskId] = useState(() => loadActiveTaskId())
  const [stats, setStats] = useState(() => loadDailyStats())
  const [mode, setMode] = useState('focus')
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  const currentTheme = MODES[mode].theme

  // Sinkronisasi class dark mode pada <html> dan localStorage
  useEffect(() => {
    const root = document.documentElement
    if (settings.darkMode) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    saveSettings(settings)
  }, [settings])

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  useEffect(() => {
    saveActiveTaskId(activeTaskId)
  }, [activeTaskId])

  useEffect(() => {
    saveDailyStats(stats)
  }, [stats])

  // Pastikan statistik otomatis ter-reset jika berganti hari saat tab tetap terbuka
  useEffect(() => {
    const checkDateRollover = () => {
      const today = getTodayKey()
      setStats((prev) => (prev.date === today ? prev : createEmptyStats(today)))
    }
    const interval = window.setInterval(checkDateRollover, 60_000)
    document.addEventListener('visibilitychange', checkDateRollover)
    return () => {
      window.clearInterval(interval)
      document.removeEventListener('visibilitychange', checkDateRollover)
    }
  }, [])

  // Hapus pesan status otomatis setelah beberapa detik
  useEffect(() => {
    if (!statusMessage) return
    const timer = window.setTimeout(() => setStatusMessage(''), 5000)
    return () => window.clearTimeout(timer)
  }, [statusMessage])

  const activeTask = useMemo(
    () => tasks.find((task) => task.id === activeTaskId) || null,
    [tasks, activeTaskId],
  )

  const handleTimerComplete = useCallback(
    (completedMode, completedMinutes) => {
      playAlarmSound()

      if (completedMode === 'focus') {
        const today = getTodayKey()
        setStats((prev) => {
          const base = prev.date === today ? prev : createEmptyStats(today)
          return {
            date: today,
            completedSessions: base.completedSessions + 1,
            totalFocusMinutes: base.totalFocusMinutes + completedMinutes,
            completedTasks: base.completedTasks,
          }
        })

        if (activeTaskId) {
          setTasks((prev) =>
            prev.map((task) =>
              task.id === activeTaskId
                ? { ...task, completedSessions: task.completedSessions + 1 }
                : task,
            ),
          )
        }

        setStatusMessage('Sesi fokus selesai! Waktunya istirahat sejenak.')
      } else {
        setStatusMessage('Waktu istirahat selesai! Siap kembali fokus?')
      }
    },
    [activeTaskId],
  )

  const timer = usePomodoroTimer({
    mode,
    durationMinutes: settings[mode],
    onComplete: handleTimerComplete,
  })

  const handleSelectMode = (nextMode) => {
    setMode(nextMode)
    setStatusMessage('')
  }

  const handleSkip = () => {
    const nextMode = mode === 'focus' ? 'shortBreak' : 'focus'
    setMode(nextMode)
    setStatusMessage('')
  }

  const handleAddTask = (title, targetSessions) => {
    const newTask = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      targetSessions,
      completedSessions: 0,
      completed: false,
      completedDate: null,
      createdAt: Date.now(),
    }
    setTasks((prev) => [newTask, ...prev])
    if (!activeTaskId) {
      setActiveTaskId(newTask.id)
    }
  }

  const handleSelectTask = (taskId) => {
    setActiveTaskId((prev) => (prev === taskId ? null : taskId))
  }

  const handleToggleTask = (taskId) => {
    const today = getTodayKey()
    let delta = 0

    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task
        const nextCompleted = !task.completed
        if (nextCompleted) {
          delta = 1
          return { ...task, completed: true, completedDate: today }
        }
        if (task.completedDate === today) {
          delta = -1
        }
        return { ...task, completed: false, completedDate: null }
      }),
    )

    if (delta !== 0) {
      setStats((prev) => {
        const base = prev.date === today ? prev : createEmptyStats(today)
        return {
          ...base,
          completedTasks: Math.max(0, base.completedTasks + delta),
        }
      })
    }
  }

  const handleDeleteTask = (taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId))
    if (activeTaskId === taskId) {
      setActiveTaskId(null)
    }
  }

  const handleSaveSettings = (updatedDurations) => {
    setSettings((prev) => ({
      ...prev,
      ...updatedDurations,
    }))
  }

  return (
    <div
      className={`relative min-h-screen overflow-x-hidden transition-colors duration-500 ${currentTheme.pageBg} text-slate-900 dark:text-slate-100`}
    >
      {/* Aksen latar lembut */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed -top-32 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full blur-3xl transition-colors duration-500 ${currentTheme.glowBg}`}
      />

      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col px-4 pb-10 sm:px-6">
        <Header
          darkMode={settings.darkMode}
          onToggleDarkMode={() =>
            setSettings((prev) => ({ ...prev, darkMode: !prev.darkMode }))
          }
          onOpenSettings={() => setIsSettingsOpen(true)}
          theme={currentTheme}
        />

        <main className="mt-2 flex flex-1 flex-col gap-6">
          <StatsCards stats={stats} theme={currentTheme} />

          <div className="grid flex-1 grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <TimerPanel
                mode={mode}
                onSelectMode={handleSelectMode}
                formattedTime={timer.formattedTime}
                isRunning={timer.isRunning}
                progress={timer.progress}
                onToggle={timer.toggle}
                onReset={timer.reset}
                onSkip={handleSkip}
                activeTask={activeTask}
                statusMessage={statusMessage}
              />
            </div>

            <div className="lg:col-span-6">
              <TaskList
                tasks={tasks}
                activeTaskId={activeTaskId}
                onAddTask={handleAddTask}
                onSelectTask={handleSelectTask}
                onToggleTask={handleToggleTask}
                onDeleteTask={handleDeleteTask}
                theme={currentTheme}
              />
            </div>
          </div>
        </main>
      </div>

      <SettingsModal
        isOpen={isSettingsOpen}
        settings={settings}
        onClose={() => setIsSettingsOpen(false)}
        onSave={handleSaveSettings}
        theme={currentTheme}
      />
    </div>
  )
}
