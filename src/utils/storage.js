import { DEFAULT_SETTINGS } from './constants'

const STORAGE_KEYS = {
  SETTINGS: 'focusflow_settings_v1',
  TASKS: 'focusflow_tasks_v1',
  ACTIVE_TASK_ID: 'focusflow_active_task_v1',
  STATS: 'focusflow_stats_v1',
}

export function getTodayKey() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function createEmptyStats(date = getTodayKey()) {
  return {
    date,
    completedSessions: 0,
    totalFocusMinutes: 0,
    completedTasks: 0,
  }
}

function safeParse(raw, fallback) {
  if (!raw) return fallback
  try {
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function clampMinutes(value, fallback) {
  const num = Number(value)
  if (!Number.isFinite(num)) return fallback
  return Math.min(180, Math.max(1, Math.round(num)))
}

export function loadSettings() {
  const parsed = safeParse(localStorage.getItem(STORAGE_KEYS.SETTINGS), null)
  if (!parsed || typeof parsed !== 'object') {
    return { ...DEFAULT_SETTINGS }
  }
  return {
    focus: clampMinutes(parsed.focus, DEFAULT_SETTINGS.focus),
    shortBreak: clampMinutes(parsed.shortBreak, DEFAULT_SETTINGS.shortBreak),
    longBreak: clampMinutes(parsed.longBreak, DEFAULT_SETTINGS.longBreak),
    darkMode: Boolean(parsed.darkMode),
  }
}

export function saveSettings(settings) {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings))
}

export function loadTasks() {
  const parsed = safeParse(localStorage.getItem(STORAGE_KEYS.TASKS), [])
  if (!Array.isArray(parsed)) return []
  return parsed
    .filter((item) => item && typeof item.title === 'string')
    .map((item) => ({
      id: String(item.id),
      title: item.title,
      targetSessions: Math.max(1, Number(item.targetSessions) || 1),
      completedSessions: Math.max(0, Number(item.completedSessions) || 0),
      completed: Boolean(item.completed),
      completedDate: item.completedDate || null,
      createdAt: Number(item.createdAt) || Date.now(),
    }))
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks))
}

export function loadActiveTaskId() {
  return localStorage.getItem(STORAGE_KEYS.ACTIVE_TASK_ID) || null
}

export function saveActiveTaskId(taskId) {
  if (taskId) {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_TASK_ID, taskId)
  } else {
    localStorage.removeItem(STORAGE_KEYS.ACTIVE_TASK_ID)
  }
}

export function loadDailyStats() {
  const today = getTodayKey()
  const parsed = safeParse(localStorage.getItem(STORAGE_KEYS.STATS), null)
  if (!parsed || typeof parsed !== 'object' || parsed.date !== today) {
    const fresh = createEmptyStats(today)
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(fresh))
    return fresh
  }
  return {
    date: today,
    completedSessions: Math.max(0, Number(parsed.completedSessions) || 0),
    totalFocusMinutes: Math.max(0, Number(parsed.totalFocusMinutes) || 0),
    completedTasks: Math.max(0, Number(parsed.completedTasks) || 0),
  }
}

export function saveDailyStats(stats) {
  const today = getTodayKey()
  const normalized = stats.date === today ? stats : createEmptyStats(today)
  localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(normalized))
}
