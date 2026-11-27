import { useState } from 'react'
import { Check, ListTodo, Plus, Target, Trash2 } from 'lucide-react'

const PRESET_SESSIONS = [1, 2, 4]

export default function TaskList({
  tasks,
  activeTaskId,
  onAddTask,
  onSelectTask,
  onToggleTask,
  onDeleteTask,
  theme,
}) {
  const [title, setTitle] = useState('')
  const [targetSessions, setTargetSessions] = useState(1)

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onAddTask(trimmed, Math.max(1, Number(targetSessions) || 1))
    setTitle('')
    setTargetSessions(1)
  }

  const remainingTasks = tasks.filter((t) => !t.completed).length

  return (
    <section
      aria-label="Daftar Tugas Harian"
      className="flex flex-col rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm sm:p-7 dark:border-slate-800/90 dark:bg-slate-900/85"
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors duration-300 ${theme.badge}`}
          >
            <ListTodo className="h-4.5 w-4.5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Target Tugas Hari Ini
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {tasks.length === 0
                ? 'Belum ada tugas ditambahkan'
                : `${remainingTasks} tugas tersisa dari ${tasks.length}`}
            </p>
          </div>
        </div>
      </div>

      {/* Form Input Tugas Cepat */}
      <form onSubmit={handleSubmit} className="mb-5 space-y-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Apa yang ingin kamu selesaikan?"
            aria-label="Nama tugas baru"
            className={`w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition outline-none focus:bg-white focus:ring-2 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:bg-slate-800 ${theme.ringFocus}`}
          />
          <button
            type="submit"
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${theme.buttonPrimary}`}
          >
            <Plus className="h-4 w-4" />
            <span>Tambah</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>Estimasi target sesi Pomodoro:</span>
          <div className="flex items-center gap-1.5">
            {PRESET_SESSIONS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setTargetSessions(preset)}
                className={`rounded-lg px-2.5 py-1 font-semibold transition ${
                  targetSessions === preset
                    ? theme.badge
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {preset} sesi
              </button>
            ))}
            <input
              type="number"
              min={1}
              max={20}
              value={targetSessions}
              onChange={(e) =>
                setTargetSessions(Math.min(20, Math.max(1, Number(e.target.value) || 1)))
              }
              aria-label="Jumlah estimasi sesi"
              className="w-14 rounded-lg border border-slate-200 bg-white px-2 py-1 text-center font-semibold text-slate-800 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
        </div>
      </form>

      {/* Daftar Tugas */}
      <div className="flex-1 space-y-2.5 overflow-y-auto pr-0.5">
        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 py-12 text-center dark:border-slate-800">
            <Target className="mb-2.5 h-8 w-8 text-slate-300 dark:text-slate-600" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Daftar tugas masih kosong
            </p>
            <p className="mt-1 max-w-xs text-xs text-slate-400 dark:text-slate-500">
              Tambahkan tugas di atas lalu klik tugas tersebut untuk menjadikannya Fokus Saat Ini.
            </p>
          </div>
        ) : (
          tasks.map((task) => {
            const isActive = task.id === activeTaskId
            return (
              <div
                key={task.id}
                onClick={() => onSelectTask(task.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelectTask(task.id)
                  }
                }}
                className={`group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border p-3.5 transition-all ${
                  isActive
                    ? theme.activeTaskBorder
                    : 'border-slate-200/80 bg-slate-50/50 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950/30 dark:hover:border-slate-700 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onToggleTask(task.id)
                    }}
                    aria-label={
                      task.completed
                        ? `Tandai "${task.title}" belum selesai`
                        : `Tandai "${task.title}" selesai`
                    }
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                      task.completed
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : 'border-slate-300 bg-white hover:border-slate-400 dark:border-slate-600 dark:bg-slate-800'
                    }`}
                  >
                    {task.completed && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`truncate text-sm font-medium ${
                          task.completed
                            ? 'text-slate-400 line-through dark:text-slate-500'
                            : 'text-slate-800 dark:text-slate-100'
                        }`}
                      >
                        {task.title}
                      </span>
                      {isActive && (
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase ${theme.badge}`}
                        >
                          Aktif
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {task.completedSessions}/{task.targetSessions} sesi
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onDeleteTask(task.id)
                    }}
                    aria-label={`Hapus tugas "${task.title}"`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/15 dark:hover:text-rose-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )
          })
        )}
      </div>
    </section>
  )
}
