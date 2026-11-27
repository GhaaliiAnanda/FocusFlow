import { useCallback, useEffect, useRef, useState } from 'react'
import { unlockAudio } from '../utils/sound'

export function formatTime(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const minutes = Math.floor(safe / 60)
  const seconds = safe % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

/**
 * Hook timer Pomodoro berbasis timestamp target (endTimeRef)
 * agar hitungan mundur tetap akurat saat tab browser tidak aktif.
 */
export function usePomodoroTimer({ mode, durationMinutes, onComplete }) {
  const totalSeconds = Math.max(60, durationMinutes * 60)
  const [timeLeft, setTimeLeft] = useState(totalSeconds)
  const [isRunning, setIsRunning] = useState(false)

  const endTimeRef = useRef(null)
  const completedRef = useRef(false)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  // Reset saat mode atau durasi berubah (saat tidak sedang berjalan)
  useEffect(() => {
    setIsRunning(false)
    endTimeRef.current = null
    completedRef.current = false
    setTimeLeft(totalSeconds)
  }, [mode, totalSeconds])

  const syncTime = useCallback(() => {
    if (!endTimeRef.current) return
    const diffMs = endTimeRef.current - Date.now()
    const nextSeconds = Math.max(0, Math.ceil(diffMs / 1000))
    setTimeLeft(nextSeconds)

    if (nextSeconds <= 0 && !completedRef.current) {
      completedRef.current = true
      endTimeRef.current = null
      setIsRunning(false)
      onCompleteRef.current?.(mode, durationMinutes)
    }
  }, [durationMinutes, mode])

  useEffect(() => {
    if (!isRunning) return

    const intervalId = window.setInterval(syncTime, 250)
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        syncTime()
      }
    }
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      window.clearInterval(intervalId)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [isRunning, syncTime])

  // Update judul tab browser secara dinamis
  useEffect(() => {
    const formatted = formatTime(timeLeft)
    if (isRunning || (timeLeft > 0 && timeLeft < totalSeconds)) {
      document.title = `(${formatted}) FocusFlow`
    } else {
      document.title = 'FocusFlow — Pomodoro & Task Harian'
    }
  }, [isRunning, timeLeft, totalSeconds])

  const start = useCallback(() => {
    unlockAudio()
    setTimeLeft((current) => {
      const baseSeconds = current <= 0 ? totalSeconds : current
      endTimeRef.current = Date.now() + baseSeconds * 1000
      completedRef.current = false
      return baseSeconds
    })
    setIsRunning(true)
  }, [totalSeconds])

  const pause = useCallback(() => {
    if (endTimeRef.current) {
      const remaining = Math.max(
        0,
        Math.ceil((endTimeRef.current - Date.now()) / 1000),
      )
      setTimeLeft(remaining)
    }
    endTimeRef.current = null
    setIsRunning(false)
  }, [])

  const toggle = useCallback(() => {
    if (isRunning) {
      pause()
    } else {
      start()
    }
  }, [isRunning, pause, start])

  const reset = useCallback(() => {
    endTimeRef.current = null
    completedRef.current = false
    setIsRunning(false)
    setTimeLeft(totalSeconds)
  }, [totalSeconds])

  const progress =
    totalSeconds > 0 ? Math.min(1, Math.max(0, 1 - timeLeft / totalSeconds)) : 0

  return {
    timeLeft,
    totalSeconds,
    formattedTime: formatTime(timeLeft),
    isRunning,
    progress,
    start,
    pause,
    toggle,
    reset,
  }
}
