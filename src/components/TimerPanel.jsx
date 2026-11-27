import { Pause, Play, RotateCcw, SkipForward, Target } from 'lucide-react'
import { MODES, MODE_ORDER } from '../utils/constants'

export default function TimerPanel({
  mode,
  onSelectMode,
  formattedTime,
  isRunning,
  progress,
  onToggle,
  onReset,
  onSkip,
  activeTask,
  statusMessage,
}) {
  const currentMode = MODES[mode]
  const theme = currentMode.theme

  // Lingkaran progress SVG
  const radius = 112
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - progress)

  return (
    <section
      aria-label="Pomodoro Timer"
      className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm transition-colors duration-300 sm:p-8 dark:border-slate-800/90 dark:bg-slate-900/85"
    >
      {/* Tab Mode */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl bg-slate-100/90 p-1.5 dark:bg-slate-800/80">
        {MODE_ORDER.map((modeKey) => {
          const item = MODES[modeKey]
          const isActive = modeKey === mode
          return (
            <button
              key={modeKey}
              type="button"
              onClick={() => onSelectMode(modeKey)}
              className={`flex-1 rounded-xl px-3 py-2 text-xs font-semibold whitespace-nowrap transition-all duration-200 sm:text-sm ${
                isActive
                  ? theme.tabActive
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      {/* Lingkaran & Tampilan Waktu Besar */}
      <div className="my-7 flex flex-col items-center justify-center">
        <div className="relative flex items-center justify-center">
          <svg
            className="h-64 w-64 -rotate-90 transform sm:h-72 sm:w-72"
            viewBox="0 0 260 260"
            aria-hidden="true"
          >
            <circle
              cx="130"
              cy="130"
              r={radius}
              strokeWidth="8"
              fill="none"
              className="stroke-slate-100 dark:stroke-slate-800"
            />
            <circle
              cx="130"
              cy="130"
              r={radius}
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className={`transition-[stroke-dashoffset,stroke] duration-300 ease-out ${theme.ringStroke}`}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span
              className={`mb-2 rounded-full px-3 py-0.5 text-xs font-semibold transition-colors duration-300 ${theme.badge}`}
            >
              {currentMode.label}
            </span>
            <div
              data-testid="timer-display"
              className="font-timer text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl dark:text-white"
            >
              {formattedTime}
            </div>
            <p className="mt-2 max-w-[180px] text-xs text-slate-500 dark:text-slate-400">
              {isRunning ? 'Sesi sedang berjalan...' : currentMode.description}
            </p>
          </div>
        </div>

        {statusMessage && (
          <div
            role="status"
            className={`mt-4 rounded-xl px-4 py-2 text-xs font-medium transition ${theme.badge}`}
          >
            {statusMessage}
          </div>
        )}
      </div>

      {/* Tombol Kontrol */}
      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={onReset}
          aria-label="Reset Timer"
          title="Reset"
          className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
        >
          <RotateCcw className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={onToggle}
          className={`inline-flex h-12 min-w-[148px] items-center justify-center gap-2 rounded-2xl px-6 text-sm font-semibold transition-all duration-200 ${theme.buttonPrimary}`}
        >
          {isRunning ? (
            <>
              <Pause className="h-4.5 w-4.5 fill-current" />
              <span>Jeda</span>
            </>
          ) : (
            <>
              <Play className="h-4.5 w-4.5 fill-current" />
              <span>Mulai</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onSkip}
          aria-label="Lewati Sesi"
          title="Lewati Sesi"
          className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
        >
          <SkipForward className="h-5 w-5" />
        </button>
      </div>

      {/* Fokus Saat Ini */}
      <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/50">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
            <Target className={`h-4 w-4 ${theme.accentText}`} />
            <span>Fokus Saat Ini</span>
          </div>
          {activeTask && (
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${theme.badge}`}>
              {activeTask.completedSessions}/{activeTask.targetSessions} sesi
            </span>
          )}
        </div>

        <p className="mt-1.5 text-sm font-medium text-slate-800 dark:text-slate-100">
          {activeTask
            ? activeTask.title
            : 'Pilih salah satu tugas di daftar untuk mulai melacak sesi fokus.'}
        </p>
      </div>
    </section>
  )
}
