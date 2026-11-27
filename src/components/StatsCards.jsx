import { CheckCircle2, Clock, Flame } from 'lucide-react'

function formatTotalMinutes(minutes) {
  const safe = Math.max(0, Math.round(minutes))
  const hours = Math.floor(safe / 60)
  const mins = safe % 60
  if (hours === 0) return `${mins} menit`
  if (mins === 0) return `${hours} jam`
  return `${hours}j ${mins}m`
}

export default function StatsCards({ stats, theme }) {
  const cards = [
    {
      label: 'Sesi Fokus Hari Ini',
      value: `${stats.completedSessions} sesi`,
      icon: Flame,
    },
    {
      label: 'Total Durasi Fokus',
      value: formatTotalMinutes(stats.totalFocusMinutes),
      icon: Clock,
    },
    {
      label: 'Tugas Selesai',
      value: `${stats.completedTasks} tugas`,
      icon: CheckCircle2,
    },
  ]

  return (
    <section aria-label="Statistik Fokus Hari Ini" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <div
            key={card.label}
            className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-3.5 shadow-xs backdrop-blur-sm transition dark:border-slate-800/90 dark:bg-slate-900/80"
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${theme.badge}`}
            >
              <Icon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">
                {card.label}
              </p>
              <p className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
                {card.value}
              </p>
            </div>
          </div>
        )
      })}
    </section>
  )
}
