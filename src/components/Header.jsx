import { Moon, Settings, Sun, Timer } from 'lucide-react'

export default function Header({ darkMode, onToggleDarkMode, onOpenSettings, theme }) {
  return (
    <header className="flex items-center justify-between gap-4 py-5">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-300 ${theme.badge}`}
        >
          <Timer className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
            FocusFlow
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Pomodoro Timer &amp; Target Harian
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleDarkMode}
          aria-label={darkMode ? 'Aktifkan Light Mode' : 'Aktifkan Dark Mode'}
          title={darkMode ? 'Light Mode' : 'Dark Mode'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-600 shadow-xs backdrop-blur-sm transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          {darkMode ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Pengaturan Durasi & Alarm"
          title="Pengaturan"
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200/80 bg-white/80 px-3.5 text-sm font-medium text-slate-700 shadow-xs backdrop-blur-sm transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          <Settings className="h-4.5 w-4.5" />
          <span className="hidden sm:inline">Pengaturan</span>
        </button>
      </div>
    </header>
  )
}
