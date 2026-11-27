import { useEffect, useState } from 'react'
import { Volume2, X } from 'lucide-react'
import { playAlarmSound, unlockAudio } from '../utils/sound'
import { clampMinutes } from '../utils/storage'
import { DEFAULT_SETTINGS } from '../utils/constants'

export default function SettingsModal({ isOpen, settings, onClose, onSave, theme }) {
  const [focusMin, setFocusMin] = useState(settings.focus)
  const [shortBreakMin, setShortBreakMin] = useState(settings.shortBreak)
  const [longBreakMin, setLongBreakMin] = useState(settings.longBreak)

  useEffect(() => {
    if (isOpen) {
      setFocusMin(settings.focus)
      setShortBreakMin(settings.shortBreak)
      setLongBreakMin(settings.longBreak)
    }
  }, [isOpen, settings])

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({
      focus: clampMinutes(focusMin, DEFAULT_SETTINGS.focus),
      shortBreak: clampMinutes(shortBreakMin, DEFAULT_SETTINGS.shortBreak),
      longBreak: clampMinutes(longBreakMin, DEFAULT_SETTINGS.longBreak),
    })
    onClose()
  }

  const handleTestSound = () => {
    unlockAudio()
    playAlarmSound()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2
              id="settings-modal-title"
              className="text-lg font-bold text-slate-900 dark:text-slate-100"
            >
              Pengaturan Timer
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Sesuaikan durasi setiap mode dalam satuan menit.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pengaturan"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Fokus (mnt)
              </span>
              <input
                type="number"
                min={1}
                max={180}
                value={focusMin}
                onChange={(e) => setFocusMin(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Istirahat (mnt)
              </span>
              <input
                type="number"
                min={1}
                max={180}
                value={shortBreakMin}
                onChange={(e) => setShortBreakMin(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Panjang (mnt)
              </span>
              <input
                type="number"
                min={1}
                max={180}
                value={longBreakMin}
                onChange={(e) => setLongBreakMin(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </label>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
            <div>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                Suara Alarm Lembut
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Nada Web Audio API saat sesi berakhir
              </p>
            </div>
            <button
              type="button"
              onClick={handleTestSound}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Volume2 className="h-4 w-4" />
              <span>Tes Suara</span>
            </button>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Batal
            </button>
            <button
              type="submit"
              className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${theme.buttonPrimary}`}
            >
              Simpan Pengaturan
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
